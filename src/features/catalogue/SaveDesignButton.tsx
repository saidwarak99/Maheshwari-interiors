"use client";

import { useMotionContext } from "@features/motion";
import { cn } from "@lib/cn";

export interface SaveDesignButtonProps {
  designId: string;
  designTitle: string;
  saved: boolean;
  onToggle: (designId: string) => void;
  variant?: "subtle" | "ink";
  className?: string;
}

/**
 * Accessible shortlist bookmark control with restrained tactile feedback and >= 44px touch target.
 */
export function SaveDesignButton({
  designId,
  designTitle,
  saved,
  onToggle,
  variant = "subtle",
  className,
}: SaveDesignButtonProps) {
  const { isReducedMotion } = useMotionContext();

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${designTitle} from saved shortlist`
          : `Save ${designTitle} to shortlist`
      }
      onClick={() => onToggle(designId)}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--miw-ink)]",
        isReducedMotion ? "" : "transition-colors duration-200",
        variant === "ink"
          ? saved
            ? "border-[var(--miw-ink)] bg-[#35332F] text-[var(--miw-ivory)]"
            : "border-[var(--miw-ink)] bg-[var(--miw-ink)] text-[var(--miw-ivory)] hover:bg-transparent hover:text-[var(--miw-ink)]"
          : saved
            ? "border-[var(--miw-ink)] bg-[var(--miw-ink)] text-[var(--miw-ivory)]"
            : "border-[#151513]/30 bg-transparent text-[var(--miw-ink)] hover:border-[var(--miw-ink)]",
        className
      )}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        aria-hidden="true"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M3.5 2.5h9v11l-4.5-3-4.5 3v-11z" />
      </svg>
      <span>{saved ? "Saved" : "Save design"}</span>
    </button>
  );
}
