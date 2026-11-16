import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, id, options, placeholder, ...props }, ref) => {
    const selectId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="text-[13px] font-medium text-forest-deep"
          >
            {label}
            {props.required && <span className="text-gold ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
            className={cn(
              "w-full appearance-none rounded-xl border bg-surface-card px-4 py-2.5 pr-10 text-[15px] text-ink transition-colors cursor-pointer",
              error
                ? "border-crisis-ink focus-visible:outline-crisis-ink"
                : "border-sage-border hover:border-forest/40 focus:border-forest",
              "disabled:opacity-60 disabled:cursor-not-allowed",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="">{placeholder}</option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
          />
        </div>
        {hint && !error && (
          <p id={`${selectId}-hint`} className="text-[12px] text-ink-muted">
            {hint}
          </p>
        )}
        {error && (
          <p id={`${selectId}-error`} role="alert" className="text-[12px] text-crisis-ink font-medium">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";
