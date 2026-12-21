import type { ReactNode } from "react";
import { cn } from "@lib/cn";
import type { SurfaceTheme } from "../tokens";
import { Container } from "./Container";

export interface SectionProps {
  children: ReactNode;
  surface?: SurfaceTheme;
  bleed?: boolean;
  spacing?: "compact" | "default" | "spacious";
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
}

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  compact: "py-12 md:py-16",
  default: "py-16 md:py-24",
  spacious: "py-20 md:py-32",
};

/**
 * Full-bleed themed architectural section supporting light (ivory, mineral)
 * and dark (charcoal, ink) chapters with guaranteed contrast tokens.
 */
export function Section({
  children,
  surface = "ivory",
  bleed = false,
  spacing = "default",
  className,
  id,
  "aria-labelledby": ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      data-surface={surface}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "w-full bg-[var(--surface-bg)] text-[var(--surface-fg)] transition-colors",
        spacingClasses[spacing],
        className
      )}
    >
      <Container bleed={bleed}>{children}</Container>
    </section>
  );
}
