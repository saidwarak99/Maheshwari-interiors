import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata: Metadata = {
  title: "Privacy & Data Handling",
  description:
    "How Maheshwari Interiors handles data: database-free design shortlists stored locally and user-initiated WhatsApp or email consultation drafts.",
  alternates: {
    canonical: "/privacy",
  },
};

export default async function PrivacyPage() {
  const business = await contentRepo.business.getBusinessInfo();

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-10">
        <div className="space-y-4 border-b border-[var(--surface-border)] pb-8">
          <EditorialHeading as="h1" scale="h1" eyebrow={`${business.brandName} · Data Handling`}>
            Privacy &amp; Data Handling
          </EditorialHeading>
          <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
            This website is designed to operate without user accounts, server-side enquiry
            databases, or third-party behavioral analytics trackers.
          </p>
        </div>

        <dl className="divide-y divide-[var(--surface-border)] border-b border-[var(--surface-border)]">
          <div className="space-y-2 py-6">
            <dt className="font-serif text-2xl text-[var(--surface-fg)]">Saved design shortlist</dt>
            <dd className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
              When you save concepts in the showroom, only design identifiers are stored locally in
              your browser (<code className="text-[var(--surface-fg)]">miw:saved:v1</code>). They
              are not transmitted to a server and can be cleared anytime from your browser settings
              or the Saved Designs page.
            </dd>
          </div>

          <div className="space-y-2 py-6">
            <dt className="font-serif text-2xl text-[var(--surface-fg)]">Consultation drafts</dt>
            <dd className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
              Information entered on the consultation page formats an editable message locally for
              your review. Opening WhatsApp or your email application hands that draft to your
              chosen app; nothing is submitted or stored automatically by this website.
            </dd>
          </div>

          <div className="space-y-2 py-6">
            <dt className="font-serif text-2xl text-[var(--surface-fg)]">Conceptual imagery</dt>
            <dd className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
              Editorial visuals and the optional 3D Living Studio are presented as conceptual design
              studies unless explicitly identified as verified completed client photography.
            </dd>
          </div>

          {business.verifiedContacts.email.value ? (
            <div className="space-y-2 py-6">
              <dt className="font-serif text-2xl text-[var(--surface-fg)]">Questions</dt>
              <dd className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
                For questions regarding data handling or project confidentiality, contact{" "}
                <a
                  href={
                    business.verifiedContacts.email.href ??
                    `mailto:${business.verifiedContacts.email.value}`
                  }
                  className="font-medium text-[var(--surface-fg)] underline underline-offset-4"
                >
                  {business.verifiedContacts.email.value}
                </a>
                .
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="flex flex-wrap gap-4">
          <ActionLink href="/contact" variant="primary">
            Contact Studio
          </ActionLink>
          <ActionLink href="/" variant="secondary">
            Return Home
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
