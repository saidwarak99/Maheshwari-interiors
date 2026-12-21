import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const business = await contentRepo.business.getBusinessInfo();
  const entries = [
    { label: "WhatsApp", item: business.verifiedContacts.whatsapp },
    { label: "Phone", item: business.verifiedContacts.phone },
    { label: "Email", item: business.verifiedContacts.email },
    { label: "Studio Address", item: business.verifiedContacts.studioAddress },
  ];

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>Phase 6</span>
          <span aria-hidden="true">/</span>
          <code>/contact</code>
        </div>
        <EditorialHeading as="h1" scale="h1" eyebrow="Client Verification Pending">
          Contact Maheshwari Interior Works
        </EditorialHeading>
        <dl className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
          {entries.map((entry) => (
            <div key={entry.label} className="py-4">
              <dt className="miw-eyebrow">{entry.label}</dt>
              <dd className="mt-1 text-sm text-[var(--surface-fg-muted)]">
                {entry.item.value ?? entry.item.note}
              </dd>
            </div>
          ))}
        </dl>
        <ActionLink href="/" variant="secondary">
          Return to Phase 1 Overview
        </ActionLink>
      </div>
    </Section>
  );
}
