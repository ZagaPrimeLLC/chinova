"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { cn } from "@/lib/utils";

/**
 * Full-bleed media that drifts slowly as the page scrolls. The media is
 * anchored to the top of the frame and only ever slides upward, so the top
 * of the picture (where faces are) is never cut off when it comes into view.
 */
export function Parallax({
  children,
  className,
  strength = 5,
  atPageTop = false,
}: {
  children: ReactNode;
  className?: string;
  /** Extra picture height, as a percentage of the frame, that the drift uses. */
  strength?: number;
  /** Set for a hero that is already on screen when the page loads. */
  atPageTop?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: atPageTop ? ["start start", "end start"] : ["start end", "end start"],
  });
  // Percentages of the moving box, which is (100 + strength)% of the frame.
  const travel = (strength / (100 + strength)) * 100;
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `-${travel}%`]);

  return (
    <div ref={frame} className={cn("overflow-hidden", className)}>
      <motion.div
        style={{ bottom: `-${strength}%`, y: reduced ? "0%" : y }}
        className="absolute inset-x-0 top-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Moves a whole framed picture a few pixels against the scroll. Nothing inside
 * the frame is cropped.
 */
export function Float({
  children,
  className,
  distance = 22,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div
      ref={frame}
      style={{ y: reduced ? 0 : y }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
