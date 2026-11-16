import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps extends HTMLAttributes<HTMLDivElement> {
  withLine?: boolean;
  tone?: "gold" | "light";
}

export function Eyebrow({
  className,
  withLine = true,
  tone = "gold",
  children,
  ...props
}: EyebrowProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)} {...props}>
      {withLine && (
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-6 shrink-0",
            tone === "light" ? "bg-gold-soft/70" : "bg-gold"
          )}
        />
      )}
      <span
        className={cn(
          "font-sans text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em] leading-tight",
          tone === "light" ? "text-gold-soft" : "text-gold-muted"
        )}
      >
        {children}
      </span>
    </div>
  );
}
