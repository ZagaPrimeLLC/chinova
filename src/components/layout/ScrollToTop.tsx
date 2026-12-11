"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to top"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 h-11 w-11 rounded-full bg-forest text-cream border border-gold/40 shadow-lg flex items-center justify-center hover:bg-forest-hover hover:border-gold transition-colors cursor-pointer"
    >
      <ArrowUp className="h-5 w-5 text-gold-soft" aria-hidden="true" />
    </button>
  );
}
