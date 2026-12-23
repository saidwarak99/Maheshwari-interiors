import { describe, expect, it } from "vitest";
import { getVisibleContacts } from "@content/data/business";
import { PROJECTS_DATA } from "@content/data/projects";
import { contentRepo, isPublicVerifiedProject } from "@content/repositories";

describe("Content Repositories (Phase 2A Business & Asset Integration)", () => {
  it("excludes unverified projects from public portfolio queries", async () => {
    const publicProjects = await contentRepo.portfolio.listPublishedProjects();
    expect(publicProjects).toEqual([]);

    const stubBySlug = await contentRepo.portfolio.getPublishedProjectBySlug(
      "dev-placeholder-residence"
    );
    expect(stubBySlug).toBeNull();
  });

  it("keeps unverified contacts null, removes legacy email/address, and hides unavailable links", async () => {
    const info = await contentRepo.business.getBusinessInfo();
    expect(info.brandName).toBe("Maheshwari Interior Works");
    expect(info.serviceRegion).toBe("Hyderabad");
    expect(info.industry).toBe("Interior Design & Execution");
    expect(info.founderName).toBeNull();
    expect(info.verifiedContacts.phone.value).toBe("+91 9640155125");
    expect(info.verifiedContacts.whatsapp.value).toBeNull();
    expect(info.verifiedContacts.email.value).toBeNull();
    expect(info.verifiedContacts.officeAddress.value).toBeNull();
    expect(info.verifiedContacts.googleMapsUrl.value).toBeNull();
    expect(info.socialUrls.instagramUrl).toBeNull();
    expect(info.socialUrls.facebookUrl).toBeNull();
    expect(info.socialUrls.linkedinUrl).toBeNull();
    expect(info.socialUrls.youtubeUrl).toBeNull();
    expect(info.socials).toEqual([]);

    const visible = getVisibleContacts(info);
    expect(visible.map((v) => v.key)).toEqual(["phone"]);
  });

  it("exposes refined primary services, 8 showroom categories, 6 differentiators, and 4 process stages", async () => {
    const [info, services, rooms, homepageAssets] = await Promise.all([
      contentRepo.business.getBusinessInfo(),
      contentRepo.services.listServices(),
      contentRepo.catalogue.listRoomCategories(),
      contentRepo.media.listHomepageAssets(),
    ]);

    expect(services.map((s) => s.title)).toEqual([
      "Residential Interiors",
      "Commercial Interiors",
      "Workplace Interiors",
    ]);
    expect(rooms).toHaveLength(8);
    expect(info.differentiators.map((d) => d.title)).toEqual([
      "Experience",
      "Personalization",
      "Value",
      "Execution",
      "Transparency",
      "Aftercare",
    ]);
    expect(info.processStages.map((p) => p.title)).toEqual([
      "Discover",
      "Design",
      "Craft",
      "Deliver",
    ]);
    expect(homepageAssets.length).toBeGreaterThanOrEqual(19);

    const selectedHero = await contentRepo.media.getSelectedHeroAsset();
    expect(selectedHero?.id).toBe("hp-entrance-hero-a");
    expect(selectedHero?.isSelectedHero).toBe(true);
    expect(selectedHero?.isTemporary).toBe(true);

    const nav = await contentRepo.business.getNavigation();
    const footerHrefs = nav.footerGroups.flatMap((g) => g.links.map((l) => l.href));
    expect(footerHrefs).not.toContain("/design-system");

    expect(info.philosophyChapter.chapterLabel).toBe("02 / THE PHILOSOPHY");
    expect(info.philosophyChapter.ctaHref).toBe("/studio");
    expect(info.philosophyChapter.bodyParagraphs).toHaveLength(2);

    const atelier = await contentRepo.atelier.getAtelierChapter();
    expect(atelier.chapterLabel).toBe("05 / THE ATELIER");
    expect(atelier.headingLine1).toBe("Step");
    expect(atelier.headingLine2).toBe("inside.");
    expect(atelier.ctaHref).toBe("/living-studio");
    expect(atelier.homepageAssetId).toBe("hp-atelier-teaser");
  });

  it("supports deterministic catalogue filtering and search", async () => {
    const allDesigns = await contentRepo.catalogue.listDesigns();
    expect(allDesigns.length).toBeGreaterThanOrEqual(2);
    expect(allDesigns.every((d) => d.provenance === "conceptual-placeholder")).toBe(true);

    const kitchens = await contentRepo.catalogue.listDesigns({
      roomCategoryId: "room-modular-kitchens",
    });
    expect(kitchens).toHaveLength(1);
    expect(kitchens[0]?.slug).toBe("charcoal-oak-kitchen-concept");

    const searched = await contentRepo.catalogue.listDesigns({ search: "travertine" });
    expect(searched).toHaveLength(1);
    expect(searched[0]?.slug).toBe("ivory-travertine-living-concept");
  });

  it("enforces Phase 3A strict provenance filtering across all extended PortfolioRepository methods", async () => {
    const [
      featured,
      related,
      chapters,
      galleryMedia,
      materials,
    ] = await Promise.all([
      contentRepo.portfolio.listFeaturedProjects(),
      contentRepo.portfolio.listRelatedProjects("dev-placeholder-residence", 2),
      contentRepo.portfolio.getProjectSpatialChapters("dev-placeholder-residence"),
      contentRepo.portfolio.getProjectGalleryMedia("dev-placeholder-residence"),
      contentRepo.portfolio.getProjectMaterials("dev-placeholder-residence"),
    ]);

    expect(featured).toEqual([]);
    expect(related).toEqual([]);
    expect(chapters).toEqual([]);
    expect(galleryMedia).toEqual([]);
    expect(materials).toEqual([]);

    const legacyUnconfirmed = {
      ...PROJECTS_DATA[0]!,
      verified: true,
      published: true,
      sourceProvenance: {
        origin: "legacy-website-migration" as const,
        sourceUrl: "https://omcreative.in/",
        verificationState: "legacy-unverified" as const,
        clientConfirmed: false,
      },
    };
    expect(isPublicVerifiedProject(legacyUnconfirmed)).toBe(false);

    const verifiedClientApproved = {
      ...legacyUnconfirmed,
      sourceProvenance: {
        origin: "client-portfolio" as const,
        sourceUrl: null,
        verificationState: "verified-client-approved" as const,
        clientConfirmed: true,
      },
    };
    expect(isPublicVerifiedProject(verifiedClientApproved)).toBe(true);
  });
});
