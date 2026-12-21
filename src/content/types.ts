/**
 * Typed content contracts for Maheshwari Interior Works.
 * Database-free in Phase 1; repository interfaces mirror async DB boundaries.
 */

export type VerificationStatus =
  | "verified"
  | "provisional-pending-client"
  | "placeholder-dev";

export type MediaProvenance =
  | "client-approved-brand"
  | "client-project-photo"
  | "licensed-editorial"
  | "conceptual-placeholder";

export interface MediaAsset {
  id: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
  focalPoint: string;
  licenseId: string;
  provenance: MediaProvenance;
  status: VerificationStatus;
  intendedUse: string;
}

export interface ContactEndpoint {
  value: string | null;
  status: VerificationStatus;
  note: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  href: string;
  status: VerificationStatus;
}

export interface ProcessStage {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  status: VerificationStatus;
}

export interface BusinessInfo {
  brandName: string;
  legalName: string | null;
  locationScope: string;
  philosophy: string;
  provisionalTaglines: {
    hero: string;
    philosophy: string;
    closing: string;
    status: VerificationStatus;
  };
  verifiedContacts: {
    whatsapp: ContactEndpoint;
    phone: ContactEndpoint;
    email: ContactEndpoint;
    studioAddress: ContactEndpoint;
  };
  socials: SocialLink[];
  processStages: ProcessStage[];
}

export interface RoomCategory {
  id: string;
  slug: string;
  name: string;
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

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  rooms: ProjectRoom[];
  mediaIds: string[];
  locationNote: string | null;
  verified: boolean;
  published: boolean;
  status: VerificationStatus;
}

export interface DesignItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  roomCategoryId: string;
  styleIds: string[];
  materialIds: string[];
  palette: string[];
  mediaIds: string[];
  provenance: "conceptual-placeholder" | "licensed-editorial" | "studio-concept";
  verified: boolean;
  published: boolean;
  status: VerificationStatus;
}

export interface CameraStop {
  id: string;
  label: string;
  roomCategoryId: string;
  description: string;
}

export interface SceneHotspot {
  id: string;
  title: string;
  detail: string;
  materialId?: string;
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
  deliverablesNote: string;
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
