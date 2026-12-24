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

  it("exposes verified Maheshwari Interiors contacts, hides null social links, and guards testimonials", async () => {
    const [info, publishedTestimonials, previewTestimonials] = await Promise.all([
      contentRepo.business.getBusinessInfo(),
      contentRepo.testimonials.listPublishedTestimonials(),
      contentRepo.testimonials.listPendingPreviewTestimonials(),
    ]);

    expect(info.brandName).toBe("Maheshwari Interiors");
    expect(info.formerBrandName).toBe("OM Creative Works");
    expect(info.serviceRegion).toBe("Hyderabad");
    expect(info.industry).toBe("Interior Design & Execution");
    expect(info.founderName).toBeNull();
    expect(info.verifiedContacts.phone.value).toBe("+91 7036014390");
    expect(info.verifiedContacts.secondaryPhone.value).toBe("+91 9640155125");
    expect(info.verifiedContacts.whatsapp.value).toBe("+91 7036014390");
    expect(info.verifiedContacts.secondaryWhatsapp.value).toBe("+91 9640155125");
    expect(info.verifiedContacts.email.value).toBe("21sminteriors@gmail.com");
    expect(info.verifiedContacts.officeAddress.value).toContain("LIG-153");
    expect(info.verifiedContacts.googleMapsUrl.value).toContain("google.com/maps/search");
    expect(info.socialUrls.instagramUrl).toBeNull();
    expect(info.socialUrls.facebookUrl).toBeNull();
    expect(info.socialUrls.linkedinUrl).toBeNull();
    expect(info.socialUrls.youtubeUrl).toBeNull();
    expect(info.socials).toEqual([]);

    const visible = getVisibleContacts(info);
    expect(visible.map((v) => v.key)).toEqual([
      "phone",
      "secondaryPhone",
      "whatsapp",
      "secondaryWhatsapp",
      "email",
      "officeAddress",
    ]);

    // Unapproved testimonials and unconfirmed stats must never leak to public queries
    expect(publishedTestimonials).toEqual([]);
    expect(previewTestimonials).toHaveLength(3);
    expect(previewTestimonials.every((t) => t.originalQuote.toLowerCase().includes("om"))).toBe(true);

    const publishedStats = await contentRepo.business.listPublishedBusinessStats();
    expect(publishedStats).toEqual([]);
  });

  it("exposes refined primary services, 8 showroom categories, 6 differentiators, and 4 process stages", async () => {
    const [info, services, rooms, homepageAssets] = await Promise.all([
      contentRepo.business.getBusinessInfo(),
      contentRepo.services.listServices(),
      contentRepo.catalogue.listRoomCategories(),
      contentRepo.media.listHomepageAssets(),
    ]);

    expect(services.map((s) => s.title)).toEqual([
      "Residential Interior Design",
      "Commercial Interior Design",
      "Office Interior Design",
    ]);
    expect(rooms.map((r) => r.name)).toEqual([
      "Living spaces",
      "Main doors",
      "Profile lighting",
      "Glass profiles",
      "Modular kitchens",
      "Home theatres",
      "TV cabinets",
      "Wardrobe designs",
    ]);
    expect(info.businessStats.map((s) => s.value)).toEqual(["13+", "80+", "200+", "10+"]);
    expect(info.differentiators.map((d) => d.title)).toEqual([
      "Experienced practice",
      "Personalised design",
      "Budget-conscious planning",
      "Coordinated execution",
      "Material transparency",
      "Continued support",
    ]);
    expect(info.processStages.map((p) => p.title)).toEqual([
      "Connect",
      "Design & Quote",
      "Execute",
      "Handover",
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
    expect(atelier.headingLine1).toBe("Don’t just imagine it.");
    expect(atelier.headingLine2).toBe("Step inside.");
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
    expect(searched.length).toBeGreaterThanOrEqual(1);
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
      publicationStatus: "published" as const,
      contentApprovalStatus: "approved" as const,
      sourceProvenance: {
        origin: "client-portfolio" as const,
        sourceUrl: null,
        verificationState: "verified-client-approved" as const,
        clientConfirmed: true,
      },
    };
    expect(isPublicVerifiedProject(verifiedClientApproved)).toBe(true);

    const unapprovedContentProject = {
      ...verifiedClientApproved,
      contentApprovalStatus: "pending" as const,
    };
    expect(isPublicVerifiedProject(unapprovedContentProject)).toBe(false);
  });
});
