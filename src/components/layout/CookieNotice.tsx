"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";

const STORAGE_KEY = "chinova_cookie_notice_v1";
const EVENT_NAME = "chinova-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_NAME, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieNotice() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const savePreference = (choice: "accepted" | "essential_only") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Notice"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 rounded-2xl border border-sage-border bg-surface-card p-4 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
        <div className="flex-1 text-[13px] text-ink-muted leading-relaxed">
          <p>
            We use essential cookies to keep this site secure, and count visits
            anonymously, without cookies, so we can improve the site. Choose
            Essential Only to turn visit counting off. We never sell your data.{" "}
            <Link href="/privacy-policy" className="text-forest-deep underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="primary"
              onClick={() => savePreference("accepted")}
            >
              Accept
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => savePreference("essential_only")}
            >
              Essential Only
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
