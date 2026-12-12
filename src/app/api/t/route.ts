import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb, siteEvents } from "@/lib/db";
import { hasDatabase } from "@/lib/db/static-content";
import { classifySource } from "@/lib/analytics/source";
import { siteConfig } from "@/config/site";

/**
 * Cookieless page-view collector. Stores no IP address: the visitor id is a
 * SHA-256 of (secret + today's date + IP + user agent), so it cannot be
 * reversed, and the same person gets a new id every day.
 */
const EVENT_NAMES = [
  "pageview", "book_click", "call_click", "email_click", "whatsapp_click",
  "booking_submitted", "contact_submitted",
] as const;

const payload = z.object({
  n: z.enum(EVENT_NAMES),
  p: z.string().max(300),
  r: z.string().max(300).optional().nullable(), // referrer host (session landing)
  s: z.string().regex(/^[a-z0-9]{8,40}$/i), // per-tab session id
  us: z.string().max(80).optional().nullable(),
  um: z.string().max(80).optional().nullable(),
  uc: z.string().max(120).optional().nullable(),
});

const BOT = /bot|crawl|spider|slurp|preview|monitor|lighthouse|headless|curl|wget|python|axios|node-fetch|uptime/i;

function device(ua: string): string {
  if (/ipad|tablet|(android(?!.*mobile))/i.test(ua)) return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

async function hash(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function cfRegion(): Promise<string | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const cf = getCloudflareContext().cf as { regionCode?: string } | undefined;
    return cf?.regionCode ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!hasDatabase() || !ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });

  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  const parsed = payload.safeParse(body);
  if (!parsed.success) return new NextResponse(null, { status: 204 });
  const e = parsed.data;

  const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const day = new Date().toISOString().slice(0, 10);
  const siteHost = new URL(siteConfig.url).host;
  const referrerHost = e.r ? e.r.toLowerCase().replace(/^www\./, "").slice(0, 120) : null;
  const path = e.p.split("?")[0]!.split("#")[0]!.slice(0, 200) || "/";

  try {
    await getDb().insert(siteEvents).values({
      name: e.n,
      path,
      referrerHost: referrerHost === siteHost.replace(/^www\./, "") ? null : referrerHost,
      source: classifySource({ referrerHost, utmSource: e.us, utmMedium: e.um, siteHost }),
      medium: e.um?.slice(0, 60) || null,
      campaign: e.uc?.slice(0, 100) || null,
      device: device(ua),
      country: request.headers.get("cf-ipcountry"),
      region: await cfRegion(),
      visitorId: await hash(`${process.env.AUTH_SECRET ?? "chinova"}|${day}|${ip}|${ua}`),
      sessionId: e.s,
    });
  } catch {
    // Analytics must never break the site.
  }
  return new NextResponse(null, { status: 204 });
}
