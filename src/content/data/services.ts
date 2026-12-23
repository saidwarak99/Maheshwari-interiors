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

export const LIVING_STUDIO_SCENES: LivingStudioScene[] = [
  {
    id: "scene-atelier-threshold",
    slug: "atelier-residence-concept",
    title: "Atelier Residence — Conceptual 3D Environment",
    summary:
      "Conceptual architectural visualization introducing our upcoming interactive Living Studio walkthrough.",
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
