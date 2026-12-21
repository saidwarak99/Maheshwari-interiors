import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export const metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await contentRepo.portfolio.listPublishedProjects();

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>Phase 3</span>
          <span aria-hidden="true">/</span>
          <code>/projects</code>
        </div>
        <EditorialHeading as="h1" scale="h1" eyebrow="Completed Work">
          Architectural Portfolio
        </EditorialHeading>
        <p className="miw-measure text-base text-[var(--surface-fg-muted)]">
          Published completed projects: <strong>{projects.length}</strong>. No sample or
          fabricated residential/commercial projects are displayed. Once verified project
          photography and room stories are approved by the client, Phase 3 will render the
          filterable exhibition here.
        </p>
        <div className="flex flex-wrap gap-4">
          <ActionLink href="/designs" variant="primary">
            Explore Conceptual Catalogue Stub
          </ActionLink>
          <ActionLink href="/" variant="secondary">
            Return Home
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
