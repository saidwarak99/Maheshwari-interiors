import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@lib/cn";

type FrameRatio = "16/9" | "4/3" | "3/4" | "1/1" | "21/9";

export interface ResponsiveFrameProps {
  ratio?: FrameRatio;
  src?: string;
  alt?: string;
  focalPoint?: string;
  caption?: string;
  statusLabel?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
  className?: string;
}

const ratioClasses: Record<FrameRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
};

/**
 * Aspect-locked responsive media container preventing Cumulative Layout Shift (CLS)
 * and supporting configurable focal points and explicit placeholder framing.
 */
export function ResponsiveFrame({
  ratio = "4/3",
  src,
  alt = "",
  focalPoint = "50% 50%",
  caption,
  statusLabel,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  children,
  className,
}: ResponsiveFrameProps) {
  return (
    <figure className={cn("space-y-3", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden border border-[var(--surface-border)] bg-[var(--surface-elevated)]",
          ratioClasses[ratio]
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
            style={{ objectPosition: focalPoint }}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            {children ?? (
              <>
                <span className="miw-eyebrow">Architectural Frame ({ratio})</span>
                <p className="mt-2 text-sm text-[var(--surface-fg-muted)]">
                  Awaiting verified photography
                </p>
              </>
            )}
          </div>
        )}
        {statusLabel ? (
          <span className="absolute left-3 top-3 border border-[var(--surface-border)] bg-[var(--surface-bg)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--surface-fg)]">
            {statusLabel}
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="text-sm text-[var(--surface-fg-muted)]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
