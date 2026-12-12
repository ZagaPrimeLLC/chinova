"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics/client";

/** Records one page view per route change, plus clicks on call, email, WhatsApp and booking links. */
export function SiteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    track("pageview", pathname);
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (!href) return;
      if (href.startsWith("tel:")) track("call_click");
      else if (href.startsWith("mailto:")) track("email_click");
      else if (/wa\.me|whatsapp/i.test(href)) track("whatsapp_click");
      else if (href.startsWith("/book-appointment") && location.pathname !== "/book-appointment") track("book_click");
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
