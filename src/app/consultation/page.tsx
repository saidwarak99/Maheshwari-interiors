import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";
import {
  buildCatalogueConsultationMessage,
  buildQuickWhatsAppUrl,
  resolveConsultationDesigns,
} from "@features/consultation";
import { getPublicEnv } from "@lib/env";

export const metadata = {
  title: "Book a Free Consultation",
  description:
    "Book a free interior design consultation with Maheshwari Interiors in Hyderabad via WhatsApp, phone, or email.",
};

interface ConsultationPageProps {
  searchParams?: Promise<{
    project?: string;
    design?: string;
    designs?: string;
    collection?: string;
  }>;
}

export default async function ConsultationPage({ searchParams }: ConsultationPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const projectSlug = typeof resolvedParams.project === "string" ? resolvedParams.project.trim() : "";
  const singleDesignToken =
    typeof resolvedParams.design === "string" ? resolvedParams.design.trim() : "";
  const multiDesignParam =
    typeof resolvedParams.designs === "string" ? resolvedParams.designs.trim() : "";
  const collectionToken =
    typeof resolvedParams.collection === "string" ? resolvedParams.collection.trim() : "";

  const designTokens = [
    ...(singleDesignToken ? [singleDesignToken] : []),
    ...(multiDesignParam ? multiDesignParam.split(",") : []),
  ];

  const [business, matchedProject, publishedDesigns, collections] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    projectSlug ? contentRepo.portfolio.getPublishedProjectBySlug(projectSlug) : Promise.resolve(null),
    designTokens.length > 0 ? contentRepo.catalogue.listDesigns() : Promise.resolve([]),
    collectionToken ? contentRepo.catalogue.listRoomCategories() : Promise.resolve([]),
  ]);

  const validatedDesigns = resolveConsultationDesigns(designTokens, publishedDesigns);
  const matchedCollection = collectionToken
    ? collections.find(
        (c) =>
          c.slug === collectionToken ||
          c.id === collectionToken ||
          c.aliases.includes(collectionToken)
      ) ?? null
    : null;

  const { siteUrl } = getPublicEnv();
  const consultationMessage = buildCatalogueConsultationMessage({
    designs: validatedDesigns,
    project: matchedProject,
    collectionName: matchedCollection?.name ?? null,
    siteUrl,
  });

  const { whatsapp, secondaryWhatsapp, email, phone } = business.verifiedContacts;
  const primaryWaHref = buildQuickWhatsAppUrl(whatsapp.value, consultationMessage);
  const secondaryWaHref = buildQuickWhatsAppUrl(secondaryWhatsapp.value, consultationMessage);

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <EditorialHeading as="h1" scale="h1" eyebrow="Complimentary Initial Discussion">
          Book a Free Consultation
        </EditorialHeading>

        {matchedProject ? (
          <p className="border-l-2 border-[#A49B8C] pl-4 font-serif text-xl italic text-[var(--surface-fg)]">
            Project reference: {matchedProject.title}
          </p>
        ) : null}

        {validatedDesigns.length > 0 ? (
          <div className="space-y-2.5 border-l-2 border-[#A49B8C] pl-4">
            <p className="miw-eyebrow">
              Referenced Showroom{" "}
              {validatedDesigns.length === 1 ? "Concept" : `Concepts (${validatedDesigns.length})`}
            </p>
            <ul className="space-y-1">
              {validatedDesigns.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/designs/${item.slug}`}
                    className="font-serif text-xl text-[var(--surface-fg)] underline decoration-[#A49B8C] underline-offset-4 hover:decoration-[var(--surface-fg)]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : matchedCollection ? (
          <p className="border-l-2 border-[#A49B8C] pl-4 font-serif text-xl italic text-[var(--surface-fg)]">
            Collection focus: {matchedCollection.name}
          </p>
        ) : null}

        <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
          Start a conversation with Maheshwari Interiors (formerly known as{" "}
          {business.formerBrandName}) about your apartment, home, commercial venue, or workspace in{" "}
          {business.serviceRegion}. Opening WhatsApp or email prepares a draft message in your
          selected app for your review before sending&mdash;no details are transmitted or stored
          automatically.
        </p>

        <div className="space-y-4 border-y border-[var(--surface-border)] py-6">
          <p className="miw-eyebrow">Prepared Message Preview</p>
          <p className="whitespace-pre-line font-serif text-xl leading-snug text-[var(--surface-fg)]">
            {consultationMessage}
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          {primaryWaHref ? (
            <a
              href={primaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)] transition-colors hover:bg-transparent hover:text-[var(--miw-ink)]"
            >
              Chat with us on WhatsApp ({whatsapp.value}) &rarr;
            </a>
          ) : null}

          {secondaryWaHref ? (
            <a
              href={secondaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border border-[var(--surface-border)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--surface-fg)] transition-colors hover:border-[var(--miw-ink)]"
            >
              Alternative WhatsApp contact ({secondaryWhatsapp.value}) &rarr;
            </a>
          ) : null}

          {email.value ? (
            <a
              href={`${email.href ?? `mailto:${email.value}`}?subject=${encodeURIComponent(
                matchedProject
                  ? `Free Consultation Enquiry (${matchedProject.title}) — Maheshwari Interiors`
                  : validatedDesigns.length > 0
                    ? `Showroom Consultation (${validatedDesigns.map((d) => d.title).join(", ")}) — Maheshwari Interiors`
                    : "Free Consultation Enquiry — Maheshwari Interiors"
              )}&body=${encodeURIComponent(consultationMessage)}`}
              className="inline-flex min-h-[44px] items-center border border-[var(--surface-border)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--surface-fg)] transition-colors hover:border-[var(--miw-ink)]"
            >
              Email ({email.value}) &rarr;
            </a>
          ) : null}
        </div>

        <div className="space-y-2 text-sm text-[var(--surface-fg-muted)]">
          {phone.value ? (
            <p>
              Telephone:{" "}
              <a href={phone.href ?? "#"} className="underline underline-offset-4">
                {phone.value}
              </a>
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <ActionLink href="/contact" variant="secondary">
            Full Studio Contact Details
          </ActionLink>
          {validatedDesigns.length > 0 ? (
            <ActionLink href="/saved" variant="secondary">
              Back to Saved Shortlist
            </ActionLink>
          ) : null}
          <ActionLink href="/" variant="secondary">
            Return Home
          </ActionLink>
        </div>
      </div>
    </Section>
  );
}
