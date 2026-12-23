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
import { YOUR_SPACE_CHAPTER_CONTENT } from "../data/yourSpace";
import type { HomepageChapterId, ProjectCategory } from "../types";
import type { ContentRepositories, DesignQuery } from "./contracts";

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export const localContentRepositories: ContentRepositories = {
  business: {
    async getBusinessInfo() {
      return BUSINESS_INFO;
    },
    async getNavigation() {
      return NAVIGATION_CONFIG;
    },
  },

  portfolio: {
    async listPublishedProjects(category?: ProjectCategory) {
      return PROJECTS_DATA.filter((project) => {
        if (!project.verified || !project.published) {
          return false;
        }
        return category ? project.category === category : true;
      });
    },
    async getPublishedProjectBySlug(slug: string) {
      const match = PROJECTS_DATA.find(
        (project) => project.slug === slug && project.verified && project.published
      );
      return match ?? null;
    },
  },

  catalogue: {
    async listDesigns(query?: DesignQuery) {
      const needle = query?.search ? normalize(query.search) : "";
      return DESIGNS_DATA.filter((item) => {
        if (!item.published) return false;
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
          const haystack = normalize(`${item.title} ${item.summary}`);
          if (!haystack.includes(needle)) return false;
        }
        return true;
      });
    },
    async getDesignBySlug(slug: string) {
      return DESIGNS_DATA.find((item) => item.slug === slug && item.published) ?? null;
    },
    async listRoomCategories() {
      return ROOM_CATEGORIES;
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
};
