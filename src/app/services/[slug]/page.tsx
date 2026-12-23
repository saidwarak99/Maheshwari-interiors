import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await contentRepo.services.getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await contentRepo.services.getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <EditorialHeading as="h1" scale="h1" eyebrow="Maheshwari Interiors · Practice Scope">
          {service.title}
        </EditorialHeading>

        <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg)]">
          {service.detailedDescription}
        </p>

        <div className="space-y-3 border-y border-[var(--surface-border)] py-6">
          <p className="miw-eyebrow">Project Typologies</p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {service.subcategories.map((cat) => (
              <li key={cat} className="text-sm text-[var(--surface-fg-muted)]">
                — {cat}
              </li>
            ))}
          </ul>
          <p className="pt-2 text-xs text-[var(--surface-fg-muted)]">{service.deliverablesNote}</p>
        </div>

        <div className="flex flex-wrap gap-4">
          <ActionLink href={service.consultationCtaHref} variant="primary">
            {service.consultationCtaLabel}
          </ActionLink>
          <ActionLink href="/services" variant="secondary">
            All Services
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
