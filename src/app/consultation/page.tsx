import Link from "next/link";
import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, Section } from "@design-system/index";
import {
  buildCatalogueConsultationMessage,
  resolveConsultationDesigns,
  resolveConsultationSceneContext,
  resolveConsultationService,
} from "@features/consultation";
import { ConsultationWorkbench } from "@features/consultation/ConsultationWorkbench";
import { GUIDED_CAMERA_STOPS } from "@features/living-studio/config/sceneConfig";
import { getPublicEnv } from "@lib/env";

export const metadata = {
  title: "Book a Consultation",
  description:
    "Schedule an interior design consultation with Maheshwari Interiors in Hyderabad via WhatsApp, telephone, or email.",
};

interface ConsultationPageProps {
  searchParams?: Promise<{
    project?: string;
    design?: string;
    designs?: string;
    collection?: string;
    service?: string;
    scene?: string;
    stop?: string;
    hotspot?: string;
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
  const serviceToken =
    typeof resolvedParams.service === "string" ? resolvedParams.service.trim() : "";
  const sceneToken = typeof resolvedParams.scene === "string" ? resolvedParams.scene.trim() : "";
  const stopToken = typeof resolvedParams.stop === "string" ? resolvedParams.stop.trim() : "";
  const hotspotToken =
    typeof resolvedParams.hotspot === "string" ? resolvedParams.hotspot.trim() : "";

  const designTokens = [
    ...(singleDesignToken ? [singleDesignToken] : []),
    ...(multiDesignParam ? multiDesignParam.split(",") : []),
  ];

  const [business, matchedProject, publishedDesigns, collections, allServices, scenes] =
    await Promise.all([
      contentRepo.business.getBusinessInfo(),
      projectSlug
        ? contentRepo.portfolio.getPublishedProjectBySlug(projectSlug)
        : Promise.resolve(null),
      designTokens.length > 0 ? contentRepo.catalogue.listDesigns() : Promise.resolve([]),
      collectionToken ? contentRepo.catalogue.listRoomCategories() : Promise.resolve([]),
      contentRepo.services.listServices(),
      sceneToken ? contentRepo.scenes.listScenes() : Promise.resolve([]),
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
  const matchedService = serviceToken
    ? resolveConsultationService(serviceToken, allServices)
    : null;
  const matchedSceneContext = resolveConsultationSceneContext(
    sceneToken,
    stopToken,
    scenes,
    hotspotToken
  );
  const matchedViewpointMedia = matchedSceneContext?.hotspot?.photoSrc
    ? matchedSceneContext.hotspot.photoSrc
    : matchedSceneContext?.stop
      ? GUIDED_CAMERA_STOPS.find((s) => s.id === matchedSceneContext.stop?.id)?.fallbackImageSrc ??
        "/images/studio/atelier-studio-04-overview-1344w.webp"
      : matchedSceneContext
        ? "/images/studio/atelier-studio-04-overview-1344w.webp"
        : null;

  const { publicSiteOrigin } = getPublicEnv();
  const consultationMessage = buildCatalogueConsultationMessage({
    designs: validatedDesigns,
    project: matchedProject,
    collectionName: matchedCollection?.name ?? null,
    service: matchedService,
    sceneContext: matchedSceneContext,
    publicOrigin: publicSiteOrigin,
  });

  const emailSubjectBase = matchedProject
    ? `Consultation Enquiry (${matchedProject.title}) — ${business.brandName}`
    : validatedDesigns.length > 0
      ? `Showroom Consultation (${validatedDesigns.map((d) => d.title).join(", ")}) — ${business.brandName}`
      : matchedService
        ? `${matchedService.title} Consultation — ${business.brandName}`
        : matchedSceneContext?.stop
          ? `Living Studio Enquiry (${matchedSceneContext.stop.label}${matchedSceneContext.hotspot ? ` — ${matchedSceneContext.hotspot.title}` : ""}) — ${business.brandName}`
          : `Design Consultation Enquiry — ${business.brandName}`;

  const { whatsapp, secondaryWhatsapp, email, phone } = business.verifiedContacts;

  return (
    <Section surface="ivory" spacing="spacious">
      <div className="space-y-10">
        <div className="max-w-3xl space-y-6">
          <EditorialHeading as="h1" scale="h1" eyebrow="Design Consultation · Let's Imagine Together">
            Book a Consultation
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
              <ul className="space-y-1.5">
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
          ) : matchedService ? (
            <div className="space-y-1.5 border-l-2 border-[#A49B8C] pl-4">
              <p className="miw-eyebrow">Service Discipline</p>
              <p className="font-serif text-xl italic text-[var(--surface-fg)]">
                {matchedService.title}
              </p>
              <Link
                href={`/services/${matchedService.slug}`}
                className="inline-block text-xs uppercase tracking-[0.12em] text-[var(--surface-fg-muted)] underline decoration-[#A49B8C] underline-offset-4 hover:text-[var(--surface-fg)]"
              >
                Review {matchedService.title} scope &rarr;
              </Link>
            </div>
          ) : matchedSceneContext ? (
            <div className="flex flex-col gap-4 border-l-2 border-[#A49B8C] pl-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <p className="miw-eyebrow">Referenced Living Studio Viewpoint</p>
                <p className="font-serif text-xl text-[var(--surface-fg)]">
                  {matchedSceneContext.stop
                    ? `${matchedSceneContext.stop.stepNumber ? `${matchedSceneContext.stop.stepNumber} · ` : ""}${matchedSceneContext.stop.label}`
                    : matchedSceneContext.scene.title}
                </p>
                {matchedSceneContext.hotspot ? (
                  <p className="text-xs font-medium tracking-[0.06em] text-[var(--surface-fg-muted)]">
                    Detail focus: {matchedSceneContext.hotspot.title}
                  </p>
                ) : null}
                <Link
                  href="/living-studio"
                  className="inline-block text-xs uppercase tracking-[0.12em] text-[var(--surface-fg-muted)] underline decoration-[#A49B8C] underline-offset-4 hover:text-[var(--surface-fg)]"
                >
                  Return to Living Studio &rarr;
                </Link>
              </div>
              {matchedViewpointMedia ? (
                <div className="w-full max-w-[180px] overflow-hidden border border-[var(--surface-border)] bg-[#201F1C]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={matchedViewpointMedia}
                    alt={
                      matchedSceneContext.hotspot?.photoAlt ??
                      (matchedSceneContext.stop
                        ? `${matchedSceneContext.stop.label} conceptual reference thumbnail`
                        : "Living Studio conceptual reference thumbnail")
                    }
                    width={360}
                    height={202}
                    className="aspect-[16/9] h-full w-full object-cover"
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          <p className="miw-measure text-base leading-relaxed text-[var(--surface-fg-muted)]">
            Share your spatial vision with {business.brandName} in {business.serviceRegion}.
            Optionally add project notes below to personalise your message before opening WhatsApp
            or email—no enquiries are sent or stored automatically.
          </p>
        </div>

        <ConsultationWorkbench
          brandName={business.brandName}
          initialMessage={consultationMessage}
          emailSubjectBase={emailSubjectBase}
          primaryWhatsapp={whatsapp.value}
          secondaryWhatsapp={secondaryWhatsapp.value}
          emailAddress={email.value}
          services={allServices}
          preselectedServiceSlug={matchedService?.slug ?? null}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--surface-border)] pt-6">
          <div className="text-sm text-[var(--surface-fg-muted)]">
            {phone.value ? (
              <p>
                Prefer to call directly?{" "}
                <a href={phone.href ?? "#"} className="font-medium text-[var(--surface-fg)] underline underline-offset-4">
                  {phone.value}
                </a>
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionLink href="/contact" variant="secondary">
              Studio Contact Details
            </ActionLink>
            {validatedDesigns.length > 0 ? (
              <ActionLink href="/saved" variant="secondary">
                Back to Saved Shortlist
              </ActionLink>
            ) : null}
            <ActionLink href="/services" variant="secondary">
              Explore Services
            </ActionLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
