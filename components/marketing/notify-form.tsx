"use client";

import { useCallback, useEffect, useId, useRef, useState, useTransition } from "react";
import { joinWaitlist, type WaitlistSource } from "@/app/actions/waitlist";
import { IconCheck, IconClose, IconMail } from "@/components/ui/icons";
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

/**
 * Loads Turnstile on demand (first focus / submit) instead of on every page
 * view, keeping third-party JS off the critical path. Shared across forms.
 */
let turnstilePromise: Promise<TurnstileApi> | null = null;
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstilePromise) return turnstilePromise;
  turnstilePromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing"));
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

export function NotifyForm({
  copy,
  source,
  className,
  inverse = false,
}: {
  copy: NotifyFormCopy;
  source: WaitlistSource;
  className?: string;
  inverse?: boolean;
}) {
  const uid = useId();
  const ids = {
    email: `${uid}-email`,
    hint: `${uid}-hint`,
    honeypot: `${uid}-company`,
    title: `${uid}-title`,
  };

  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [turnstile, setTurnstile] = useState<TurnstileApi | null>(null);
  const [pending, startTransition] = useTransition();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const widgetHostRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const prepareTurnstile = useCallback(() => {
    loadTurnstile()
      .then(setTurnstile)
      .catch(() => setStatus({ kind: "error", message: copy.dialog.loadError }));
  }, [copy.dialog.loadError]);

  const submitWithToken = useCallback(
    (token: string) => {
      startTransition(async () => {
        const res = await joinWaitlist({ email, token, honeypot, source });
        if (res.ok) {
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

  // Keep latest callback without re-rendering the widget.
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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className={cn("w-full max-w-md", className)}
        aria-label={copy.submit}
      >
        <div
          className={cn(
            "relative flex flex-col gap-2 rounded-[var(--radius-lg)] border bg-surface-container-lowest p-1.5 shadow-[var(--elevation-2)] transition-colors sm:flex-row sm:items-center",
            inputError
              ? "border-error"
              : "border-outline-variant focus-within:border-[color-mix(in_srgb,var(--primary)_45%,var(--outline-variant))]",
          )}
        >
          <label htmlFor={ids.email} className="sr-only">
            {copy.label}
          </label>
          <div className="flex flex-1 items-center gap-2 px-3">
            <IconMail className="h-4 w-4 shrink-0 text-on-surface-muted" />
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
              onChange={(e) => {
                setEmail(e.target.value);
                if (inputError) setInputError(null);
              }}
              aria-invalid={!!inputError}
              aria-describedby={ids.hint}
              className="h-11 w-full min-w-0 bg-transparent text-[0.9375rem] text-on-surface outline-none! placeholder:text-on-surface-muted"
            />
          </div>

          {/* Honeypot — hidden from humans, tempting for bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={ids.honeypot}>Company</label>
            <input
              id={ids.honeypot}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
          >
            {copy.submit}
          </button>
        </div>
        <p
          id={ids.hint}
          role={inputError ? "alert" : undefined}
          className={cn(
            "mt-2.5 min-h-5 text-sm",
            inputError
              ? inverse
                ? "font-medium text-error-container"
                : "text-error"
              : inverse
                ? "text-[color-mix(in_srgb,var(--on-primary)_78%,transparent)]"
                : "text-on-surface-muted",
          )}
        >
          {inputError ?? copy.hint}
        </p>
      </form>

      <dialog
        ref={dialogRef}
        onClose={closeModal}
        onCancel={(e) => {
          if (pending) e.preventDefault();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-[var(--radius-xl)] border border-outline-variant bg-surface-container-lowest p-0 text-on-surface shadow-[var(--elevation-hover)] backdrop:bg-[color-mix(in_srgb,var(--on-surface)_45%,transparent)] backdrop:backdrop-blur-sm"
        aria-labelledby={ids.title}
      >
        {modalOpen ? (
          <div className="relative p-6 text-center">
            <button
              type="button"
              onClick={closeModal}
              disabled={pending}
              aria-label={copy.dialog.close}
              className="absolute right-3 top-3 cursor-pointer rounded-md p-1.5 text-on-surface-muted transition-colors hover:bg-surface-container disabled:opacity-50"
            >
              <IconClose className="h-4 w-4" />
            </button>

            {status.kind === "success" ? (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-container text-success">
                  <IconCheck className="h-6 w-6" />
                </div>
                <h2 id={ids.title} className="mt-4 text-lg font-semibold">
                  {status.alreadySubscribed ? copy.success.titleExisting : copy.success.title}
                </h2>
                <p className="mt-2 text-sm text-on-surface-variant">{copy.success.body}</p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-primary text-sm font-medium text-on-primary transition-colors hover:bg-primary-container"
                >
                  {copy.success.done}
                </button>
              </>
            ) : (
              <>
                <h2 id={ids.title} className="text-lg font-semibold">
                  {copy.dialog.title}
                </h2>
                <p className="mt-2 text-sm text-on-surface-variant">
                  {copy.dialog.body}{" "}
                  <span className="break-all font-medium text-on-surface">{email}</span>.
                </p>

                <div className="mt-5 flex min-h-[65px] items-center justify-center">
                  <div ref={widgetHostRef} />
                  {!turnstile && status.kind !== "error" ? (
                    <span className="text-sm text-on-surface-muted">{copy.dialog.loading}</span>
                  ) : null}
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-3 min-h-5 text-sm",
                    status.kind === "error" ? "text-error" : "text-on-surface-muted",
                  )}
                >
                  {pending
                    ? copy.dialog.pending
                    : status.kind === "error"
                      ? status.message
                      : ""}
                </p>
              </>
            )}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
