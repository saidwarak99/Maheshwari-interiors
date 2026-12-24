import type { DesignItem } from "../types";

/**
 * Curated Architectural Showroom design catalogue entries (Phase 4A).
 * Kept strictly separate from PROJECTS_DATA (verified completed client projects).
 * Reuses existing conceptual imagery only where appropriate visual alignment exists;
 * collections awaiting bespoke or client photography (Main doors, Home theatres,
 * TV cabinets) remain honestly unpopulated until suitable visual assets arrive.
 */
export const DESIGNS_DATA: DesignItem[] = [
  {
    id: "design-concept-01",
    slug: "ivory-travertine-living-concept",
    title: "Ivory & Honed Travertine Living Concept",
    collectionId: "room-living-rooms",
    roomCategoryId: "room-living-rooms",
    shortDescription:
      "Warm ivory plaster walls, low linen seating, and honed travertine thresholds.",
    summary:
      "Conceptual living room study exploring warm ivory plaster walls, low architectural seating, and honed travertine thresholds.",
    detailedDescription:
      "A calm residential living composition balancing matte troweled mineral limewash surfaces with honed travertine stonework and low-profile smoked oak cabinetry. Daylight enters across generous portals, emphasizing tactile textures without visual clutter.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-limewash", "mat-taupe-travertine"],
    materialTags: ["Mineral Limewash Plaster", "Honed Warm Travertine"],
    colourPaletteTags: ["Warm Ivory", "Mineral", "Taupe", "Charcoal"],
    palette: ["#F5F3EE", "#DDD8CF", "#A49B8C", "#35332F"],
    coverMediaId: "media-room-living-rooms",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-room-living-rooms", "media-hero-b-perspective"],
    mediaIds: ["media-room-living-rooms", "media-hero-b-perspective"],
    imageCaptions: {
      "media-room-living-rooms":
        "Conceptual inspiration study — mineral limewash living room with smoked oak console.",
      "media-hero-b-perspective":
        "Alternate perspective study pairing limestone hearth geometry with indirect ceiling coves.",
    },
    relatedDesignIds: ["design-concept-05", "design-concept-02"],
    featured: true,
    sortOrder: 1,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Ivory & Honed Travertine Living Concept",
      description:
        "Conceptual architectural living room inspiration exploring mineral limewash walls and honed stonework.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-02",
    slug: "charcoal-oak-kitchen-concept",
    title: "Smoked Oak & Mineral Kitchen Concept",
    collectionId: "room-modular-kitchens",
    roomCategoryId: "room-modular-kitchens",
    shortDescription:
      "Monolithic honed stone island paired with dark fluted smoked oak tall joinery.",
    summary:
      "Conceptual modular kitchen exploring monolithic stone islands paired with smoked charcoal oak joinery.",
    detailedDescription:
      "Designed around architectural permanence, this conceptual modular kitchen pairs a clean monolithic stone preparation island with vertical fluted smoked oak tall units and concealed warm plinth illumination.",
    styleIds: ["style-architectural-minimal"],
    styleTags: ["Architectural Minimal"],
    materialIds: ["mat-charred-timber", "mat-limewash"],
    materialTags: ["Smoked Charcoal Oak", "Mineral Limewash Plaster"],
    colourPaletteTags: ["Architectural Ink", "Charcoal", "Mineral", "Warm Ivory"],
    palette: ["#151513", "#35332F", "#DDD8CF", "#F5F3EE"],
    coverMediaId: "media-room-modular-kitchens",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-room-modular-kitchens", "media-detail-plinth-lighting"],
    mediaIds: ["media-room-modular-kitchens", "media-detail-plinth-lighting"],
    imageCaptions: {
      "media-room-modular-kitchens":
        "Conceptual kitchen study — monolithic stone island and tall fluted oak joinery.",
      "media-detail-plinth-lighting":
        "Close-up study of recessed warm LED plinth illumination beneath stone cabinetry.",
    },
    relatedDesignIds: ["design-concept-01", "design-concept-03"],
    featured: true,
    sortOrder: 2,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Smoked Oak & Mineral Kitchen Concept",
      description:
        "Conceptual modular kitchen study featuring monolithic honed stone and smoked oak cabinetry.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-03",
    slug: "smoked-oak-walkin-wardrobe-concept",
    title: "Smoked Oak & Bronze Glass Wardrobe Concept",
    collectionId: "room-wardrobes",
    roomCategoryId: "room-wardrobes",
    shortDescription:
      "Full-height walnut dressing joinery with fluted glass storage and integrated cove LEDs.",
    summary:
      "Conceptual walk-in wardrobe combining full-height smoked timber cabinetry, fluted bronze glass fronts, and warm vertical illumination.",
    detailedDescription:
      "A bespoke dressing composition organizing open hanging bays, enclosed linen drawers, and backlit bronze-framed glass shutters around a monolithic natural stone central island.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-charred-timber", "mat-fluted-glass"],
    materialTags: ["Smoked Charcoal Oak", "Fluted Bronze Glass & Profile"],
    colourPaletteTags: ["Charcoal", "Taupe", "Warm Ivory"],
    palette: ["#35332F", "#A49B8C", "#F5F3EE"],
    coverMediaId: "media-room-walkin-wardrobe",
    mobileCoverMediaId: "media-room-walkin-wardrobe",
    galleryMediaIds: ["media-room-walkin-wardrobe", "material-02-timber-joinery"],
    mediaIds: ["media-room-walkin-wardrobe", "material-02-timber-joinery"],
    imageCaptions: {
      "media-room-walkin-wardrobe":
        "Conceptual dressing study — smoked timber joinery and fluted glass wardrobe lighting.",
    },
    relatedDesignIds: ["design-concept-04", "design-concept-02"],
    featured: true,
    sortOrder: 3,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Smoked Oak & Bronze Glass Wardrobe Concept",
      description:
        "Conceptual walk-in wardrobe joinery study with recessed LED lighting and bronze glass fronts.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-04",
    slug: "fluted-bronze-glass-partition-concept",
    title: "Fluted Bronze Glass Portal Concept",
    collectionId: "room-glass-profiles",
    roomCategoryId: "room-glass-profiles",
    shortDescription:
      "Slim anodized bronze frames and reeded architectural glass partitioning daylight.",
    summary:
      "Conceptual architectural glazing composition filtering soft daylight across dark metal frames and stone portals.",
    detailedDescription:
      "Reeded architectural glazing set inside slender bronze-anodized aluminium profiles introduces subtle visual separation between living, dining, or study zones while transmitting diffused warmth.",
    styleIds: ["style-architectural-minimal"],
    styleTags: ["Architectural Minimal"],
    materialIds: ["mat-fluted-glass", "mat-taupe-travertine"],
    materialTags: ["Fluted Bronze Glass & Profile", "Honed Warm Travertine"],
    colourPaletteTags: ["Muted Sage", "Charcoal", "Mineral"],
    palette: ["#77796B", "#35332F", "#DDD8CF"],
    coverMediaId: "media-gallery-05-lounge",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-05-lounge", "media-detail-fluted-glass"],
    mediaIds: ["media-gallery-05-lounge", "media-detail-fluted-glass"],
    imageCaptions: {
      "media-gallery-05-lounge":
        "Conceptual glazing study — arched stone opening paired with fluted bronze glass partitions.",
    },
    relatedDesignIds: ["design-concept-03", "design-concept-06"],
    featured: false,
    sortOrder: 4,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Fluted Bronze Glass Portal Concept",
      description:
        "Conceptual architectural glass profile partition filtering daylight across interior thresholds.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-05",
    slug: "courtyard-daylight-living-concept",
    title: "Courtyard & Limestone Living Concept",
    collectionId: "room-living-rooms",
    roomCategoryId: "room-living-rooms",
    shortDescription:
      "Colonnade corridor opening toward soft mineral daylight and restrained oak furnishings.",
    summary:
      "Conceptual courtyard residence study emphasizing architectural proportions, continuous daylight, and quiet limestone finishes.",
    detailedDescription:
      "Framed views toward planted courtyard edges draw natural brightness deep into the living corridor, anchored by warm mineral plaster and minimalist timber benches.",
    styleIds: ["style-warm-editorial"],
    styleTags: ["Warm Editorial"],
    materialIds: ["mat-limewash", "mat-taupe-travertine"],
    materialTags: ["Mineral Limewash Plaster", "Honed Warm Travertine"],
    colourPaletteTags: ["Warm Ivory", "Mineral", "Muted Sage"],
    palette: ["#F5F3EE", "#DDD8CF", "#77796B"],
    coverMediaId: "media-gallery-03-courtyard",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-03-courtyard", "media-philosophy-01"],
    mediaIds: ["media-gallery-03-courtyard", "media-philosophy-01"],
    imageCaptions: {
      "media-gallery-03-courtyard":
        "Conceptual living study — sunlit architectural colonnade corridor.",
    },
    relatedDesignIds: ["design-concept-01", "design-concept-06"],
    featured: false,
    sortOrder: 5,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Courtyard & Limestone Living Concept",
      description:
        "Conceptual daylight living composition built around architectural arches and mineral plaster.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-06",
    slug: "indirect-cove-profile-lighting-concept",
    title: "Indirect Cove & Plinth Lighting Concept",
    collectionId: "room-architectural-lighting",
    roomCategoryId: "room-architectural-lighting",
    shortDescription:
      "Warm concealed linear LED washes grazing textured timber and mineral wall surfaces.",
    summary:
      "Conceptual architectural lighting direction using low-glare linear profiles recessed into millwork and ceiling coves.",
    detailedDescription:
      "Carefully shielded linear LED channels highlight vertical fluted wood grain and soft limewash plaster textures at 2700K–3000K warmth, eliminating harsh overhead glare.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-charred-timber", "mat-limewash"],
    materialTags: ["Smoked Charcoal Oak", "Mineral Limewash Plaster"],
    colourPaletteTags: ["Architectural Ink", "Charcoal", "Taupe"],
    palette: ["#151513", "#35332F", "#A49B8C"],
    coverMediaId: "media-gallery-04-suite",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-04-suite", "media-detail-plinth-lighting"],
    mediaIds: ["media-gallery-04-suite", "media-detail-plinth-lighting"],
    imageCaptions: {
      "media-gallery-04-suite":
        "Conceptual lighting study — recessed warm indirect cove lighting behind smoked oak panelling.",
    },
    relatedDesignIds: ["design-concept-04", "design-concept-02"],
    featured: false,
    sortOrder: 6,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Indirect Cove & Plinth Lighting Concept",
      description:
        "Conceptual recessed profile lighting design highlighting architectural wall and joinery textures.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
];
