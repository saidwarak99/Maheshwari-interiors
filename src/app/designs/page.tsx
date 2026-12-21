import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Grid, ResponsiveFrame, Section } from "@design-system/index";

export const metadata = {
  title: "Design Catalogue",
};

export default async function DesignsPage() {
  const designs = await contentRepo.catalogue.listDesigns();

  return (
    <Section surface="ivory" spacing="default">
      <div className="space-y-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
            <span>Phase 4</span>
            <span aria-hidden="true">/</span>
            <code>/designs</code>
          </div>
          <EditorialHeading as="h1" scale="h1" eyebrow="Conceptual Discovery (Placeholder)">
            Room Design Catalogue
          </EditorialHeading>
          <p className="miw-measure text-base text-[var(--surface-fg-muted)]">
            Interactive search, multi-filter controls, and local shortlist saving will be built in
            Phase 4. Conceptual placeholders below are strictly separated from completed client
            projects.
          </p>
        </div>

        <Grid>
          {designs.map((item) => (
            <article key={item.id} className="col-span-4 space-y-4 md:col-span-4 lg:col-span-6">
              <ResponsiveFrame ratio="4/3" statusLabel="Conceptual Placeholder" />
              <div className="space-y-2">
                <h2 className="font-serif text-2xl">{item.title}</h2>
                <p className="text-sm text-[var(--surface-fg-muted)]">{item.summary}</p>
                <Link
                  href={`/designs/${item.slug}`}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium underline underline-offset-4"
                >
                  Inspect concept stub &rarr;
                </Link>
              </div>
            </article>
          ))}
        </Grid>

        <ActionLink href="/" variant="secondary">
          Return to Phase 1 Overview
        </ActionLink>
      </div>
    </Section>
  );
}
