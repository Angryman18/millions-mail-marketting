import { isValidEmail } from "@/lib/utils";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
/** Discord caps an embed description at 4096 characters; the rest goes in a follow-up message. */
const EMBED_CHUNK = 4000;

const fail = (error: string, status = 400) => Response.json({ ok: false, error }, { status });

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("[contact] TURNSTILE_SECRET_KEY is not set");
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
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (err) {
    console.error("[contact] Turnstile verification failed", err);
    return false;
  }
}

async function postToDiscord(url: string, payload: unknown): Promise<boolean> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) console.error("[contact] Discord webhook responded", res.status);
  return res.ok;
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return fail("Invalid request.");
  }

  // Honeypot: real users never see or fill this field. Pretend success.
  if (typeof data.honeypot === "string" && data.honeypot) return Response.json({ ok: true });

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const token = typeof data.token === "string" ? data.token : "";

  if (!name || name.length > MAX_NAME) return fail("Please enter your name.");
  if (!isValidEmail(email) || email.length > MAX_EMAIL) return fail("Please enter a valid email address.");
  if (!message) return fail("Please write a message.");
  if (message.length > MAX_MESSAGE) return fail(`Messages are limited to ${MAX_MESSAGE} characters.`);
  if (!token) return fail("Please complete the verification.");

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(token, ip))) return fail("Verification failed. Please try again.");

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error("[contact] DISCORD_WEBHOOK_URL is not set");
    return fail("Something went wrong. Please email us instead.", 500);
  }

  try {
    const sent = await postToDiscord(webhook, {
      // Never let user text ping @everyone, roles or users.
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: "New contact message",
          description: message.slice(0, EMBED_CHUNK),
          color: 0x2563eb,
          fields: [
            { name: "Name", value: name, inline: true },
            { name: "Email", value: email, inline: true },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    });
    if (!sent) return fail("Something went wrong. Please email us instead.", 502);

    const rest = message.slice(EMBED_CHUNK);
    if (rest) await postToDiscord(webhook, { allowed_mentions: { parse: [] }, content: `(continued) ${rest}` });
  } catch (err) {
    console.error("[contact] Discord webhook failed", err);
    return fail("Something went wrong. Please email us instead.", 502);
  }

  return Response.json({ ok: true });
}
