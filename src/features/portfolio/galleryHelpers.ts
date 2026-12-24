import type {
  GalleryStudy,
  HomepageAssetConfig,
  MaterialSpec,
  MediaAsset,
  Project,
  ProjectCategory,
  ProjectSpatialChapter,
} from "@content/types";

export type PortfolioFilterValue = "all" | "residential" | "commercial" | "office";

export interface PortfolioCategoryTab {
  value: PortfolioFilterValue;
  label: string;
}

export const PORTFOLIO_FILTER_TABS: PortfolioCategoryTab[] = [
  { value: "all", label: "All projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "office", label: "Office" },
];

export interface ResolvedPortfolioMedia {
  media: MediaAsset;
  caption: string | null;
}

export interface ResolvedSpatialChapter {
  chapter: ProjectSpatialChapter;
  media: ResolvedPortfolioMedia[];
  materials: MaterialSpec[];
}

export interface ResolvedExhibitionProject {
  project: Project;
  coverMedia: ResolvedPortfolioMedia | null;
  mobileCoverMedia: ResolvedPortfolioMedia | null;
  galleryMedia: ResolvedPortfolioMedia[];
  materials: MaterialSpec[];
  spatialChapters: ResolvedSpatialChapter[];
}

export interface ResolvedConceptualStudy {
  study: GalleryStudy;
  asset: HomepageAssetConfig;
}

export interface ProjectSpecificationRow {
  label: string;
  value: string;
}

/**
 * Maps internal ProjectCategory enum to concise customer-facing labels.
 */
export function formatProjectCategoryLabel(category: ProjectCategory): string {
  switch (category) {
    case "residential":
      return "Residential";
    case "commercial":
      return "Commercial";
    case "office":
      return "Office";
    case "kitchens":
      return "Kitchens";
    case "wardrobes":
      return "Wardrobes";
    default:
      return category;
  }
}

/**
 * Filters verified projects strictly by category without conflating conceptual studies.
 */
export function filterProjectsByCategory<T extends { category: ProjectCategory }>(
  projects: T[],
  filter: PortfolioFilterValue
): T[] {
  if (filter === "all") {
    return projects;
  }
  return projects.filter((project) => project.category === filter);
}

/**
 * Computes exact per-filter counts for the accessible portfolio navigation bar.
 */
export function countProjectsByFilter<T extends { category: ProjectCategory }>(
  projects: T[]
): Record<PortfolioFilterValue, number> {
  return {
    all: projects.length,
    residential: projects.filter((p) => p.category === "residential").length,
    commercial: projects.filter((p) => p.category === "commercial").length,
    office: projects.filter((p) => p.category === "office").length,
  };
}

/**
 * Extracts only verified non-null optional metadata rows (never invents fallback text).
 */
export function getVerifiedProjectSpecifications(project: Project): ProjectSpecificationRow[] {
  const rows: ProjectSpecificationRow[] = [];
  const location = project.verifiedMetadata.locationLabel ?? project.locationNote;
  if (location && location.trim().length > 0) {
    rows.push({ label: "Location", value: location.trim() });
  }
  if (typeof project.verifiedMetadata.completionYear === "number") {
    rows.push({ label: "Completed", value: String(project.verifiedMetadata.completionYear) });
  }
  if (typeof project.verifiedMetadata.areaSqFt === "number") {
    rows.push({
      label: "Area",
      value: `${project.verifiedMetadata.areaSqFt.toLocaleString("en-IN")} sq. ft.`,
    });
  }
  if (project.verifiedMetadata.scopeSummary && project.verifiedMetadata.scopeSummary.trim().length > 0) {
    rows.push({ label: "Scope", value: project.verifiedMetadata.scopeSummary.trim() });
  }
  return rows;
}

/**
 * Deterministic cyclic stepper for lightbox navigation across desktop and keyboard controls.
 */
export function stepLightboxIndex(currentIndex: number, delta: 1 | -1, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

/**
 * Builds the consultation link preserving verified project context in the URL query string.
 */
export function buildProjectConsultationHref(slug: string): string {
  const cleanSlug = slug.trim();
  if (!cleanSlug) return "/consultation";
  return `/consultation?project=${encodeURIComponent(cleanSlug)}`;
}

/**
 * Resolves a project's media, captions, chapters, and material references against typed pools.
 */
export function resolveExhibitionProject(
  project: Project,
  mediaPool: MediaAsset[],
  materialPool: MaterialSpec[]
): ResolvedExhibitionProject {
  const mediaById = new Map(mediaPool.map((item) => [item.id, item]));
  const materialById = new Map(materialPool.map((item) => [item.id, item]));

  const resolveMedia = (id: string | null): ResolvedPortfolioMedia | null => {
    if (!id) return null;
    const media = mediaById.get(id);
    if (!media || !media.src) return null;
    return {
      media,
      caption: project.imageCaptions[id] ?? null,
    };
  };

  const coverMedia = resolveMedia(project.heroMediaId);
  const mobileCoverMedia = resolveMedia(project.mobileCoverMediaId) ?? coverMedia;

  const galleryIds = project.galleryMediaIds.length > 0 ? project.galleryMediaIds : project.mediaIds;
  const galleryMedia = galleryIds
    .map((id) => resolveMedia(id))
    .filter((entry): entry is ResolvedPortfolioMedia => Boolean(entry));

  const materials = project.materialIds
    .map((id) => materialById.get(id))
    .filter((mat): mat is MaterialSpec => Boolean(mat));

  const spatialChapters: ResolvedSpatialChapter[] =
    project.spatialChapters.length > 0
      ? project.spatialChapters.map((chapter) => ({
          chapter,
          media: chapter.mediaIds
            .map((id) => resolveMedia(id))
            .filter((entry): entry is ResolvedPortfolioMedia => Boolean(entry)),
          materials: chapter.materialIds
            .map((id) => materialById.get(id))
            .filter((mat): mat is MaterialSpec => Boolean(mat)),
        }))
      : project.rooms.map((room, index) => ({
          chapter: {
            id: room.id,
            chapterNumber: String(index + 1).padStart(2, "0"),
            title: room.title,
            narrative: room.summary,
            roomCategoryId: room.roomCategoryId,
            mediaIds: room.mediaIds,
            materialIds: room.materialIds,
          },
          media: room.mediaIds
            .map((id) => resolveMedia(id))
            .filter((entry): entry is ResolvedPortfolioMedia => Boolean(entry)),
          materials: room.materialIds
            .map((id) => materialById.get(id))
            .filter((mat): mat is MaterialSpec => Boolean(mat)),
        }));

  return {
    project,
    coverMedia,
    mobileCoverMedia,
    galleryMedia,
    materials,
    spatialChapters,
  };
}
