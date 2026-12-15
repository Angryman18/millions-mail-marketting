"use client";

import { ArrowRight, Check, Loader2, Mail, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState, useTransition } from "react";
import { joinWaitlist, type WaitlistSource } from "@/app/actions/waitlist";
import { Button } from "@/components/ui/button";
import type { NotifyFormCopy } from "@/lib/content";
import { cn, isValidEmail } from "@/lib/utils";

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Loads Turnstile on first focus / submit, shared across forms on the page. */
let turnstilePromise: Promise<TurnstileApi> | null = null;
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstilePromise) return turnstilePromise;
  turnstilePromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
    script.onerror = () => {
      turnstilePromise = null;
      script.remove();
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return turnstilePromise;
}

type Status =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; alreadySubscribed: boolean };

export function WaitlistForm({
  copy,
  source,
  className,
  theme = "light",
}: {
  copy: NotifyFormCopy;
  source: WaitlistSource;
  className?: string;
  theme?: "light" | "dark";
}) {
  const uid = useId();
  const ids = { email: `${uid}-email`, hint: `${uid}-hint`, honeypot: `${uid}-company`, title: `${uid}-title` };

  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [turnstile, setTurnstile] = useState<TurnstileApi | null>(null);
  const [pending, startTransition] = useTransition();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const widgetHostRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const prepareTurnstile = useCallback(async () => {
    try {
      setTurnstile(await loadTurnstile());
    } catch {
      setStatus({ kind: "error", message: copy.dialog.loadError });
    }
  }, [copy.dialog.loadError]);

  const submitWithToken = useCallback(
    (token: string) => {
      startTransition(async () => {
        const res = await joinWaitlist({ email, token, honeypot, source });
        if (res.ok) {
          setSubmittedEmail(email);
          setStatus({ kind: "success", alreadySubscribed: res.alreadySubscribed });
          setEmail("");
        } else {
          setStatus({ kind: "error", message: res.error });
          if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
        }
      });
    },
    [email, honeypot, source],
  );

  const submitRef = useRef(submitWithToken);
  useEffect(() => {
    submitRef.current = submitWithToken;
  }, [submitWithToken]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) dialog.showModal();
    if (!modalOpen && dialog.open) dialog.close();
  }, [modalOpen]);

  const isSuccess = status.kind === "success";

  useEffect(() => {
    if (!modalOpen || !turnstile || isSuccess) return;
    const host = widgetHostRef.current;
    if (!host || widgetIdRef.current) return;

    widgetIdRef.current = turnstile.render(host, {
      sitekey: SITE_KEY,
      theme: "light",
      callback: (token) => submitRef.current(token),
      "expired-callback": () => {
        if (widgetIdRef.current) turnstile.reset(widgetIdRef.current);
      },
      "error-callback": () => setStatus({ kind: "error", message: copy.dialog.loadError }),
    });

    return () => {
      if (widgetIdRef.current) {
        turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [modalOpen, turnstile, isSuccess, copy.dialog.loadError]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setInputError(copy.invalidEmail);
      return;
    }
    setInputError(null);
    setStatus({ kind: "idle" });
    prepareTurnstile();
    setModalOpen(true);
  }

  function closeModal() {
    if (pending) return;
    setModalOpen(false);
    if (status.kind !== "success") setStatus({ kind: "idle" });
  }

  const dark = theme === "dark";

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className={cn("w-full max-w-lg", className)} aria-label={copy.submit}>
        <motion.div
          animate={inputError ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          className={cn(
            "group/field relative flex flex-col gap-1.5 border p-1.5 shadow-lg transition-colors sm:flex-row sm:items-stretch",
            dark ? "border-white/15 bg-white/5 shadow-black/30" : "border-border bg-background shadow-primary/5",
            inputError ? "border-destructive" : "focus-within:border-primary",
          )}
        >
          {/* animated focus line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-focus-within/field:scale-x-100"
          />
          <label htmlFor={ids.email} className="sr-only">
            {copy.label}
          </label>
          <div className="flex flex-1 items-center gap-3 px-3">
            <Mail className="size-4 shrink-0 text-muted-foreground transition-colors group-focus-within/field:text-primary" />
            <input
              id={ids.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder={copy.placeholder}
              value={email}
              onFocus={prepareTurnstile}
              onChange={(event) => {
                setEmail(event.target.value);
                if (inputError) setInputError(null);
              }}
              aria-invalid={!!inputError}
              aria-describedby={inputError ? ids.hint : undefined}
              className="h-11 w-full min-w-0 bg-transparent text-[0.95rem] outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={ids.honeypot}>Company</label>
            <input
              id={ids.honeypot}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <Button type="submit" size="lg" className="h-11">
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/button:translate-x-full" />
            {copy.submit}
            <ArrowRight className="transition-transform group-hover/button:translate-x-1" />
          </Button>
        </motion.div>

        <AnimatePresence initial={false}>
          {inputError || isSuccess ? (
            <motion.p
              key={inputError ? "error" : "success"}
              id={ids.hint}
              role={inputError ? "alert" : "status"}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className={cn("mt-3 flex items-center gap-2 text-sm", inputError ? "text-destructive" : "text-primary")}
            >
              {inputError ?? (
                <>
                  <Check className="size-4" /> {copy.success.body}
                </>
              )}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </form>

      <dialog
        ref={dialogRef}
        onClose={closeModal}
        onCancel={(event) => {
          if (pending) event.preventDefault();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-none border-0 bg-transparent p-0 text-foreground backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        aria-labelledby={ids.title}
      >
        <AnimatePresence>
          {modalOpen ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-background p-7 text-center shadow-2xl ring-1 ring-foreground/10"
            >
              <span className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
              <button
                type="button"
                onClick={closeModal}
                disabled={pending}
                aria-label={copy.dialog.close}
                className="absolute top-3 right-3 p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50"
              >
                <X className="size-4" />
              </button>

              {status.kind === "success" ? (
                <>
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    className="mx-auto flex size-14 items-center justify-center bg-primary text-primary-foreground"
                  >
                    <Check className="size-7" strokeWidth={2.5} />
                  </motion.div>
                  <h2 id={ids.title} className="mt-5 text-lg font-semibold tracking-tight">
                    {status.alreadySubscribed ? copy.success.titleExisting : copy.success.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {copy.success.body}
                    {submittedEmail ? (
                      <span className="mt-1 block font-mono text-xs break-all text-foreground">{submittedEmail}</span>
                    ) : null}
                  </p>
                  <Button type="button" onClick={closeModal} className="mt-6 w-full">
                    {copy.success.done}
                  </Button>
                </>
              ) : (
                <>
                  <div className="mx-auto flex size-12 items-center justify-center bg-primary/10 text-primary">
                    <ShieldCheck className="size-6" />
                  </div>
                  <h2 id={ids.title} className="mt-4 text-lg font-semibold tracking-tight">
                    {copy.dialog.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {copy.dialog.body} <span className="font-medium break-all text-foreground">{email}</span>.
                  </p>

                  <div className="mt-5 flex min-h-[65px] items-center justify-center">
                    <div ref={widgetHostRef} />
                    {!turnstile && status.kind !== "error" ? (
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="size-4 animate-spin" /> {copy.dialog.loading}
                      </span>
                    ) : null}
                  </div>

                  <p
                    role="status"
                    aria-live="polite"
                    className={cn(
                      "mt-3 flex min-h-5 items-center justify-center gap-2 text-sm",
                      status.kind === "error" ? "text-destructive" : "text-muted-foreground",
                    )}
                  >
                    {pending ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> {copy.dialog.pending}
                      </>
                    ) : status.kind === "error" ? (
                      status.message
                    ) : (
                      ""
                    )}
                  </p>
                </>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </dialog>
    </>
  );
}
