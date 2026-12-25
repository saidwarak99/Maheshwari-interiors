import type { Metadata } from "next";
import Image from "next/image";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Grid, Section } from "@design-system/index";
import { buildQuickWhatsAppUrl } from "@features/consultation";

export const metadata: Metadata = {
  title: "Contact — Let's Imagine Together",
  description:
    "Contact Maheshwari Interiors in Hyderabad. Book a free consultation via WhatsApp, phone, or email, or visit our Hyderguda, Attapur studio.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const business = await contentRepo.business.getBusinessInfo();
  const {
    phone,
    secondaryPhone,
    whatsapp,
    secondaryWhatsapp,
    email,
    officeAddress,
    googleMapsUrl,
  } = business.verifiedContacts;

  const primaryWaHref = buildQuickWhatsAppUrl(whatsapp.value);
  const secondaryWaHref = buildQuickWhatsAppUrl(secondaryWhatsapp.value);

  const activeSocials = [
    business.socialUrls.instagramUrl
      ? { label: "Instagram", href: business.socialUrls.instagramUrl }
      : null,
    business.socialUrls.facebookUrl
      ? { label: "Facebook", href: business.socialUrls.facebookUrl }
      : null,
    business.socialUrls.linkedinUrl
      ? { label: "LinkedIn", href: business.socialUrls.linkedinUrl }
      : null,
    business.socialUrls.youtubeUrl
      ? { label: "YouTube", href: business.socialUrls.youtubeUrl }
      : null,
  ].filter((item): item is { label: string; href: string } => Boolean(item));

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="space-y-12 lg:space-y-16">
        <div className="miw-grid items-end gap-y-8 border-b border-[var(--surface-border)] pb-10">
          <div className="col-span-4 space-y-5 md:col-span-8 lg:col-span-7">
            <EditorialHeading
              as="h1"
              scale="h1"
              eyebrow={`${business.brandName} · ${business.serviceRegion}`}
            >
              Let&apos;s imagine <span className="italic">together.</span>
            </EditorialHeading>
            <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
              Connect directly with Maheshwari Interiors (formerly known as{" "}
              {business.formerBrandName}) by WhatsApp, telephone, or email to begin a complimentary
              consultation for your residential, commercial, or workplace project.
            </p>
          </div>

          <figure className="col-span-4 space-y-2 md:col-span-8 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--surface-border)] bg-[var(--surface-elevated)]">
              <Image
                src="/images/materials/detail-honed-travertine-plaster.webp"
                alt="Honed travertine stone bench against warm mineral limewash plaster walls in daylight"
                width={680}
                height={510}
                priority
                sizes="(max-width: 1023px) 92vw, 38vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-[var(--surface-fg-muted)]">
              Conceptual material study — Maheshwari Interiors, Hyderabad.
            </figcaption>
          </figure>
        </div>

        <Grid className="gap-y-10">
          {/* Direct WhatsApp, Telephone & Email */}
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-6">
            <div className="space-y-4">
              <p className="miw-eyebrow">Direct Consultation Channels</p>

              <div className="flex flex-wrap gap-3">
                {primaryWaHref ? (
                  <a
                    href={primaryWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] max-w-full items-center gap-2 border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-left text-xs font-medium uppercase leading-snug tracking-[0.14em] text-[var(--miw-ivory)] transition-colors hover:bg-transparent hover:text-[var(--miw-ink)]"
                  >
                    <span>WhatsApp ({whatsapp.value})</span>
                    <span aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </a>
                ) : null}

                {secondaryWaHref ? (
                  <a
                    href={secondaryWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] max-w-full items-center gap-2 border border-[var(--surface-border)] px-5 py-2.5 text-left text-xs font-medium uppercase leading-snug tracking-[0.14em] text-[var(--surface-fg)] transition-colors hover:border-[var(--miw-ink)]"
                  >
                    <span>Alt. WhatsApp ({secondaryWhatsapp.value})</span>
                    <span aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </a>
                ) : null}
              </div>
            </div>

            <dl className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
              {phone.value ? (
                <div className="py-4">
                  <dt className="miw-eyebrow">Primary Telephone</dt>
                  <dd className="mt-1">
                    <a
                      href={phone.href ?? `tel:${phone.value.replace(/[^\d+]/g, "")}`}
                      className="inline-flex min-h-[44px] items-center text-base font-medium text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-4 transition-colors duration-200 hover:decoration-[var(--surface-fg)]"
                    >
                      {phone.value}
                    </a>
                  </dd>
                </div>
              ) : null}

              {secondaryPhone.value ? (
                <div className="py-4">
                  <dt className="miw-eyebrow">Secondary Telephone</dt>
                  <dd className="mt-1">
                    <a
                      href={
                        secondaryPhone.href ??
                        `tel:${secondaryPhone.value.replace(/[^\d+]/g, "")}`
                      }
                      className="inline-flex min-h-[44px] items-center text-base font-medium text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-4 transition-colors duration-200 hover:decoration-[var(--surface-fg)]"
                    >
                      {secondaryPhone.value}
                    </a>
                  </dd>
                </div>
              ) : null}

              {email.value ? (
                <div className="py-4">
                  <dt className="miw-eyebrow">Studio Email</dt>
                  <dd className="mt-1">
                    <a
                      href={email.href ?? `mailto:${email.value}`}
                      className="inline-flex min-h-[44px] items-center text-base font-medium text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-4 transition-colors duration-200 hover:decoration-[var(--surface-fg)]"
                    >
                      {email.value}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Office Address & Consultation Pathway */}
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <div className="space-y-4 border border-[var(--surface-border)] bg-[var(--surface-elevated)] p-6 md:p-8">
              <p className="miw-eyebrow">Studio Address</p>
              <p className="font-serif text-2xl text-[var(--surface-fg)]">{business.brandName}</p>
              {officeAddress.value ? (
                <p className="text-sm leading-relaxed text-[var(--surface-fg-muted)]">
                  {officeAddress.value}
                </p>
              ) : null}

              {googleMapsUrl.value ? (
                <div className="pt-2">
                  <a
                    href={googleMapsUrl.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-8 transition-colors hover:decoration-[var(--surface-fg)]"
                  >
                    <span>Get directions</span>
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </a>
                </div>
              ) : null}
            </div>

            {activeSocials.length > 0 ? (
              <div className="space-y-2 border-t border-[var(--surface-border)] pt-4">
                <p className="miw-eyebrow">Social Channels</p>
                <div className="flex flex-wrap gap-4">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm underline underline-offset-4"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-4 pt-2">
              <ActionLink href="/consultation" variant="primary">
                Book a free consultation
              </ActionLink>
              <ActionLink href="/services" variant="secondary">
                Explore services
              </ActionLink>
            </div>
          </div>
        </Grid>
      </div>
    </Section>
  );
}
