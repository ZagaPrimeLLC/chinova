import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  as: HeadingTag = "h2",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <Eyebrow tone={tone === "light" ? "light" : "gold"}>{eyebrow}</Eyebrow>
      )}
      <HeadingTag
        className={cn(
          "font-serif font-normal tracking-[-0.015em] leading-[1.18]",
          "text-[30px] sm:text-[38px] md:text-[44px]",
          tone === "light" ? "text-cream" : "text-forest-deep"
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "text-[16px] sm:text-[17px] leading-[1.65] max-w-2xl",
            tone === "light" ? "text-sage/90" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
