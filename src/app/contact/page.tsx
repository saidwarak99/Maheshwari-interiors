import { getVisibleContacts } from "@content/data/business";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const business = await contentRepo.business.getBusinessInfo();
  const visibleContacts = getVisibleContacts(business);

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>Phase 6</span>
          <span aria-hidden="true">/</span>
          <code>/contact</code>
        </div>

        <EditorialHeading as="h1" scale="h1" eyebrow={`${business.industry} · ${business.serviceRegion}`}>
          Contact Maheshwari Interior Works
        </EditorialHeading>

        <p className="miw-measure text-base text-[var(--surface-fg-muted)]">
          Unavailable contact channels remain hidden automatically until confirmed by the client.
        </p>

        {visibleContacts.length > 0 ? (
          <dl className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
            {visibleContacts.map((entry) => (
              <div key={entry.key} className="py-4">
                <dt className="miw-eyebrow">{entry.label}</dt>
                <dd className="mt-1 text-base font-medium text-[var(--surface-fg)]">
                  {entry.href ? (
                    <a href={entry.href} className="underline underline-offset-4">
                      {entry.value}
                    </a>
                  ) : (
                    entry.value
                  )}
                </dd>
                <p className="mt-1 text-xs text-[var(--surface-fg-muted)]">{entry.note}</p>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-[var(--surface-fg-muted)]">
            No active contact channels have been published yet.
          </p>
        )}

        <ActionLink href="/" variant="secondary">
          Return to Overview
        </ActionLink>
      </div>
    </Section>
  );
}
