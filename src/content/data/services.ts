import {
  ARCHITECTURAL_HOTSPOTS,
  GUIDED_CAMERA_STOPS,
} from "@features/living-studio/config/sceneConfig";
import type { LivingStudioScene, ServiceItem } from "../types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-residential",
    slug: "residential",
    title: "Residential Interior Design",
    summary:
      "Thoughtfully designed homes that reflect individual lifestyles, preferences and everyday routines.",
    shortDescription:
      "Apartments, 2BHK and 3BHK homes, villas, and independent houses crafted around daily living.",
    detailedDescription:
      "Thoughtfully designed homes that reflect individual lifestyles, preferences and everyday routines. Our residential approach brings together spatial planning, functionality and personal expression to create comfortable and distinctive living environments.",
    scopeItems: ["Apartments", "2BHK and 3BHK homes", "Villas", "Independent houses"],
    subcategories: ["Apartments", "2BHK and 3BHK homes", "Villas", "Independent houses"],
    mediaId: "media-room-living-rooms",
    relatedServiceSlugs: ["commercial", "office"],
    consultationCtaLabel: "Book a free consultation",
    consultationCtaHref: "/consultation?service=residential",
    deliverablesNote:
      "Spatial planning, custom joinery detailing, and coordinated site execution scheduled after free consultation.",
    seo: {
      title: "Residential Interior Design",
      description:
        "Thoughtfully designed apartments, 2BHK & 3BHK homes, villas and independent houses in Hyderabad by Maheshwari Interiors.",
    },
    provenance: "legacy-website-supplied",
    published: true,
    status: "provisional-pending-client",
  },
  {
    id: "srv-commercial",
    slug: "commercial",
    title: "Commercial Interior Design",
    summary:
      "Commercial environments designed around functionality, brand identity and the experiences of customers and employees.",
    shortDescription:
      "Hotels, restaurants, retail stores and convention centres shaped for brand presence and welcoming atmosphere.",
    detailedDescription:
      "Commercial environments designed around functionality, brand identity and the experiences of customers and employees. Considered layouts, materials, colours and furnishings help create spaces suited to the needs of each business.",
    scopeItems: ["Hotels", "Restaurants", "Retail stores", "Convention centres"],
    subcategories: ["Hotels", "Restaurants", "Retail stores", "Convention centres"],
    mediaId: "media-gallery-05-dining",
    relatedServiceSlugs: ["office", "residential"],
    consultationCtaLabel: "Book a free consultation",
    consultationCtaHref: "/consultation?service=commercial",
    deliverablesNote:
      "Material selection, lighting atmosphere, and durable commercial detailing coordinated with client requirements.",
    seo: {
      title: "Commercial Interior Design",
      description:
        "Commercial interiors for hotels, restaurants, retail stores and convention centres in Hyderabad by Maheshwari Interiors.",
    },
    provenance: "legacy-website-supplied",
    published: true,
    status: "provisional-pending-client",
  },
  {
    id: "srv-office",
    slug: "office",
    title: "Office Interior Design",
    summary:
      "Workspaces that balance productivity, collaboration and employee comfort through thoughtful planning.",
    shortDescription:
      "Conference halls, working spaces and ergonomic office desk environments across Hyderabad.",
    detailedDescription:
      "Workspaces that balance productivity, collaboration and employee comfort through thoughtful planning, practical layouts and considered design details.",
    scopeItems: ["Conference halls", "Working spaces", "Office desk spaces"],
    subcategories: ["Conference halls", "Working spaces", "Office desk spaces"],
    mediaId: "media-gallery-04-workspace",
    relatedServiceSlugs: ["commercial", "residential"],
    consultationCtaLabel: "Book a free consultation",
    consultationCtaHref: "/consultation?service=office",
    deliverablesNote:
      "Practical workspace planning, acoustic partitioning, and custom millwork aligned with your team workflow.",
    seo: {
      title: "Office Interior Design",
      description:
        "Focused office interiors, conference halls, working spaces and desk zones in Hyderabad by Maheshwari Interiors.",
    },
    provenance: "legacy-website-supplied",
    published: true,
    status: "provisional-pending-client",
  },
];

const STOP_ROOM_CATEGORY_MAP: Record<string, string> = {
  "stop-entrance": "room-entrance-doors",
  "stop-living": "room-living-rooms",
  "stop-seating": "room-living-rooms",
  "stop-dining": "room-living-rooms",
  "stop-details": "room-tv-units",
  "stop-closing": "room-living-rooms",
};

const HOTSPOT_MATERIAL_MAP: Record<string, string> = {
  "hotspot-travertine-floor": "mat-taupe-travertine",
  "hotspot-linen-upholstery": "mat-warm-linen",
  "hotspot-walnut-joinery": "mat-walnut",
  "hotspot-architectural-lighting": "mat-warm-led",
  "hotspot-oak-dining": "mat-natural-oak",
  "hotspot-glass-profiles": "mat-brushed-bronze",
};

export const LIVING_STUDIO_SCENES: LivingStudioScene[] = [
  {
    id: "scene-atelier-threshold",
    slug: "atelier-residence-concept",
    title: "Atelier Residence — Conceptual 3D Environment",
    summary:
      "Conceptual architectural walkthrough connecting a walnut pivot entrance, travertine living pavilion, natural oak dining transition, and fluted timber details.",
    assetIds: [
      "model-mid-century-lounge-chair",
      "model-modern-coffee-table-01",
      "model-modern-wooden-cabinet",
      "model-dining-chair-02",
      "model-modern-ceiling-lamp-01",
      "model-ceramic-vase-02",
      "model-potted-plant-02",
      "model-courtyard-pachira-01",
      "model-courtyard-shrub-02",
      "env-glasshouse_interior",
    ],
    cameraStops: GUIDED_CAMERA_STOPS.map((stop) => ({
      id: stop.id,
      stepNumber: stop.stepNumber,
      label: stop.label,
      zoneLabel: stop.zoneLabel,
      roomCategoryId: STOP_ROOM_CATEGORY_MAP[stop.id] ?? "room-living-rooms",
      description: stop.description,
      position: stop.position,
      target: stop.target,
      fovDesktop: stop.fovDesktop,
      fovMobile: stop.fovMobile,
      fallbackImageSrc: stop.fallbackImageSrc,
      hotspotIds: stop.hotspotIds,
    })),
    hotspots: ARCHITECTURAL_HOTSPOTS.map((spot) => ({
      id: spot.id,
      title: spot.title,
      category: spot.category,
      detail: spot.detail,
      materialId: HOTSPOT_MATERIAL_MAP[spot.id],
      anchor: spot.anchor,
      stopId: spot.stopId,
      photoSrc: spot.photoSrc,
      photoAlt: spot.photoAlt,
      relatedDesignSlug: spot.relatedDesignSlug,
    })),
    fallbackMediaId: "media-atelier-concept",
    status: "placeholder-dev",
  },
];
