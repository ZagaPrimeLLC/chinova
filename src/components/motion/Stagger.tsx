"use client";

import { Children, type ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Reveals each direct child in turn, once, when the group scrolls into view. */
export function Stagger({
  children,
  className,
  gap = 0.09,
  delay = 0,
  distance = 26,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  distance?: number;
  /** Animate on load instead of waiting for scroll (for heroes). */
  immediate?: boolean;
}) {
  const reduced = useReducedMotionSafe();
  const reveal = immediate
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <motion.div
      className={className}
      initial="hide"
      {...reveal}
      variants={{ show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {Children.map(children, (child) =>
        child == null || child === false ? null : (
          <motion.div
            variants={{
              hide: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: distance },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
            }}
          >
            {child}
          </motion.div>
        )
      )}
    </motion.div>
  );
}
