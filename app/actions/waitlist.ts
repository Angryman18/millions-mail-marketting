"use server";

import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { isValidEmail } from "@/lib/utils";

const SOURCES = ["hero", "footer-cta"] as const;
export type WaitlistSource = (typeof SOURCES)[number];

export type WaitlistResult =
  | { ok: true; alreadySubscribed: boolean }
  | { ok: false; error: string };

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[waitlist] TURNSTILE_SECRET_KEY is not set");
    return false;
  }

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("[waitlist] Turnstile verification failed", err);
    return false;
  }
}

export async function joinWaitlist(input: {
  email: string;
  token: string;
  honeypot?: string;
  source?: WaitlistSource;
}): Promise<WaitlistResult> {
  const email = (input.email ?? "").trim().toLowerCase();

  // Honeypot: real users never see or fill this field. Pretend success.
  if (input.honeypot) return { ok: true, alreadySubscribed: false };

  if (!isValidEmail(email) || email.length > 254) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!input.token) {
    return { ok: false, error: "Please complete the verification." };
  }

  const h = await headers();
  const ip = h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;

  if (!(await verifyTurnstile(input.token, ip))) {
    return { ok: false, error: "Verification failed. Please try again." };
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("waitlist").insert({
      email,
      source: SOURCES.includes(input.source as WaitlistSource) ? input.source : "hero",
      user_agent: h.get("user-agent")?.slice(0, 500) ?? null,
    });

    if (error) {
      // 23505 = unique_violation → already on the list.
      if (error.code === "23505") return { ok: true, alreadySubscribed: true };
      console.error("[waitlist] insert failed", error);
      return { ok: false, error: "Something went wrong. Please try again." };
    }

    return { ok: true, alreadySubscribed: false };
  } catch (err) {
    console.error("[waitlist] unexpected error", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
