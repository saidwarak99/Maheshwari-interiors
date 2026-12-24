import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export default function NotFound() {
  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-2xl space-y-6">
        <EditorialHeading as="h1" scale="h1" eyebrow="404 · Page Unavailable">
          This page could not be found.
        </EditorialHeading>
        <p className="miw-measure text-base text-[var(--surface-fg-muted)]">
          The space or page you are looking for may have moved or is no longer available.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ActionLink href="/projects" variant="primary">
            Explore projects
          </ActionLink>
          <ActionLink href="/" variant="secondary">
            Return home
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
