import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const checkboxId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={checkboxId}
          className="inline-flex items-start gap-3 cursor-pointer select-none"
        >
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            aria-invalid={Boolean(error)}
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0 rounded border-sage-border text-forest accent-forest cursor-pointer",
              className
            )}
            {...props}
          />
          <span className="text-[13px] sm:text-[14px] leading-snug text-ink-muted">
            {label}
          </span>
        </label>
        {error && (
          <p role="alert" className="text-[12px] text-crisis-ink font-medium pl-7">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";
