import { createHash } from "node:crypto";

const MIN_SUBMIT_MS = 2500;
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const rateLimitStore = new Map<string, number[]>();

export function hashClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const rawIp =
    forwarded?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown";
  return createHash("sha256").update(rawIp).digest("hex").slice(0, 24);
}

export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const timestamps = (rateLimitStore.get(key) ?? []).filter(
    (t) => t > windowStart
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitStore.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  rateLimitStore.set(key, timestamps);
  return true;
}

export async function verifyTurnstileIfConfigured(
  token?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Optional env-flag integration
  if (!token) return false;

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export interface SpamCheckResult {
  ok: boolean;
  reason?: "honeypot" | "too_fast" | "rate_limited" | "turnstile_failed";
}

export async function validateSubmissionSecurity(params: {
  honeypot?: string;
  formLoadedAt: number;
  turnstileToken?: string;
  headers: Headers;
  scope: string;
}): Promise<SpamCheckResult> {
  if (params.honeypot && params.honeypot.trim().length > 0) {
    return { ok: false, reason: "honeypot" };
  }

  const elapsed = Date.now() - params.formLoadedAt;
  if (elapsed < MIN_SUBMIT_MS) {
    return { ok: false, reason: "too_fast" };
  }

  const ipHash = hashClientIp(params.headers);
  if (!checkRateLimit(`${params.scope}:${ipHash}`)) {
    return { ok: false, reason: "rate_limited" };
  }

  const turnstileOk = await verifyTurnstileIfConfigured(params.turnstileToken);
  if (!turnstileOk) {
    return { ok: false, reason: "turnstile_failed" };
  }

  return { ok: true };
}
