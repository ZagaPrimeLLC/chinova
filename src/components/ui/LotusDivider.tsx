import { cn } from "@/lib/utils";

export function LotusDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-4 my-8", className)}
    >
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-gold/45" />
      <svg
        width="24"
        height="14"
        viewBox="0 0 24 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold shrink-0"
      >
        <path
          d="M12 1C12 1 14.5 5 14.5 8.5C14.5 10.5 13.4 12 12 13C10.6 12 9.5 10.5 9.5 8.5C9.5 5 12 1 12 1Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        <path
          d="M4 9.5C6.5 7 9 7.5 10.5 11.5C8 12.5 5.5 11.8 4 9.5Z"
          fill="currentColor"
          fillOpacity="0.55"
        />
        <path
          d="M20 9.5C17.5 7 15 7.5 13.5 11.5C16 12.5 18.5 11.8 20 9.5Z"
          fill="currentColor"
          fillOpacity="0.55"
        />
      </svg>
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-gold/45" />
    </div>
  );
}
