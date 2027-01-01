"use client";

import { Check, Loader2, Send } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn, isValidEmail } from "@/lib/utils";

const MAX_MESSAGE = 5000;
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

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

/** Loads Turnstile on first interaction with the form. */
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

const fieldClass =
  "w-full border border-border bg-background px-3 text-[0.95rem] outline-none transition-colors placeholder:text-muted-foreground focus:border-primary aria-invalid:border-destructive";

export function ContactForm() {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [turnstile, setTurnstile] = useState<TurnstileApi | null>(null);

  const hostRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const prepareTurnstile = useCallback(async () => {
    try {
      setTurnstile(await loadTurnstile());
    } catch {
      setError("Couldn't load verification. Please retry.");
    }
  }, []);

  useEffect(() => {
    if (!turnstile || sent) return;
    const host = hostRef.current;
    if (!host || widgetIdRef.current) return;
    widgetIdRef.current = turnstile.render(host, {
      sitekey: SITE_KEY,
      theme: "light",
      callback: setToken,
      "expired-callback": () => setToken(""),
      "error-callback": () => setError("Couldn't load verification. Please retry."),
    });
    return () => {
      if (widgetIdRef.current) {
        turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [turnstile, sent]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!name.trim()) return setError("Please enter your name.");
    if (!isValidEmail(email)) return setError("Please enter a valid email address.");
    if (!message.trim()) return setError("Please write a message.");
    if (!token) return setError("Please complete the verification.");

    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, honeypot, token }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        setSent(true);
        return;
      }
      setError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setError("Something went wrong. Please try again.");
    }
    // A Turnstile token is single use.
    setToken("");
    if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
    setSending(false);
  }

  if (sent) {
    return (
      <div role="status" className="bg-card p-8 text-center ring-1 ring-foreground/10">
        <div className="mx-auto flex size-12 items-center justify-center bg-primary text-primary-foreground">
          <Check className="size-6" strokeWidth={2.5} />
        </div>
        <h2 className="mt-4 text-lg font-semibold tracking-tight">Message sent</h2>
        <p className="mt-2 text-sm text-muted-foreground">Thanks for reaching out. We&apos;ll reply to {email} soon.</p>
      </div>
    );
  }

  const nearLimit = message.length > MAX_MESSAGE * 0.9;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="space-y-5">
      <div className="space-y-5">
        <div>
          <label htmlFor={`${uid}-name`} className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your name"
            value={name}
            onFocus={prepareTurnstile}
            onChange={(event) => setName(event.target.value)}
            className={cn(fieldClass, "mt-2 h-11")}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
            Email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.com"
            value={email}
            onFocus={prepareTurnstile}
            onChange={(event) => setEmail(event.target.value)}
            className={cn(fieldClass, "mt-2 h-11")}
          />
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor={`${uid}-message`} className="font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
            Message
          </label>
          <span className={cn("font-mono text-[0.625rem] tabular-nums", nearLimit ? "text-destructive" : "text-muted-foreground")}>
            {message.length.toLocaleString()} / {MAX_MESSAGE.toLocaleString()}
          </span>
        </div>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={7}
          placeholder="How can we help?"
          maxLength={MAX_MESSAGE}
          value={message}
          onFocus={prepareTurnstile}
          onChange={(event) => setMessage(event.target.value)}
          className={cn(fieldClass, "mt-2 resize-y py-3")}
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input
          id={`${uid}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div ref={hostRef} className="min-h-[65px] empty:hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={sending}>
          {sending ? <Loader2 className="animate-spin" /> : <Send />}
          {sending ? "Sending…" : "Send message"}
        </Button>
        <p role="alert" className="min-h-5 text-sm text-destructive">
          {error}
        </p>
      </div>
    </form>
  );
}
