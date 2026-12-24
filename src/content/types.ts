/**
 * Typed content contracts for Maheshwari Interior Works.
 * Database-free in Phase 1–2A; repository interfaces mirror async DB boundaries.
 */

export type VerificationStatus =
  | "verified"
  | "provisional-pending-client"
  | "placeholder-dev";

export type MediaProvenance =
  | "client-approved-brand"
  | "client-project-photo"
  | "licensed-editorial"
  | "ai-conceptual-placeholder"
  | "conceptual-placeholder";

export type MediaKind = "photography" | "render" | "conceptual-reference";

export type ReplacementStatus =
  | "approved-permanent"
  | "temporary-awaiting-client-photography"
  | "temporary-awaiting-3d-asset";

export interface MediaAsset {
  id: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
  focalPoint: string;
  licenseId: string;
  provenance: MediaProvenance;
  mediaKind?: MediaKind;
  status: VerificationStatus;
  replacementStatus?: ReplacementStatus;
  intendedUse: string;
}

export interface ContactEndpoint {
  value: string | null;
  href?: string | null;
  status: VerificationStatus;
  note: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  href: string;
  status: VerificationStatus;
}

export interface SocialUrlsConfig {
  instagramUrl: string | null;
  facebookUrl: string | null;
  linkedinUrl: string | null;
  youtubeUrl: string | null;
}

export interface DifferentiatorItem {
  id: string;
  title: string;
  summary: string;
  status: VerificationStatus;
}

export interface ProcessStage {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  status: VerificationStatus;
}

export interface BusinessStatItem {
  id: string;
  value: string;
  label: string;
  provenance: "legacy-website-supplied";
  clientConfirmed: boolean;
  status: VerificationStatus;
}

export interface ClientTestimonial {
  id: string;
  name: string;
  legacyDesignation: string;
  originalQuote: string;
  sourceBrand: "OM Creative Works";
  provenance: "legacy-website-supplied";
  publicationStatus: "pending-permission";
  clientConfirmed: false;
  published: false;
  status: VerificationStatus;
}

export interface UnpublishedLegacyStat {
  id: string;
  label: string;
  value: string | null;
  verified: false;
  published: false;
  note: string;
}

export interface UnpublishedLegacyTestimonial {
  id: string;
  quote: string | null;
  author: string | null;
  legacyBrandMentioned: boolean;
  verified: false;
  published: false;
  note: string;
}

export interface PhilosophyChapterContent {
  chapterLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingStatement: string;
  bodyParagraphs: string[];
  editorialPhrase: [string, string];
  ctaLabel: string;
  ctaHref: string;
  imageCaption: string;
}

export interface BusinessInfo {
  brandName: string;
  formerBrandName: string;
  legalName: string | null;
  industry: string;
  serviceRegion: string;
  locationScope: string;
  founderName: string | null;
  philosophy: string;
  primaryTagline: string;
  heroHeadline: string;
  supportingHeadline: string;
  brandIntroduction: string[];
  missionStatement: string;
  philosophyChapter: PhilosophyChapterContent;
  provisionalTaglines: {
    hero: string;
    philosophy: string;
    closing: string;
    status: VerificationStatus;
  };
  verifiedContacts: {
    phone: ContactEndpoint;
    secondaryPhone: ContactEndpoint;
    whatsapp: ContactEndpoint;
    secondaryWhatsapp: ContactEndpoint;
    email: ContactEndpoint;
    officeAddress: ContactEndpoint;
    googleMapsUrl: ContactEndpoint;
  };
  socialUrls: SocialUrlsConfig;
  socials: SocialLink[];
  businessStats: BusinessStatItem[];
  differentiators: DifferentiatorItem[];
  processStages: ProcessStage[];
  unpublishedDraftMeta: {
    legacyStats: UnpublishedLegacyStat[];
    legacyTestimonials: UnpublishedLegacyTestimonial[];
    pendingCommercialTermsNote: string;
  };
}

export type ShowroomCollectionGroup =
  | "living-lifestyle"
  | "furniture-elements"
  | "details-finishes";

export type CatalogueTaxonomyType =
  | "room-type"
  | "architectural-element"
  | "lighting"
  | "furniture-storage";

export type CollectionAssetCoverage =
  | "conceptual-ready"
  | "partial-conceptual"
  | "missing";

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
  legacyName?: string;
  displayOrder: number;
  aliases: string[];
  collectionGroup: ShowroomCollectionGroup;
  collectionTitle: string;
  taxonomyType: CatalogueTaxonomyType;
  coverMediaId: string | null;
  assetCoverage: CollectionAssetCoverage;
  summary: string;
  status: VerificationStatus;
}

export interface DesignStyle {
  id: string;
  slug: string;
  name: string;
  summary: string;
  status: VerificationStatus;
}

export interface MaterialSpec {
  id: string;
  slug: string;
  name: string;
  finish: string;
  notes: string;
  paletteHex: string;
  status: VerificationStatus;
}

export interface ProjectRoom {
  id: string;
  projectId: string;
  slug: string;
  title: string;
  roomCategoryId: string;
  summary: string;
  materialIds: string[];
  mediaIds: string[];
  verified: boolean;
}

export type ProjectCategory =
  | "residential"
  | "commercial"
  | "office"
  | "kitchens"
  | "wardrobes";

export interface ProjectSpatialChapter {
  id: string;
  chapterNumber: string;
  title: string;
  narrative: string;
  roomCategoryId: string;
  mediaIds: string[];
  materialIds: string[];
}

export interface ProjectVerifiedMetadata {
  completionYear: number | null;
  areaSqFt: number | null;
  scopeSummary: string | null;
  locationLabel: string | null;
  clientApprovalRef: string | null;
  clientApprovedAt: string | null;
}

export interface PortfolioSourceProvenance {
  origin: "client-portfolio" | "legacy-website-migration" | "internal-dev-stub";
  sourceUrl: string | null;
  verificationState:
    | "verified-client-approved"
    | "legacy-unverified"
    | "dev-placeholder-excluded";
  clientConfirmed: boolean;
}

export type ProjectPublicationStatus = "draft" | "published" | "archived";

export type ProjectContentApprovalStatus = "pending" | "approved" | "rejected";

export interface ProjectSeoMetadata {
  title: string | null;
  description: string | null;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  shortDescription: string;
  category: ProjectCategory;
  featured: boolean;
  editorialNarrative: string[];
  rooms: ProjectRoom[];
  spatialChapters: ProjectSpatialChapter[];
  heroMediaId: string | null;
  mobileCoverMediaId: string | null;
  galleryMediaIds: string[];
  mediaIds: string[];
  materialIds: string[];
  imageCaptions: Record<string, string>;
  relatedProjectSlugs: string[];
  locationNote: string | null;
  verifiedMetadata: ProjectVerifiedMetadata;
  sourceProvenance: PortfolioSourceProvenance;
  seo: ProjectSeoMetadata;
  publicationStatus: ProjectPublicationStatus;
  contentApprovalStatus: ProjectContentApprovalStatus;
  verified: boolean;
  published: boolean;
  status: VerificationStatus;
}

export type DesignReferenceClassification =
  | "conceptual-study"
  | "authentic-reference";

export interface DesignSeoMetadata {
  title: string | null;
  description: string | null;
}

export interface DesignItem {
  id: string;
  slug: string;
  title: string;
  collectionId: string;
  roomCategoryId: string;
  shortDescription: string;
  summary: string;
  detailedDescription: string;
  styleIds: string[];
  styleTags: string[];
  materialIds: string[];
  materialTags: string[];
  colourPaletteTags: string[];
  palette: string[];
  coverMediaId: string | null;
  mobileCoverMediaId: string | null;
  galleryMediaIds: string[];
  mediaIds: string[];
  imageCaptions: Record<string, string>;
  relatedDesignIds: string[];
  featured: boolean;
  sortOrder: number;
  publicationStatus: ProjectPublicationStatus;
  contentApprovalStatus: ProjectContentApprovalStatus;
  provenance:
    | "conceptual-placeholder"
    | "licensed-editorial"
    | "studio-concept"
    | "client-reference";
  referenceClassification: DesignReferenceClassification;
  seo: DesignSeoMetadata;
  verified: boolean;
  published: boolean;
  status: VerificationStatus;
}

export interface CameraStop {
  id: string;
  stepNumber?: string;
  label: string;
  zoneLabel?: string;
  roomCategoryId: string;
  description: string;
  position?: [number, number, number];
  target?: [number, number, number];
  fovDesktop?: number;
  fovMobile?: number;
  fallbackImageSrc?: string;
  hotspotIds?: string[];
}

export interface SceneHotspot {
  id: string;
  title: string;
  category?: string;
  detail: string;
  materialId?: string;
  anchor?: [number, number, number];
  stopId?: string;
  photoSrc?: string;
  photoAlt?: string;
  relatedDesignSlug?: string;
}

export interface LivingStudioScene {
  id: string;
  slug: string;
  title: string;
  summary: string;
  assetIds: string[];
  cameraStops: CameraStop[];
  hotspots: SceneHotspot[];
  fallbackMediaId: string;
  status: VerificationStatus;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  shortDescription: string;
  detailedDescription: string;
  scopeItems: string[];
  subcategories: string[];
  mediaId: string;
  relatedServiceSlugs: string[];
  consultationCtaLabel: string;
  consultationCtaHref: string;
  deliverablesNote: string;
  seo: {
    title: string;
    description: string;
  };
  provenance: "legacy-website-supplied" | "client-approved";
  published: boolean;
  status: VerificationStatus;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  number: string;
}

export interface NavigationConfig {
  primary: NavItem[];
  cta: {
    label: string;
    href: string;
  };
  secondary: NavItem[];
  footerGroups: Array<{
    title: string;
    links: Array<{ label: string; href: string }>;
  }>;
}

export type HomepageChapterId =
  | "entrance"
  | "philosophy"
  | "gallery"
  | "rooms"
  | "atelier"
  | "details"
  | "studio"
  | "your-space";

export interface HomepageAssetConfig {
  id: string;
  chapterId: HomepageChapterId;
  slotKey: string;
  roleTitle: string;
  mediaId: string;
  src: string;
  mobileSrc?: string;
  alt: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  desktopFocalPoint: string;
  mobileFocalPoint: string;
  mediaKind: MediaKind;
  provenance: MediaProvenance;
  publicationStatus: "published-temporary" | "draft";
  isTemporary: boolean;
  replacementStatus: ReplacementStatus;
  roomCategoryId?: string;
  isSelectedHero?: boolean;
}

export interface GalleryStudy {
  id: string;
  slug: string;
  studyNumber: string;
  title: string;
  category: string;
  direction: string;
  disclosure: string;
  homepageAssetId: string;
  mediaId: string;
  classification: "conceptual-study";
  isVerifiedCompletedProject: false;
  published: boolean;
  status: VerificationStatus;
}

export interface GalleryChapterContent {
  chapterLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  collectionDisclosure: string;
  exitHeadline: string;
  exitCtaLabel: string;
  exitCtaHref: string;
  exitDisclosure: string;
  studies: GalleryStudy[];
}

export interface RoomExplorerItem {
  id: string;
  slug: string;
  displayNumber: string;
  name: string;
  headline: string;
  description: string;
  visualDirection: string;
  disclosure: string;
  homepageAssetId: string;
  mediaId: string;
  catalogueHref: string;
  classification: "conceptual-room-direction";
  isVerifiedCompletedProject: false;
  published: boolean;
  status: VerificationStatus;
}

export interface RoomsChapterContent {
  chapterLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  ctaLabel: string;
  disclosure: string;
  defaultRoomSlug: string;
  rooms: RoomExplorerItem[];
}

export interface AtelierChapterContent {
  chapterLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingStatement: string;
  bodyCopy: string;
  previewStatusNote: string;
  ctaLabel: string;
  ctaHref: string;
  imageCaption: string;
  homepageAssetId: string;
}

export interface MaterialJournalStudy {
  id: string;
  slug: string;
  studyNumber: string;
  title: string;
  statement: string;
  description: string;
  aspectRatio: "4/3" | "3/4";
  disclosure: string;
  mediaId: string;
  homepageAssetId: string;
  classification: "conceptual-material-study";
  isVerifiedCompletedProject: false;
  published: boolean;
  status: VerificationStatus;
}

export interface DetailsChapterContent {
  chapterLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingStatement: string;
  bodyParagraphs: string[];
  closingPhrase: [string, string];
  ctaLabel: string;
  ctaHref: string;
  collectionDisclosure: string;
  studies: MaterialJournalStudy[];
}

export interface StudioProcessStage {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  status: VerificationStatus;
}

export interface StudioChapterContent {
  chapterLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  formerBrandNote: string;
  imageCaption: string;
  homepageAssetId: string;
  mediaId: string;
  statsTitle: string;
  statsDisclosure: string;
  stats: BusinessStatItem[];
  processTitle: string;
  processDisclosure: string;
  processStages: StudioProcessStage[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  classification: "conceptual-studio-study";
  isVerifiedCompletedProject: false;
  status: VerificationStatus;
}

export interface YourSpaceChapterContent {
  chapterLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageCaption: string;
  homepageAssetId: string;
  mediaId: string;
  classification: "conceptual-closing-study";
  isVerifiedCompletedProject: false;
  status: VerificationStatus;
}
