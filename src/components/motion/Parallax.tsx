"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { cn } from "@/lib/utils";

/**
 * Drifts its contents against the scroll. Give the frame a size (or
 * `absolute inset-0`) and place an image or MotionVideo with `fill` inside;
 * the frame clips the overflow.
 */
export function Parallax({
  children,
  className,
  strength = 8,
  zoom = false,
}: {
  children: ReactNode;
  className?: string;
  /** How far the media travels, as a percentage of the frame height. */
  strength?: number;
  /** Slowly scale up while scrolling past. */
  zoom?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, zoom ? 1.12 : 1]);

  return (
    <div ref={frame} className={cn("overflow-hidden", className)}>
      <motion.div
        // Taller than the frame so the drift never shows an edge.
        style={{
          top: `-${strength}%`,
          bottom: `-${strength}%`,
          y: reduced ? 0 : y,
          scale: reduced ? 1 : scale,
        }}
        className="absolute inset-x-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
