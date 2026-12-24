import { contentRepo } from "@content/repositories";

export const portfolioService = contentRepo.portfolio;

export { GalleryLightboxModal } from "./GalleryLightboxModal";
export { ProjectDetailView } from "./ProjectDetailView";
export { ProjectsExhibitionClient } from "./ProjectsExhibitionClient";
export {
  PORTFOLIO_FILTER_TABS,
  buildProjectConsultationHref,
  countProjectsByFilter,
  filterProjectsByCategory,
  formatProjectCategoryLabel,
  getVerifiedProjectSpecifications,
  resolveExhibitionProject,
  stepLightboxIndex,
  type PortfolioFilterValue,
  type ProjectSpecificationRow,
  type ResolvedConceptualStudy,
  type ResolvedExhibitionProject,
  type ResolvedPortfolioMedia,
  type ResolvedSpatialChapter,
} from "./galleryHelpers";
