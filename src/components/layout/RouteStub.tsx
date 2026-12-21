import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export interface RouteStubProps {
  routePath: string;
  phase: string;
  eyebrow: string;
  title: string;
  summary: string;
  requirementsNote: string;
}

/**
 * Shared Phase 1 route placeholder verifying valid App Router paths per SITEMAP.md
 * without inventing production copy or prematurely implementing Phases 2–6.
 */
export function RouteStub({
  routePath,
  phase,
  eyebrow,
  title,
  summary,
  requirementsNote,
}: RouteStubProps) {
  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>{phase}</span>
          <span aria-hidden="true">/</span>
          <code>{routePath}</code>
        </div>

        <EditorialHeading as="h1" scale="h1" eyebrow={eyebrow}>
          {title}
        </EditorialHeading>

        <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
          {summary}
        </p>

        <div className="border-t border-[var(--surface-border)] pt-6 text-sm text-[var(--surface-fg-muted)]">
          <p className="font-medium text-[var(--surface-fg)]">Planned Scope & Guardrails</p>
          <p className="mt-2 miw-measure">{requirementsNote}</p>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <ActionLink href="/" variant="primary">
            Return to Phase 1 Overview
          </ActionLink>
          <ActionLink href="/design-system" variant="secondary">
            Inspect Design System Preview
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
