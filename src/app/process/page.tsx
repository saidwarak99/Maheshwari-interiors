import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata = {
  title: "Process",
};

export default async function ProcessPage() {
  const business = await contentRepo.business.getBusinessInfo();

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>Phase 6</span>
          <span aria-hidden="true">/</span>
          <code>/process</code>
        </div>
        <EditorialHeading as="h1" scale="h1" eyebrow="Provisional Workflow">
          Design &amp; Execution Process
        </EditorialHeading>
        <ol className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
          {business.processStages.map((stage) => (
            <li key={stage.id} className="space-y-1.5 py-5">
              <p className="miw-eyebrow">Stage {stage.stepNumber}</p>
              <h2 className="font-serif text-2xl">{stage.title}</h2>
              <p className="text-sm text-[var(--surface-fg-muted)]">{stage.summary}</p>
            </li>
          ))}
        </ol>
        <ActionLink href="/" variant="secondary">
          Return to Phase 1 Overview
        </ActionLink>
      </div>
    </Section>
  );
}
