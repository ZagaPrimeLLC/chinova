"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  variant?: "modal" | "drawer";
  children: ReactNode;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  variant = "modal",
  children,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Dialog"}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-forest-deep/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          "relative z-10 bg-cream text-ink shadow-2xl border border-sage-border flex flex-col max-h-[90vh]",
          variant === "drawer"
            ? "fixed right-0 top-0 bottom-0 h-full max-h-none w-full max-w-md rounded-l-2xl border-r-0"
            : "w-[calc(100%-2rem)] max-w-lg rounded-[20px]",
          className
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sage-border px-6 py-4">
          <div>
            {title && (
              <h2 className="font-serif text-[22px] font-medium text-forest-deep leading-snug">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 text-[13px] text-ink-muted">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1.5 text-ink-muted hover:bg-sage hover:text-forest-deep transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 flex-1">{children}</div>
      </div>
    </div>
  );
}

export const Drawer = (props: Omit<ModalProps, "variant">) => (
  <Modal {...props} variant="drawer" />
);
