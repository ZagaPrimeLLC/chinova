"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Eased wheel scrolling on desktop. Skipped on touch devices, where native
 * scrolling is already smooth, and for visitors who prefer reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const lenis = new Lenis({ duration: 1.05, anchors: true, autoRaf: true });
    return () => lenis.destroy();
    // Rebuilt on navigation so page height is measured fresh.
  }, [pathname]);

  return null;
}
