import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { EditorialHeading, Grid, Section } from "@design-system/index";

export const metadata = {
  title: "Services",
};

export default async function ServicesPage() {
  const services = await contentRepo.services.listServices();

  return (
    <Section surface="ivory" spacing="default">
      <div className="space-y-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
            <span>Phase 6</span>
            <span aria-hidden="true">/</span>
            <code>/services</code>
          </div>
          <EditorialHeading as="h1" scale="h1" eyebrow="Primary Services">
            Studio Services
          </EditorialHeading>
          <p className="miw-measure text-sm text-[var(--surface-fg-muted)]">
            Primary practice areas for Maheshwari Interior Works in Hyderabad. Final deliverables
            remain provisional pending client sign-off.
          </p>
        </div>

        <Grid>
          {services.map((service) => (
            <article
              key={service.id}
              className="col-span-4 space-y-3 border border-[var(--surface-border)] p-6 md:col-span-4 lg:col-span-4"
            >
              <p className="miw-eyebrow">Interior Design &amp; Execution</p>
              <h2 className="font-serif text-2xl">{service.title}</h2>
              <p className="text-sm text-[var(--surface-fg-muted)]">{service.summary}</p>
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex min-h-[44px] items-center text-sm font-medium underline underline-offset-4"
              >
                View service route &rarr;
              </Link>
            </article>
          ))}
        </Grid>
      </div>
    </Section>
  );
}
