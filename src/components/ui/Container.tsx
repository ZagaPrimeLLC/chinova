import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

export function Container({
  className,
  size = "default",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "narrow"
          ? "max-w-[900px]"
          : size === "wide"
            ? "max-w-[1400px]"
            : "max-w-[1200px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
