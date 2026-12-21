import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export default function NotFound() {
  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-2xl space-y-6">
        <EditorialHeading as="h1" scale="h1" eyebrow="404 · Not Found">
          This architectural space could not be found.
        </EditorialHeading>
        <p className="text-base text-[var(--surface-fg-muted)]">
          The requested route or unverified project slug is unavailable.
        </p>
        <ActionLink href="/" variant="primary">
          Return Home
        </ActionLink>
      </div>
    </Section>
  );
}
