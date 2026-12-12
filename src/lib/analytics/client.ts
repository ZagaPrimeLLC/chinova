"use client";

import { classifySource, type Channel } from "./source";

/**
 * Browser half of the cookieless analytics. The session id and the landing
 * attribution live in sessionStorage, which the browser clears when the tab
 * closes. Nothing is sent when the visitor has Global Privacy Control or Do
 * Not Track turned on, or chose "Essential Only" on the cookie notice.
 */
type Attribution = { r: string | null; us: string | null; um: string | null; uc: string | null };

const KEY = "chv_s";

function optedOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true || nav.doNotTrack === "1") return true;
  try {
    return localStorage.getItem("chinova_cookie_notice_v1") === "essential_only";
  } catch {
    return false;
  }
}

function session(): { id: string; a: Attribution } {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  const params = new URLSearchParams(location.search);
  let r: string | null = null;
  try {
    r = document.referrer ? new URL(document.referrer).host : null;
  } catch {}
  if (r === location.host) r = null;
  const s = {
    id: Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join(""),
    a: { r, us: params.get("utm_source"), um: params.get("utm_medium"), uc: params.get("utm_campaign") },
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
  return s;
}

let last = { key: "", at: 0 };

export function track(name: string, path: string = location.pathname): void {
  if (typeof window === "undefined" || optedOut()) return;
  // Ignore an identical event fired twice within a second (double effects, double clicks).
  const key = `${name}|${path}`;
  const now = performance.now();
  if (key === last.key && now - last.at < 1000) return;
  last = { key, at: now };
  const s = session();
  const body = JSON.stringify({ n: name, p: path, s: s.id, ...s.a });
  try {
    if (navigator.sendBeacon?.(new URL("/api/t", location.origin).toString(), new Blob([body], { type: "text/plain" }))) return;
  } catch {}
  fetch("/api/t", { method: "POST", body, keepalive: true, headers: { "content-type": "text/plain" } }).catch(() => {});
}

/** The channel this visit came from, for attaching to a booking request. */
export function sessionChannel(): Channel | null {
  if (typeof window === "undefined") return null;
  const { a } = session();
  return classifySource({ referrerHost: a.r, utmSource: a.us, utmMedium: a.um, siteHost: location.host });
}
