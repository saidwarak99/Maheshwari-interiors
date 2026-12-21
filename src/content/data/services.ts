import type { LivingStudioScene, ServiceItem } from "../types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-residential",
    slug: "residential",
    title: "Residential Interiors",
    summary: "Provisional category: full-home architectural interiors for apartments and villas.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-commercial",
    slug: "commercial",
    title: "Commercial Spaces",
    summary: "Provisional category: hospitality, retail, and experiential client environments.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-office",
    slug: "office",
    title: "Office & Workplaces",
    summary: "Provisional category: calm, functional studios and executive offices.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-kitchens",
    slug: "kitchens",
    title: "Architectural Kitchens",
    summary: "Provisional category: bespoke modular and custom-built kitchen architecture.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-wardrobes",
    slug: "wardrobes",
    title: "Wardrobes & Joinery",
    summary: "Provisional category: integrated storage, dressing rooms, and fine millwork.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-design-execution",
    slug: "design-execution",
    title: "Design & Turnkey Execution",
    summary: "Provisional category: end-to-end design documentation through site execution.",
    deliverablesNote: "Scope and deliverables awaiting client sign-off.",
    status: "provisional-pending-client",
  },
];

export const LIVING_STUDIO_SCENES: LivingStudioScene[] = [
  {
    id: "scene-atelier-threshold",
    slug: "atelier-residence-concept",
    title: "Atelier Residence — Conceptual 3D Environment",
    summary:
      "Phase 1 scene contract placeholder. Guided 3D walkthrough and licensed GLB environment will be introduced in Phase 5.",
    assetIds: [],
    cameraStops: [
      {
        id: "stop-threshold",
        label: "01. Entry Threshold",
        roomCategoryId: "room-living",
        description: "Architectural arrival framing daylight and stone proportion.",
      },
      {
        id: "stop-kitchen",
        label: "02. Monolith Kitchen",
        roomCategoryId: "room-kitchen",
        description: "Joinery alignment and tactile worktop perspective.",
      },
    ],
    hotspots: [
      {
        id: "hotspot-travertine",
        title: "Honed Travertine Plinth",
        detail: "Conceptual material callout (read-only; no material swapping).",
        materialId: "mat-taupe-travertine",
      },
    ],
    fallbackMediaId: "media-placeholder-studio-fallback",
    status: "placeholder-dev",
  },
];
