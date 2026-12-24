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
      "Conceptual architectural walkthrough connecting a walnut pivot entrance, travertine living pavilion, natural oak dining transition, and fluted timber details.",
    assetIds: [
      "model-modern-arm-chair-01",
      "model-modern-coffee-table-01",
      "model-modern-wooden-cabinet",
      "model-dining-chair-02",
      "model-modern-ceiling-lamp-01",
      "model-ceramic-vase-02",
      "model-potted-plant-02",
      "env-glasshouse_interior",
    ],
    cameraStops: [
      {
        id: "stop-entrance",
        stepNumber: "01",
        label: "Architectural Entrance",
        zoneLabel: "Zone 01 · Arrival Threshold",
        roomCategoryId: "room-entrance-doors",
        description:
          "A solid smoked-walnut pivot entrance framed by honed travertine jambs and warm mineral plaster.",
        position: [-0.95, 1.48, 1.25],
        target: [-3.25, 1.38, 4.18],
        fovDesktop: 44,
        fovMobile: 52,
        fallbackImageSrc: "/images/catalogue/showroom-main-doors-01-walnut-pivot-1152w.webp",
        hotspotIds: ["hotspot-travertine-floor", "hotspot-walnut-joinery"],
      },
      {
        id: "stop-living",
        stepNumber: "02",
        label: "Living Overview",
        zoneLabel: "Zone 02 · Open Pavilion",
        roomCategoryId: "room-living-rooms",
        description:
          "Generous daylight filtering through north floor-to-ceiling glazing across matte travertine and warm plaster.",
        position: [-2.75, 1.52, 2.55],
        target: [1.15, 0.90, -0.45],
        fovDesktop: 44,
        fovMobile: 52,
        fallbackImageSrc: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
        hotspotIds: ["hotspot-travertine-floor", "hotspot-linen-upholstery", "hotspot-glass-profiles"],
      },
      {
        id: "stop-seating",
        stepNumber: "03",
        label: "Seating and Material",
        zoneLabel: "Zone 02 · Tactile Composition",
        roomCategoryId: "room-living-rooms",
        description:
          "Tailored oatmeal-linen seating anchored around a honed stone and warm oak coffee table on flat-weave wool.",
        position: [1.45, 1.18, 2.55],
        target: [-0.55, 0.56, 0.85],
        fovDesktop: 40,
        fovMobile: 48,
        fallbackImageSrc: "/images/materials/material-03-tactile-fabrics-1152w.webp",
        hotspotIds: ["hotspot-linen-upholstery", "hotspot-travertine-floor"],
      },
      {
        id: "stop-dining",
        stepNumber: "04",
        label: "Dining Transition",
        zoneLabel: "Zone 03 · Shared Table",
        roomCategoryId: "room-living-rooms",
        description:
          "Visual continuity from the lounge into a solid-oak pedestal dining ensemble beneath a soft opal pendant.",
        position: [0.95, 1.50, 0.70],
        target: [-2.85, 1.15, -2.50],
        fovDesktop: 42,
        fovMobile: 50,
        fallbackImageSrc: "/images/editorial/philosophy-01-dining-threshold-1152w.webp",
        hotspotIds: ["hotspot-oak-dining", "hotspot-architectural-lighting", "hotspot-glass-profiles"],
      },
      {
        id: "stop-details",
        stepNumber: "05",
        label: "Architectural Details",
        zoneLabel: "Zone 04 · Joinery & Light",
        roomCategoryId: "room-tv-units",
        description:
          "Fluted walnut panelling, veined travertine backing slab, concealed 2700K LED channels, and slim bronze hardware.",
        position: [2.15, 1.42, -0.45],
        target: [5.35, 1.15, -0.45],
        fovDesktop: 40,
        fovMobile: 48,
        fallbackImageSrc: "/images/materials/material-02-timber-joinery-864w.webp",
        hotspotIds: ["hotspot-walnut-joinery", "hotspot-architectural-lighting"],
      },
      {
        id: "stop-closing",
        stepNumber: "06",
        label: "Closing Overview",
        zoneLabel: "Zones 01–04 · Full Residence Flow",
        roomCategoryId: "room-living-rooms",
        description:
          "A unified architectural narrative balancing natural materials, daylight orientation, and uncluttered circulation.",
        position: [4.25, 1.88, -3.15],
        target: [-1.40, 0.90, 0.70],
        fovDesktop: 48,
        fovMobile: 54,
        fallbackImageSrc: "/images/editorial/hero-candidate-b-perspective-1344w.webp",
        hotspotIds: ["hotspot-travertine-floor", "hotspot-oak-dining", "hotspot-glass-profiles"],
      },
    ],
    hotspots: [
      {
        id: "hotspot-travertine-floor",
        title: "Honed Travertine Flooring",
        category: "Natural Stone",
        detail:
          "Matte-honed travertine paving runs continuously across entrance, living, and dining zones to unify spatial proportions.",
        materialId: "mat-taupe-travertine",
        anchor: [1.35, 0.05, 0.15],
        stopId: "stop-living",
        photoSrc: "/images/materials/material-01-natural-stone-1152w.webp",
        photoAlt: "Honed natural travertine stone surface study",
        relatedDesignSlug: "ivory-travertine-living-concept",
      },
      {
        id: "hotspot-linen-upholstery",
        title: "Neutral Oatmeal Linen Seating",
        category: "Tactile Upholstery",
        detail:
          "Sculpted low-profile modular seating wrapped in neutral woven oatmeal linen over a recessed walnut architectural plinth.",
        materialId: "mat-warm-linen",
        anchor: [-1.05, 0.62, 0.85],
        stopId: "stop-seating",
        photoSrc: "/images/materials/material-03-tactile-fabrics-1152w.webp",
        photoAlt: "Layered neutral linen and natural bouclé upholstery textile study",
        relatedDesignSlug: "ivory-travertine-living-concept",
      },
      {
        id: "hotspot-walnut-joinery",
        title: "Smoked Walnut & Fluted Joinery",
        category: "Timber Craftsmanship",
        detail:
          "Full-height fluted smoked walnut fins frame the honed stone feature bay and slatted timber credenza.",
        materialId: "mat-walnut",
        anchor: [5.28, 0.68, -0.45],
        stopId: "stop-details",
        photoSrc: "/images/materials/material-02-timber-joinery-864w.webp",
        photoAlt: "Fluted smoked walnut and natural oak architectural joinery close-up",
        relatedDesignSlug: "floating-smoked-oak-tv-cabinet-concept",
      },
      {
        id: "hotspot-architectural-lighting",
        title: "Recessed Cove & Opal Luminaire",
        category: "Profile Lighting",
        detail:
          "Concealed 2700K vertical cove channels and a frosted opal globe pendant deliver quiet, low-glare evening illumination.",
        materialId: "mat-warm-led",
        anchor: [5.52, 1.85, 1.02],
        stopId: "stop-details",
        photoSrc: "/images/editorial/hero-candidate-b-perspective-1344w.webp",
        photoAlt: "Recessed architectural ceiling cove lighting and warm interior wash",
        relatedDesignSlug: "recessed-ceiling-profile-lighting-concept",
      },
      {
        id: "hotspot-oak-dining",
        title: "Oak Dining Table & Tailored Seating",
        category: "Furniture & Proportion",
        detail:
          "Chamfered natural oak tabletop on twin fluted pedestal bases paired with four tailored dining chairs.",
        materialId: "mat-natural-oak",
        anchor: [-2.85, 0.80, -2.45],
        stopId: "stop-dining",
        photoSrc: "/images/editorial/philosophy-01-dining-threshold-1152w.webp",
        photoAlt: "Sunlit natural oak dining table and chairs beside interior threshold",
        relatedDesignSlug: "courtyard-daylight-living-concept",
      },
      {
        id: "hotspot-glass-profiles",
        title: "Slim Dark Aluminium Profiles",
        category: "Architectural Framing",
        detail:
          "Full-height dark bronze anodized curtain-wall mullions frame northern daylight without heavy structural bulk.",
        materialId: "mat-brushed-bronze",
        anchor: [-0.35, 1.55, -4.18],
        stopId: "stop-living",
        photoSrc: "/images/materials/material-04-architectural-finishes-1152w.webp",
        photoAlt: "Brushed dark bronze aluminium framing and mineral plaster finish detail",
        relatedDesignSlug: "transparent-framed-glass-partition-concept",
      },
    ],
    fallbackMediaId: "media-atelier-concept",
    status: "placeholder-dev",
  },
];
