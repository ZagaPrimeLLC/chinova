"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

/** Thin gold bar across the top that fills as the page is read. */
export function ScrollProgress() {
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, display: reduced ? "none" : undefined }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gold"
    />
  );
}
