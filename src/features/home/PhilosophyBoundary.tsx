import Link from "next/link";
import { EditorialHeading, Grid, Section } from "@design-system/index";
import { RevealMask } from "@features/motion";

export interface PhilosophyBoundaryProps {
  primaryTagline: string;
}

/**
 * Temporary Phase 2B structural boundary verifying smooth transition from the
 * dark Architectural Threshold hero onto the Warm Ivory (#F5F3EE) canvas.
 * Full Philosophy chapter implementation belongs to Phase 2C.
 */
export function PhilosophyBoundary({ primaryTagline }: PhilosophyBoundaryProps) {
  return (
    <Section
      id="philosophy-boundary"
      surface="ivory"
      spacing="spacious"
      aria-labelledby="philosophy-boundary-heading"
    >
      <Grid className="items-end">
        <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-8">
          <RevealMask>
            <EditorialHeading
              as="h2"
              scale="h1"
              id="philosophy-boundary-heading"
              eyebrow="Our Philosophy"
            >
              {primaryTagline}
            </EditorialHeading>
          </RevealMask>

          <RevealMask delay={0.08}>
            <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
              Phase 2B structural transition boundary. This section confirms smooth scroll entry
              and reverse transition between the Architectural Threshold hero and the Warm Ivory
              editorial canvas prior to Phase 2C full chapter implementation.
            </p>
          </RevealMask>
        </div>

        <div className="col-span-4 flex flex-wrap gap-4 md:col-span-8 lg:col-span-4 lg:justify-end">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center border border-[var(--surface-border)] px-5 py-2.5 text-sm font-medium hover:border-[var(--miw-ink)]"
          >
            Portfolio Stub
          </Link>
          <Link
            href="/design-system"
            className="inline-flex min-h-[44px] items-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-sm font-medium text-[var(--miw-ivory)] hover:opacity-90"
          >
            Design System
          </Link>
        </div>
      </Grid>
    </Section>
  );
}
