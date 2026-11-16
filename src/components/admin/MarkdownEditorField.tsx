"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";

export function MarkdownEditorField({
  label,
  value,
  onChange,
  rows = 8,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  const [mode, setMode] = useState<"edit" | "preview" | "split">("split");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-forest-deep">{label}</span>
        <div className="inline-flex rounded-full border border-sage-border bg-surface-card p-0.5 text-[11px] font-medium">
          {(["edit", "split", "preview"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "px-2.5 py-1 rounded-full capitalize cursor-pointer transition-colors",
                mode === m
                  ? "bg-forest text-cream"
                  : "text-ink-muted hover:text-forest-deep"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "grid gap-4",
          mode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
        )}
      >
        {mode !== "preview" && (
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={rows}
            placeholder="## Heading&#10;&#10;Write in Markdown..."
            required
          />
        )}
        {mode !== "edit" && (
          <div className="rounded-xl border border-sage-border bg-cream p-4 max-h-80 overflow-y-auto">
            {value.trim() ? (
              <MarkdownRenderer content={value} />
            ) : (
              <p className="text-[13px] text-ink-muted italic">
                Live preview will appear here...
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
