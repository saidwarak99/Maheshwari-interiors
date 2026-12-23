import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata = {
  title: "Process",
  description:
    "The four-stage design and execution workflow of Maheshwari Interiors: Connect, Design & Quote, Execute, and Handover.",
};

export default async function ProcessPage() {
  const business = await contentRepo.business.getBusinessInfo();

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <EditorialHeading as="h1" scale="h1" eyebrow={`${business.brandName} · Workflow`}>
          Design &amp; Execution Process
        </EditorialHeading>
        <p className="miw-measure text-sm leading-relaxed text-[var(--surface-fg-muted)]">
          From the initial complimentary consultation through quality handover, every engagement
          follows four structured stages. Specific payment milestones and warranty terms are agreed
          transparently in writing per commission.
        </p>
        <ol className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
          {business.processStages.map((stage) => (
            <li key={stage.id} className="space-y-1.5 py-5">
              <p className="miw-eyebrow">Stage {stage.stepNumber}</p>
              <h2 className="font-serif text-2xl">{stage.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
                {stage.summary}
              </p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-4">
          <ActionLink href="/consultation" variant="primary">
            Book a free consultation
          </ActionLink>
          <ActionLink href="/" variant="secondary">
            Return Home
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
