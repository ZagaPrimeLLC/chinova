import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-forest-deep">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function MarkdownRenderer({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const blocks = content.trim().split(/\n\s*\n/);

  return (
    <div className={cn("space-y-5 text-[16px] leading-[1.75] text-ink-muted", className)}>
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="font-serif text-[22px] sm:text-[24px] font-medium text-forest-deep pt-2"
            >
              {renderInline(trimmed.slice(4))}
            </h3>
          );
        }

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="font-serif text-[26px] sm:text-[30px] font-normal text-forest-deep pt-3"
            >
              {renderInline(trimmed.slice(3))}
            </h2>
          );
        }

        const lines = trimmed.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={index} className="space-y-2.5 pl-1">
              {lines.map((line, liIdx) => (
                <li key={liIdx} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0"
                  />
                  <span>{renderInline(line.trim().slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}
