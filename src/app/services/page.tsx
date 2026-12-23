import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { EditorialHeading, Grid, Section } from "@design-system/index";

export const metadata = {
  title: "Services",
  description:
    "Residential, commercial, and office interior design & execution services across Hyderabad by Maheshwari Interiors.",
};

export default async function ServicesPage() {
  const services = await contentRepo.services.listServices();

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="space-y-10">
        <div className="space-y-4">
          <EditorialHeading as="h1" scale="h1" eyebrow="Maheshwari Interiors · Hyderabad">
            Studio Services
          </EditorialHeading>
          <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
            Primary design and execution disciplines across Hyderabad—tailored to how you live,
            welcome guests, and work.
          </p>
        </div>

        <Grid>
          {services.map((service) => (
            <article
              key={service.id}
              className="col-span-4 flex flex-col justify-between space-y-5 border border-[var(--surface-border)] p-6 md:col-span-4 lg:col-span-4"
            >
              <div className="space-y-3">
                <p className="miw-eyebrow">Interior Design &amp; Execution</p>
                <h2 className="font-serif text-2xl text-[var(--surface-fg)]">{service.title}</h2>
                <p className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
                  {service.detailedDescription}
                </p>
                <ul className="space-y-1 border-t border-[var(--surface-border)] pt-3 text-xs text-[var(--surface-fg-muted)]">
                  {service.subcategories.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--surface-border)] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.12em] underline underline-offset-4"
                >
                  Details &rarr;
                </Link>
                <Link
                  href={service.consultationCtaHref}
                  className="inline-flex min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-4"
                >
                  {service.consultationCtaLabel}
                </Link>
              </div>
            </article>
          ))}
        </Grid>
      </div>
    </Section>
  );
}
