import { ATELIER_CHAPTER_CONTENT } from "../data/atelier";
import { BUSINESS_INFO } from "../data/business";
import { DESIGNS_DATA } from "../data/designs";
import { GALLERY_CHAPTER_CONTENT } from "../data/gallery";
import { HOMEPAGE_ASSET_CONFIG } from "../data/homepageAssets";
import { DETAILS_CHAPTER_CONTENT } from "../data/materials";
import { MEDIA_ASSETS } from "../data/media";
import { NAVIGATION_CONFIG } from "../data/navigation";
import { PROJECTS_DATA } from "../data/projects";
import { ROOMS_CHAPTER_CONTENT } from "../data/rooms";
import { LIVING_STUDIO_SCENES, SERVICES_DATA } from "../data/services";
import { STUDIO_CHAPTER_CONTENT } from "../data/studio";
import { DESIGN_STYLES, MATERIAL_SPECS, ROOM_CATEGORIES } from "../data/taxonomy";
import { CLIENT_TESTIMONIALS_ARCHIVE } from "../data/testimonials";
import { YOUR_SPACE_CHAPTER_CONTENT } from "../data/yourSpace";
import type { BusinessInfo, DesignItem, HomepageChapterId, Project, ProjectCategory } from "../types";
import type { ContentRepositories, DesignQuery } from "./contracts";

export function isPublicCatalogueDesign(design: DesignItem): boolean {
  return (
    design.published === true &&
    design.publicationStatus === "published" &&
    design.contentApprovalStatus === "approved"
  );
}

export function isPublicVerifiedProject(project: Project): boolean {
  return (
    project.verified === true &&
    project.published === true &&
    project.publicationStatus === "published" &&
    project.contentApprovalStatus === "approved" &&
    project.sourceProvenance.clientConfirmed === true &&
    project.sourceProvenance.verificationState === "verified-client-approved"
  );
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function isStatApprovedForPublic(stat: BusinessInfo["businessStats"][number]): boolean {
  return stat.clientConfirmed === true && stat.status === "verified";
}

export const localContentRepositories: ContentRepositories = {
  business: {
    async getBusinessInfo() {
      return BUSINESS_INFO;
    },
    async getNavigation() {
      return NAVIGATION_CONFIG;
    },
    async listPublishedBusinessStats() {
      return BUSINESS_INFO.businessStats.filter(isStatApprovedForPublic);
    },
  },

  portfolio: {
    async listPublishedProjects(category?: ProjectCategory) {
      return PROJECTS_DATA.filter((project) => {
        if (!isPublicVerifiedProject(project)) {
          return false;
        }
        return category ? project.category === category : true;
      });
    },
    async listFeaturedProjects() {
      return PROJECTS_DATA.filter(
        (project) => isPublicVerifiedProject(project) && project.featured === true
      );
    },
    async getPublishedProjectBySlug(slug: string) {
      const match = PROJECTS_DATA.find(
        (project) => project.slug === slug && isPublicVerifiedProject(project)
      );
      return match ?? null;
    },
    async listRelatedProjects(slug: string, limit = 2) {
      const target = PROJECTS_DATA.find(
        (project) => project.slug === slug && isPublicVerifiedProject(project)
      );
      if (!target) return [];

      const verifiedPool = PROJECTS_DATA.filter(
        (candidate) => candidate.slug !== slug && isPublicVerifiedProject(candidate)
      );

      const explicitOrder = target.relatedProjectSlugs
        .map((relSlug) => verifiedPool.find((c) => c.slug === relSlug))
        .filter((item): item is Project => Boolean(item));

      if (explicitOrder.length >= limit) {
        return explicitOrder.slice(0, limit);
      }

      const fallback = verifiedPool
        .filter((c) => !explicitOrder.some((e) => e.slug === c.slug))
        .sort((a, b) => Number(b.category === target.category) - Number(a.category === target.category));

      return [...explicitOrder, ...fallback].slice(0, limit);
    },
    async getProjectSpatialChapters(slug: string) {
      const project = PROJECTS_DATA.find(
        (p) => p.slug === slug && isPublicVerifiedProject(p)
      );
      return project ? project.spatialChapters : [];
    },
    async getProjectGalleryMedia(slug: string) {
      const project = PROJECTS_DATA.find(
        (p) => p.slug === slug && isPublicVerifiedProject(p)
      );
      if (!project) return [];
      const ids = project.galleryMediaIds.length > 0 ? project.galleryMediaIds : project.mediaIds;
      return ids
        .map((id) => MEDIA_ASSETS.find((m) => m.id === id))
        .filter((m): m is (typeof MEDIA_ASSETS)[number] => Boolean(m));
    },
    async getProjectMaterials(slug: string) {
      const project = PROJECTS_DATA.find(
        (p) => p.slug === slug && isPublicVerifiedProject(p)
      );
      if (!project) return [];
      return project.materialIds
        .map((id) => MATERIAL_SPECS.find((m) => m.id === id))
        .filter((m): m is (typeof MATERIAL_SPECS)[number] => Boolean(m));
    },
  },

  catalogue: {
    async listDesigns(query?: DesignQuery) {
      const needle = query?.search ? normalize(query.search) : "";
      return DESIGNS_DATA.filter((item) => {
        if (!isPublicCatalogueDesign(item)) return false;
        if (query?.roomCategoryId && item.roomCategoryId !== query.roomCategoryId) {
          return false;
        }
        if (query?.styleId && !item.styleIds.includes(query.styleId)) {
          return false;
        }
        if (query?.materialId && !item.materialIds.includes(query.materialId)) {
          return false;
        }
        if (needle) {
          const haystack = normalize(
            `${item.title} ${item.shortDescription} ${item.summary} ${item.detailedDescription} ${item.materialTags.join(" ")} ${item.colourPaletteTags.join(" ")}`
          );
          if (!haystack.includes(needle)) return false;
        }
        return true;
      }).sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id));
    },
    async getDesignBySlug(slug: string) {
      return (
        DESIGNS_DATA.find((item) => item.slug === slug && isPublicCatalogueDesign(item)) ?? null
      );
    },
    async listRoomCategories() {
      return [...ROOM_CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder);
    },
    async listDesignStyles() {
      return DESIGN_STYLES;
    },
    async listMaterials() {
      return MATERIAL_SPECS;
    },
  },

  services: {
    async listServices() {
      return SERVICES_DATA;
    },
    async getServiceBySlug(slug: string) {
      return SERVICES_DATA.find((item) => item.slug === slug) ?? null;
    },
  },

  scenes: {
    async listScenes() {
      return LIVING_STUDIO_SCENES;
    },
    async getSceneBySlug(slug: string) {
      return LIVING_STUDIO_SCENES.find((scene) => scene.slug === slug) ?? null;
    },
  },

  media: {
    async getMediaById(id: string) {
      return MEDIA_ASSETS.find((asset) => asset.id === id) ?? null;
    },
    async listMedia() {
      return MEDIA_ASSETS;
    },
    async listHomepageAssets(chapterId?: HomepageChapterId) {
      return chapterId
        ? HOMEPAGE_ASSET_CONFIG.filter((item) => item.chapterId === chapterId)
        : HOMEPAGE_ASSET_CONFIG;
    },
    async getSelectedHeroAsset() {
      return (
        HOMEPAGE_ASSET_CONFIG.find(
          (item) => item.chapterId === "entrance" && item.isSelectedHero === true
        ) ?? null
      );
    },
  },

  gallery: {
    async getGalleryChapter() {
      return GALLERY_CHAPTER_CONTENT;
    },
    async listGalleryStudies() {
      return GALLERY_CHAPTER_CONTENT.studies.filter((study) => study.published);
    },
  },

  rooms: {
    async getRoomsChapter() {
      return ROOMS_CHAPTER_CONTENT;
    },
    async listExplorerRooms() {
      return ROOMS_CHAPTER_CONTENT.rooms.filter((room) => room.published);
    },
  },

  atelier: {
    async getAtelierChapter() {
      return ATELIER_CHAPTER_CONTENT;
    },
  },

  details: {
    async getDetailsChapter() {
      return DETAILS_CHAPTER_CONTENT;
    },
    async listMaterialStudies() {
      return DETAILS_CHAPTER_CONTENT.studies.filter((study) => study.published);
    },
  },

  studio: {
    async getStudioChapter() {
      return STUDIO_CHAPTER_CONTENT;
    },
  },

  yourSpace: {
    async getYourSpaceChapter() {
      return YOUR_SPACE_CHAPTER_CONTENT;
    },
  },

  testimonials: {
    async listPublishedTestimonials() {
      return CLIENT_TESTIMONIALS_ARCHIVE.filter((t) => Boolean(t.published) && Boolean(t.clientConfirmed));
    },
    async listPendingPreviewTestimonials() {
      if (process.env.NODE_ENV === "production") {
        return [];
      }
      return CLIENT_TESTIMONIALS_ARCHIVE;
    },
  },
};
