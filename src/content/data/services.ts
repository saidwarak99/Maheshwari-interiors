import type { LivingStudioScene, ServiceItem } from "../types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-residential",
    slug: "residential",
    title: "Residential Interiors",
    summary: "Apartments, villas, independent homes, 2BHK and 3BHK interiors.",
    scopeItems: ["Apartments", "Villas", "Independent homes", "2BHK and 3BHK interiors"],
    deliverablesNote:
      "Full architectural planning, joinery detailing, and execution scope pending client finalization.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-commercial",
    slug: "commercial",
    title: "Commercial Interiors",
    summary: "Hotels, restaurants, retail spaces and convention centres.",
    scopeItems: ["Hotels", "Restaurants", "Retail spaces", "Convention centres"],
    deliverablesNote:
      "Brand-aligned spatial atmospheres and durable commercial specifications pending client confirmation.",
    status: "provisional-pending-client",
  },
  {
    id: "srv-workplace",
    slug: "workplace",
    title: "Workplace Interiors",
    summary: "Offices, conference rooms, workstations and collaborative spaces.",
    scopeItems: ["Offices", "Conference rooms", "Workstations", "Collaborative spaces"],
    deliverablesNote:
      "Acoustic zoning, daylight planning, and ergonomic custom furniture pending client confirmation.",
    status: "provisional-pending-client",
  },
];

export const LIVING_STUDIO_SCENES: LivingStudioScene[] = [
  {
    id: "scene-atelier-threshold",
    slug: "atelier-residence-concept",
    title: "Atelier Residence — Conceptual 3D Environment",
    summary:
      "Phase 2A conceptual visualization placeholder. Guided 3D walkthrough and licensed GLB environment will be introduced in Phase 5.",
    assetIds: [],
    cameraStops: [
      {
        id: "stop-threshold",
        label: "01. Entry Threshold",
        roomCategoryId: "room-living-rooms",
        description: "Architectural arrival framing daylight and stone proportion.",
      },
      {
        id: "stop-kitchen",
        label: "02. Modular Kitchen",
        roomCategoryId: "room-modular-kitchens",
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
    fallbackMediaId: "media-atelier-concept",
    status: "placeholder-dev",
  },
];
