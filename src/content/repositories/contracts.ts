import type {
  AtelierChapterContent,
  BusinessInfo,
  BusinessStatItem,
  ClientTestimonial,
  DesignItem,
  DesignStyle,
  GalleryChapterContent,
  GalleryStudy,
  HomepageAssetConfig,
  HomepageChapterId,
  LivingStudioScene,
  MaterialJournalStudy,
  MaterialSpec,
  MediaAsset,
  NavigationConfig,
  Project,
  ProjectCategory,
  ProjectSpatialChapter,
  RoomCategory,
  RoomExplorerItem,
  RoomsChapterContent,
  ServiceItem,
  StudioChapterContent,
  YourSpaceChapterContent,
} from "../types";

export interface DesignQuery {
  roomCategoryId?: string;
  styleId?: string;
  materialId?: string;
  search?: string;
}

/**
 * Backend-agnostic async repository contracts.
 * Phase 1 uses local structured files; later phases can swap in CMS/DB adapters
 * without touching route or UI components.
 */
export interface BusinessRepository {
  getBusinessInfo(): Promise<BusinessInfo>;
  getNavigation(): Promise<NavigationConfig>;
  listPublishedBusinessStats(): Promise<BusinessStatItem[]>;
}

export interface PortfolioRepository {
  listPublishedProjects(category?: ProjectCategory): Promise<Project[]>;
  listFeaturedProjects(): Promise<Project[]>;
  getPublishedProjectBySlug(slug: string): Promise<Project | null>;
  listRelatedProjects(slug: string, limit?: number): Promise<Project[]>;
  getProjectSpatialChapters(slug: string): Promise<ProjectSpatialChapter[]>;
  getProjectGalleryMedia(slug: string): Promise<MediaAsset[]>;
  getProjectMaterials(slug: string): Promise<MaterialSpec[]>;
}

export interface CatalogueRepository {
  listDesigns(query?: DesignQuery): Promise<DesignItem[]>;
  getDesignBySlug(slug: string): Promise<DesignItem | null>;
  listRoomCategories(): Promise<RoomCategory[]>;
  listDesignStyles(): Promise<DesignStyle[]>;
  listMaterials(): Promise<MaterialSpec[]>;
}

export interface ServiceRepository {
  listServices(): Promise<ServiceItem[]>;
  getServiceBySlug(slug: string): Promise<ServiceItem | null>;
}

export interface StudioSceneRepository {
  listScenes(): Promise<LivingStudioScene[]>;
  getSceneBySlug(slug: string): Promise<LivingStudioScene | null>;
}

export interface MediaRepository {
  getMediaById(id: string): Promise<MediaAsset | null>;
  listMedia(): Promise<MediaAsset[]>;
  listHomepageAssets(chapterId?: HomepageChapterId): Promise<HomepageAssetConfig[]>;
  getSelectedHeroAsset(): Promise<HomepageAssetConfig | null>;
}

export interface GalleryRepository {
  getGalleryChapter(): Promise<GalleryChapterContent>;
  listGalleryStudies(): Promise<GalleryStudy[]>;
}

export interface RoomsExplorerRepository {
  getRoomsChapter(): Promise<RoomsChapterContent>;
  listExplorerRooms(): Promise<RoomExplorerItem[]>;
}

export interface AtelierChapterRepository {
  getAtelierChapter(): Promise<AtelierChapterContent>;
}

export interface DetailsChapterRepository {
  getDetailsChapter(): Promise<import("../types").DetailsChapterContent>;
  listMaterialStudies(): Promise<MaterialJournalStudy[]>;
}

export interface StudioChapterRepository {
  getStudioChapter(): Promise<StudioChapterContent>;
}

export interface YourSpaceChapterRepository {
  getYourSpaceChapter(): Promise<YourSpaceChapterContent>;
}

export interface TestimonialsRepository {
  /**
   * Returns ONLY permission-confirmed client testimonials (currently empty []).
   */
  listPublishedTestimonials(): Promise<ClientTestimonial[]>;
  /**
   * Returns legacy OM Creative testimonials held pending permission for internal preview only.
   */
  listPendingPreviewTestimonials(): Promise<ClientTestimonial[]>;
}

export interface ContentRepositories {
  business: BusinessRepository;
  portfolio: PortfolioRepository;
  catalogue: CatalogueRepository;
  services: ServiceRepository;
  scenes: StudioSceneRepository;
  media: MediaRepository;
  gallery: GalleryRepository;
  rooms: RoomsExplorerRepository;
  atelier: AtelierChapterRepository;
  details: DetailsChapterRepository;
  studio: StudioChapterRepository;
  yourSpace: YourSpaceChapterRepository;
  testimonials: TestimonialsRepository;
}
