import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "sage" | "gold" | "forest" | "outline" | "cream";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  sage: "bg-sage text-forest border border-sage-border",
  gold: "bg-gold/10 text-gold-muted border border-gold/30",
  forest: "bg-forest text-cream border border-forest",
  cream: "bg-cream text-ink-muted border border-sage-border",
  outline: "bg-transparent text-forest border border-sage-border",
};

export function Badge({
  variant = "sage",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium leading-none tracking-wide",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export const Chip = Badge;
