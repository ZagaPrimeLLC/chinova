import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, rows = 4, ...props }, ref) => {
    const textareaId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-[13px] font-medium text-forest-deep"
          >
            {label}
            {props.required && <span className="text-gold ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
          className={cn(
            "w-full rounded-xl border bg-surface-card px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/50 transition-colors resize-y",
            error
              ? "border-crisis-ink focus-visible:outline-crisis-ink"
              : "border-sage-border hover:border-forest/40 focus:border-forest",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p id={`${textareaId}-hint`} className="text-[12px] text-ink-muted">
            {hint}
          </p>
        )}
        {error && (
          <p id={`${textareaId}-error`} role="alert" className="text-[12px] text-crisis-ink font-medium">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
