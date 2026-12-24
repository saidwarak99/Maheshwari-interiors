import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Grid, Section } from "@design-system/index";

export const metadata = {
  title: "Studio",
  description:
    "Maheshwari Interiors (formerly known as OM Creative Works) — our Hyderabad interior design philosophy, practice experience, and why clients choose us.",
};

export default async function StudioPage() {
  const [business, studio, publishedStats] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.studio.getStudioChapter(),
    contentRepo.business.listPublishedBusinessStats(),
  ]);

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="space-y-14">
        <div className="max-w-3xl space-y-6">
          <EditorialHeading
            as="h1"
            scale="h1"
            eyebrow={`${business.brandName} · Formerly ${business.formerBrandName}`}
          >
            Spaces designed around life.
          </EditorialHeading>

          <div className="space-y-4 text-base leading-relaxed text-[var(--surface-fg-muted)]">
            {business.brandIntroduction.map((para, idx) => (
              <p key={idx} className="miw-measure">
                {para}
              </p>
            ))}
          </div>

          <blockquote className="border-l-2 border-[#A49B8C] pl-5 font-serif text-xl italic text-[var(--surface-fg)]">
            {business.missionStatement}
          </blockquote>
        </div>

        {publishedStats.length > 0 ? (
          <div className="space-y-4 border-y border-[var(--surface-border)] py-8">
            <p className="miw-eyebrow">Practice Footprint</p>
            <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {publishedStats.map((stat) => (
                <div key={stat.id}>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-serif text-4xl text-[var(--surface-fg)]">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-[var(--surface-fg-muted)]">{studio.statsDisclosure}</p>
          </div>
        ) : null}

        <div className="space-y-6">
          <EditorialHeading as="h2" scale="h2" eyebrow="Practice Values">
            Why choose Maheshwari Interiors
          </EditorialHeading>
          <Grid>
            {business.differentiators.map((diff) => (
              <article
                key={diff.id}
                className="col-span-4 space-y-2 border-t border-[var(--surface-border)] pt-4 md:col-span-4 lg:col-span-4"
              >
                <h3 className="font-serif text-xl text-[var(--surface-fg)]">{diff.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
                  {diff.summary}
                </p>
              </article>
            ))}
          </Grid>
        </div>

        <div className="flex flex-wrap gap-4">
          <ActionLink href="/consultation" variant="primary">
            Book a free consultation
          </ActionLink>
          <ActionLink href="/process" variant="secondary">
            Explore Our Process
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
