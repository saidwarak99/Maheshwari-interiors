import { describe, expect, it, vi } from "vitest";
import { BUSINESS_INFO } from "@content/data/business";
import { MATERIAL_SPECS } from "@content/data/taxonomy";
import { MEDIA_ASSETS } from "@content/data/media";
import { PORTFOLIO_TEST_FIXTURE_PROJECTS } from "@content/data/portfolioTestFixture";
import { PROJECTS_DATA } from "@content/data/projects";
import { contentRepo, isPublicVerifiedProject, isStatApprovedForPublic } from "@content/repositories";
import {
  PORTFOLIO_FILTER_TABS,
  buildProjectConsultationHref,
  countProjectsByFilter,
  filterProjectsByCategory,
  formatProjectCategoryLabel,
  getVerifiedProjectSpecifications,
  resolveExhibitionProject,
  stepLightboxIndex,
} from "@features/portfolio";
import { metadata as projectsPageMetadata } from "../src/app/projects/page";
import { generateMetadata as generateProjectDetailMetadata } from "../src/app/projects/[slug]/page";
import sitemap from "../src/app/sitemap";

describe("Phase 3B — Architectural Portfolio Governance, Helpers & SEO", () => {
  it("keeps verified public portfolio strictly empty until authentic client photography is approved", async () => {
    const [published, featured, byStubSlug, byFixtureSlug] = await Promise.all([
      contentRepo.portfolio.listPublishedProjects(),
      contentRepo.portfolio.listFeaturedProjects(),
      contentRepo.portfolio.getPublishedProjectBySlug("dev-placeholder-residence"),
      contentRepo.portfolio.getPublishedProjectBySlug("fixture-quiet-pavilion"),
    ]);

    expect(published).toEqual([]);
    expect(featured).toEqual([]);
    expect(byStubSlug).toBeNull();
    expect(byFixtureSlug).toBeNull();
    expect(PROJECTS_DATA.every((p) => !isPublicVerifiedProject(p))).toBe(true);
    expect(PORTFOLIO_TEST_FIXTURE_PROJECTS.every((p) => !isPublicVerifiedProject(p))).toBe(true);
  });

  it("enforces all six publication governance gates on isPublicVerifiedProject", () => {
    const base = PORTFOLIO_TEST_FIXTURE_PROJECTS[0]!;
    expect(isPublicVerifiedProject(base)).toBe(false);

    const completeVerified = {
      ...base,
      verified: true,
      published: true,
      publicationStatus: "published" as const,
      contentApprovalStatus: "approved" as const,
      sourceProvenance: {
        origin: "client-portfolio" as const,
        sourceUrl: null,
        verificationState: "verified-client-approved" as const,
        clientConfirmed: true,
      },
    };
    expect(isPublicVerifiedProject(completeVerified)).toBe(true);
    expect(isPublicVerifiedProject({ ...completeVerified, publicationStatus: "draft" })).toBe(false);
    expect(isPublicVerifiedProject({ ...completeVerified, contentApprovalStatus: "rejected" })).toBe(
      false
    );
  });

  it("filters verified projects accurately across All, Residential, Commercial, and Office tabs", () => {
    expect(PORTFOLIO_FILTER_TABS.map((t) => t.label)).toEqual([
      "All projects",
      "Residential",
      "Commercial",
      "Office",
    ]);

    const counts = countProjectsByFilter(PORTFOLIO_TEST_FIXTURE_PROJECTS);
    expect(counts).toEqual({
      all: 3,
      residential: 1,
      commercial: 1,
      office: 1,
    });

    expect(filterProjectsByCategory(PORTFOLIO_TEST_FIXTURE_PROJECTS, "all")).toHaveLength(3);
    expect(
      filterProjectsByCategory(PORTFOLIO_TEST_FIXTURE_PROJECTS, "residential").map((p) => p.slug)
    ).toEqual(["fixture-quiet-pavilion"]);
    expect(
      filterProjectsByCategory(PORTFOLIO_TEST_FIXTURE_PROJECTS, "commercial").map((p) => p.slug)
    ).toEqual(["fixture-gathering-lounge"]);
    expect(
      filterProjectsByCategory(PORTFOLIO_TEST_FIXTURE_PROJECTS, "office").map((p) => p.slug)
    ).toEqual(["fixture-atelier-workspace"]);
  });

  it("formats categories and omits null verified metadata without inventing placeholders", () => {
    expect(formatProjectCategoryLabel("residential")).toBe("Residential");
    expect(formatProjectCategoryLabel("commercial")).toBe("Commercial");
    expect(formatProjectCategoryLabel("office")).toBe("Office");

    const pavilion = PORTFOLIO_TEST_FIXTURE_PROJECTS[0]!;
    const pavilionSpecs = getVerifiedProjectSpecifications(pavilion);
    expect(pavilionSpecs).toEqual([
      { label: "Scope", value: "Spatial Architecture & Custom Joinery (Test Fixture)" },
    ]);

    const officeSparse = PORTFOLIO_TEST_FIXTURE_PROJECTS[1]!;
    expect(getVerifiedProjectSpecifications(officeSparse)).toEqual([]);
  });

  it("resolves project cover media, spatial chapters, materials, captions, and empty chapter guards", () => {
    const pavilion = PORTFOLIO_TEST_FIXTURE_PROJECTS[0]!;
    const resolved = resolveExhibitionProject(pavilion, MEDIA_ASSETS, MATERIAL_SPECS);

    expect(resolved.coverMedia?.media.id).toBe("media-room-living-rooms");
    expect(resolved.coverMedia?.caption).toContain("living pavilion");
    expect(resolved.galleryMedia).toHaveLength(4);
    expect(resolved.materials).toHaveLength(4);
    expect(resolved.spatialChapters).toHaveLength(3);
    expect(resolved.spatialChapters[1]?.chapter.title).toBe("Monolith Kitchen & Dining");

    const projectWithoutMaterialsOrRelated = {
      ...PORTFOLIO_TEST_FIXTURE_PROJECTS[1]!,
      materialIds: [],
      relatedProjectSlugs: [],
    };
    const resolvedSparse = resolveExhibitionProject(
      projectWithoutMaterialsOrRelated,
      MEDIA_ASSETS,
      MATERIAL_SPECS
    );
    expect(resolvedSparse.materials).toEqual([]);
    expect(resolvedSparse.spatialChapters).toHaveLength(1);
  });

  it("steps lightbox indices deterministically with wrap-around and safe empty handling", () => {
    expect(stepLightboxIndex(0, 1, 4)).toBe(1);
    expect(stepLightboxIndex(3, 1, 4)).toBe(0);
    expect(stepLightboxIndex(0, -1, 4)).toBe(3);
    expect(stepLightboxIndex(2, -1, 4)).toBe(1);
    expect(stepLightboxIndex(0, 1, 0)).toBe(0);
  });

  it("builds safe consultation context URLs linking /projects/[slug] to /consultation?project=<slug>", () => {
    expect(buildProjectConsultationHref("villa-hyderabad")).toBe(
      "/consultation?project=villa-hyderabad"
    );
    expect(buildProjectConsultationHref("   ")).toBe("/consultation");
  });

  it("generates SEO metadata, noindex 404 metadata for unknown/draft slugs, and clean sitemap without fixtures", async () => {
    expect(projectsPageMetadata.title).toBe("Portfolio");
    expect(projectsPageMetadata.alternates?.canonical).toBe("/projects");

    const missingMeta = await generateProjectDetailMetadata({
      params: Promise.resolve({ slug: "non-existent-project" }),
    });
    expect(missingMeta.title).toBe("Project Not Found");
    expect(missingMeta.robots).toEqual({ index: false, follow: false });

    const blockedFixtureMeta = await generateProjectDetailMetadata({
      params: Promise.resolve({ slug: "fixture-quiet-pavilion" }),
    });
    expect(blockedFixtureMeta.title).toBe("Project Not Found");

    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/projects"))).toBe(true);
    expect(urls.some((u) => u.includes("dev-placeholder-residence"))).toBe(false);
    expect(urls.some((u) => u.includes("fixture-"))).toBe(false);
  });

  it("enforces Phase 3A publication gates for unconfirmed statistics and unapproved testimonials", async () => {
    expect(BUSINESS_INFO.businessStats.every((s) => !isStatApprovedForPublic(s))).toBe(true);
    const publicStats = await contentRepo.business.listPublishedBusinessStats();
    expect(publicStats).toEqual([]);

    const publicTestimonials = await contentRepo.testimonials.listPublishedTestimonials();
    expect(publicTestimonials).toEqual([]);

    vi.stubEnv("NODE_ENV", "production");
    try {
      const prodPreviewTestimonials =
        await contentRepo.testimonials.listPendingPreviewTestimonials();
      expect(prodPreviewTestimonials).toEqual([]);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
