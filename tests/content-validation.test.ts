import { describe, expect, it } from "vitest";
import { DESIGNS_DATA } from "@content/data/designs";
import { GALLERY_CHAPTER_CONTENT } from "@content/data/gallery";
import { HOMEPAGE_ASSET_CONFIG } from "@content/data/homepageAssets";
import { DETAILS_CHAPTER_CONTENT } from "@content/data/materials";
import { MEDIA_ASSETS } from "@content/data/media";
import { PORTFOLIO_TEST_FIXTURE_PROJECTS } from "@content/data/portfolioTestFixture";
import { PROJECTS_DATA } from "@content/data/projects";
import { ROOMS_CHAPTER_CONTENT } from "@content/data/rooms";
import { LIVING_STUDIO_SCENES, SERVICES_DATA } from "@content/data/services";
import { STUDIO_CHAPTER_CONTENT } from "@content/data/studio";
import { DESIGN_STYLES, MATERIAL_SPECS, ROOM_CATEGORIES } from "@content/data/taxonomy";
import { YOUR_SPACE_CHAPTER_CONTENT } from "@content/data/yourSpace";
import { validateContentBundle } from "@content/validation";

describe("Local Content Integrity & Validation", () => {
  it("validates the Phase 2A local content bundle including homepageAssets with zero issues", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
      galleryStudies: GALLERY_CHAPTER_CONTENT.studies,
      roomExplorerItems: ROOMS_CHAPTER_CONTENT.rooms,
      materialStudies: DETAILS_CHAPTER_CONTENT.studies,
      studioContent: STUDIO_CHAPTER_CONTENT,
      yourSpaceContent: YOUR_SPACE_CHAPTER_CONTENT,
    });

    expect(issues).toEqual([]);
  });

  it("rejects publishing an unverified project", () => {
    const invalidProjects = PROJECTS_DATA.map((p) => ({
      ...p,
      verified: false,
      published: true,
    }));

    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: invalidProjects,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
    });

    expect(issues.some((issue) => issue.message.includes("published without verification"))).toBe(true);
  });

  it("ensures no temporary conceptual assets are classified as verified client projects", () => {
    for (const item of HOMEPAGE_ASSET_CONFIG) {
      expect(item.isTemporary).toBe(true);
      expect(item.mediaKind).not.toBe("photography");
    }
  });

  it("rejects gallery studies masquerading as verified completed projects", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
      galleryStudies: GALLERY_CHAPTER_CONTENT.studies.map((s, idx) =>
        idx === 0 ? { ...s, isVerifiedCompletedProject: true as unknown as false } : s
      ),
    });

    expect(issues.some((issue) => issue.scope === "galleryStudies")).toBe(true);
  });

  it("rejects room explorer items with unverified project flag or malformed catalogue route", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
      roomExplorerItems: ROOMS_CHAPTER_CONTENT.rooms.map((r, idx) =>
        idx === 0
          ? {
              ...r,
              isVerifiedCompletedProject: true as unknown as false,
              catalogueHref: "/projects/fake",
            }
          : r
      ),
    });

    expect(issues.filter((issue) => issue.scope === "roomExplorerItems").length).toBeGreaterThanOrEqual(2);
  });

  it("rejects material studies claiming verified client commission status or invalid asset refs", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
      materialStudies: DETAILS_CHAPTER_CONTENT.studies.map((m, idx) =>
        idx === 0
          ? {
              ...m,
              isVerifiedCompletedProject: true as unknown as false,
              mediaId: "missing-media-id",
            }
          : m
      ),
    });

    expect(issues.filter((issue) => issue.scope === "materialStudies").length).toBeGreaterThanOrEqual(2);
  });

  it("rejects studio or closing chapters claiming verified completed project status or invalid asset refs", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
      homepageAssets: HOMEPAGE_ASSET_CONFIG,
      studioContent: {
        ...STUDIO_CHAPTER_CONTENT,
        isVerifiedCompletedProject: true as unknown as false,
        mediaId: "missing-studio-media",
      },
      yourSpaceContent: {
        ...YOUR_SPACE_CHAPTER_CONTENT,
        isVerifiedCompletedProject: true as unknown as false,
        homepageAssetId: "missing-closing-slot",
      },
    });

    expect(issues.some((i) => i.scope === "studioContent")).toBe(true);
    expect(issues.some((i) => i.scope === "yourSpaceContent")).toBe(true);
  });

  it("blocks legacy unverified projects and invalid spatial chapter references in Portfolio validation", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA.map((p) => ({
        ...p,
        verified: true,
        published: true,
        heroMediaId: "missing-hero-media",
        sourceProvenance: {
          origin: "legacy-website-migration",
          sourceUrl: "https://omcreative.in/",
          verificationState: "legacy-unverified",
          clientConfirmed: false,
        },
        spatialChapters: [
          {
            ...p.spatialChapters[0]!,
            roomCategoryId: "missing-room-id",
            mediaIds: ["missing-chapter-media"],
          },
        ],
      })),
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
    });

    const projectIssues = issues.filter((i) => i.scope === "projects").map((i) => i.message);
    expect(projectIssues.some((m) => m.includes("published without verification"))).toBe(true);
    expect(projectIssues.some((m) => m.includes("Unknown heroMediaId"))).toBe(true);
    expect(projectIssues.some((m) => m.includes("Unknown roomCategoryId"))).toBe(true);
  });

  it("validates isolated Phase 3B test fixtures against content integrity while keeping them out of production PROJECTS_DATA", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PORTFOLIO_TEST_FIXTURE_PROJECTS,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
    });

    expect(issues).toEqual([]);
    const fixtureIds = new Set(PORTFOLIO_TEST_FIXTURE_PROJECTS.map((p) => p.id));
    expect(PROJECTS_DATA.some((p) => fixtureIds.has(p.id))).toBe(false);
    expect(PORTFOLIO_TEST_FIXTURE_PROJECTS.every((p) => !p.published && !p.verified)).toBe(true);
  });

  it("rejects publishing unapproved designs and catches missing cover/related design references", () => {
    const first = DESIGNS_DATA[0]!;
    const brokenDesign = {
      ...first,
      collectionId: "room-modular-kitchens",
      contentApprovalStatus: "pending" as const,
      coverMediaId: "missing-cover",
      mobileCoverMediaId: "missing-mobile",
      relatedDesignIds: ["non-existent-design-id"],
    };

    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: [brokenDesign, ...DESIGNS_DATA.slice(1)],
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
    });

    const designIssues = issues.filter((i) => i.scope === "designs").map((i) => i.message);
    expect(designIssues.some((m) => m.includes("Mismatched collectionId"))).toBe(true);
    expect(designIssues.some((m) => m.includes("approved contentApprovalStatus"))).toBe(true);
    expect(designIssues.some((m) => m.includes("Unknown coverMediaId"))).toBe(true);
    expect(designIssues.some((m) => m.includes("Unknown mobileCoverMediaId"))).toBe(true);
    expect(designIssues.some((m) => m.includes("Unknown relatedDesignId"))).toBe(true);
  });
});
