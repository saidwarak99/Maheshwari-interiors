import type { DesignItem } from "../types";

/**
 * Curated Architectural Showroom design catalogue entries (Phase 4C: 14 conceptual studies
 * across all 8 collections — Living spaces (2), Main doors (2), Profile lighting (2),
 * Glass profiles (2), Modular kitchens (1), Home theatres (2), TV cabinets (2),
 * Wardrobe designs (1)). Modular Kitchens 02 and Wardrobe Designs 02 remain honestly
 * open as asset gaps until additional imagery is generated or provided.
 * Strictly separate from PROJECTS_DATA (verified completed client commissions).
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
    relatedDesignIds: ["design-concept-05", "design-concept-11", "design-concept-02"],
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
    relatedDesignIds: ["design-concept-01", "design-concept-03", "design-concept-11"],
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
    relatedDesignIds: ["design-concept-04", "design-concept-02", "design-concept-12"],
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
    relatedDesignIds: ["design-concept-14", "design-concept-03", "design-concept-06"],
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
    relatedDesignIds: ["design-concept-01", "design-concept-06", "design-concept-07"],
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
    relatedDesignIds: ["design-concept-13", "design-concept-04", "design-concept-02"],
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
  {
    id: "design-concept-07",
    slug: "walnut-pivot-travertine-entrance-concept",
    title: "Sculptural Walnut Pivot Entrance Concept",
    collectionId: "room-entrance-doors",
    roomCategoryId: "room-entrance-doors",
    shortDescription:
      "Wide solid walnut pivot door set inside honed travertine stone jamb surrounds.",
    summary:
      "Conceptual architectural main entrance pairing a sculpted fluted walnut leaf and slender bronze pull inside travertine stone framing.",
    detailedDescription:
      "Constructed as an architectural threshold rather than a standard doorway, this solid walnut pivot leaf rotates cleanly inside broad honed stone surrounds, opening into a quiet limewash foyer.",
    styleIds: ["style-warm-editorial", "style-architectural-minimal"],
    styleTags: ["Warm Editorial", "Architectural Minimal"],
    materialIds: ["mat-charred-timber", "mat-taupe-travertine"],
    materialTags: ["Smoked Charcoal Oak", "Honed Warm Travertine"],
    colourPaletteTags: ["Walnut", "Taupe", "Warm Ivory"],
    palette: ["#35332F", "#A49B8C", "#F5F3EE"],
    coverMediaId: "media-door-01-walnut-pivot",
    mobileCoverMediaId: "media-door-01-walnut-pivot-mobile",
    galleryMediaIds: ["media-door-01-walnut-pivot", "material-04-architectural-finishes"],
    mediaIds: ["media-door-01-walnut-pivot", "material-04-architectural-finishes"],
    imageCaptions: {
      "media-door-01-walnut-pivot":
        "Conceptual main entrance study — wide walnut pivot leaf inside honed stone portal.",
      "material-04-architectural-finishes":
        "Architectural hardware close-up showing recessed brushed bronze detailing against dark timber.",
    },
    relatedDesignIds: ["design-concept-08", "design-concept-05", "design-concept-11"],
    featured: true,
    sortOrder: 7,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Sculptural Walnut Pivot Entrance Concept",
      description:
        "Conceptual main entrance door design with fluted walnut and honed travertine stone surrounds.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-08",
    slug: "fluted-oak-bronze-entrance-concept",
    title: "Fluted Oak & Bronze Entrance Concept",
    collectionId: "room-entrance-doors",
    roomCategoryId: "room-entrance-doors",
    shortDescription:
      "Full-height vertical fluted natural oak portal with slim dark bronze hardware.",
    summary:
      "Conceptual main entrance doorway combining continuous vertical fluted oak timberwork, a horizontal bronze inlay, and warm threshold cove lighting.",
    detailedDescription:
      "Floor-to-ceiling vertical timber fluting lends rhythmic tactile depth to the apartment foyer, grounded by a slender dark bronze reveal bar and subtle recessed threshold wash.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-limewash", "mat-taupe-travertine"],
    materialTags: ["Mineral Limewash Plaster", "Honed Warm Travertine"],
    colourPaletteTags: ["Warm Oak", "Mineral", "Charcoal"],
    palette: ["#A49B8C", "#DDD8CF", "#35332F"],
    coverMediaId: "media-door-02-fluted-oak",
    mobileCoverMediaId: "media-door-02-fluted-oak-mobile",
    galleryMediaIds: ["media-door-02-fluted-oak", "material-02-timber-joinery"],
    mediaIds: ["media-door-02-fluted-oak", "material-02-timber-joinery"],
    imageCaptions: {
      "media-door-02-fluted-oak":
        "Conceptual main entrance study — full-height vertical fluted oak leaf with bronze reveal.",
    },
    relatedDesignIds: ["design-concept-07", "design-concept-04", "design-concept-13"],
    featured: false,
    sortOrder: 8,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Fluted Oak & Bronze Entrance Concept",
      description:
        "Conceptual full-height fluted oak main entrance door with understated bronze detailing.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-09",
    slug: "dark-walnut-acoustic-cinema-concept",
    title: "Dark Walnut Acoustic Cinema Concept",
    collectionId: "room-home-theatres",
    roomCategoryId: "room-home-theatres",
    shortDescription:
      "Vertical dark walnut acoustic slats paired with tiered charcoal bouclé lounge seating.",
    summary:
      "Conceptual private home theatre combining slatted dark walnut acoustic wall panelling, 2700K indirect cove strips, and tiered cinema seating.",
    detailedDescription:
      "Engineered visually for acoustic serenity rather than flashy visual effects, dark slatted walnut walls conceal acoustic absorption while warm indirect perimeter light frames tiered charcoal seating.",
    styleIds: ["style-architectural-minimal"],
    styleTags: ["Architectural Minimal"],
    materialIds: ["mat-charred-timber"],
    materialTags: ["Smoked Charcoal Oak"],
    colourPaletteTags: ["Architectural Ink", "Charcoal", "Walnut"],
    palette: ["#151513", "#35332F", "#A49B8C"],
    coverMediaId: "media-theatre-01-walnut-cinema",
    mobileCoverMediaId: "media-theatre-01-walnut-cinema-mobile",
    galleryMediaIds: ["media-theatre-01-walnut-cinema", "material-04-architectural-finishes"],
    mediaIds: ["media-theatre-01-walnut-cinema", "material-04-architectural-finishes"],
    imageCaptions: {
      "media-theatre-01-walnut-cinema":
        "Conceptual home theatre study — slatted walnut acoustic walls and tiered charcoal seating.",
    },
    relatedDesignIds: ["design-concept-10", "design-concept-06", "design-concept-11"],
    featured: true,
    sortOrder: 9,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Dark Walnut Acoustic Cinema Concept",
      description:
        "Conceptual residential home theatre study in dark walnut slats and charcoal acoustic upholstery.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-10",
    slug: "charcoal-acoustic-media-lounge-concept",
    title: "Charcoal Acoustic Media Lounge Concept",
    collectionId: "room-home-theatres",
    roomCategoryId: "room-home-theatres",
    shortDescription:
      "Matte charcoal acoustic walls, deep sectional seating, and warm stepped lighting.",
    summary:
      "Conceptual residential media lounge pairing upholstered charcoal acoustic panelling, plush sectional comfort, and recessed ceiling coffers.",
    detailedDescription:
      "Balancing living-room warmth with cinema clarity, this media lounge replaces rigid auditorium seats with deep textured sectional upholstery and understated step and ceiling cove lighting.",
    styleIds: ["style-warm-editorial", "style-architectural-minimal"],
    styleTags: ["Warm Editorial", "Architectural Minimal"],
    materialIds: ["mat-charred-timber", "mat-taupe-travertine"],
    materialTags: ["Smoked Charcoal Oak", "Honed Warm Travertine"],
    colourPaletteTags: ["Charcoal", "Taupe", "Architectural Ink"],
    palette: ["#35332F", "#A49B8C", "#151513"],
    coverMediaId: "media-theatre-02-charcoal-lounge",
    mobileCoverMediaId: "media-theatre-02-charcoal-lounge-mobile",
    galleryMediaIds: ["media-theatre-02-charcoal-lounge", "material-03-tactile-fabrics"],
    mediaIds: ["media-theatre-02-charcoal-lounge", "material-03-tactile-fabrics"],
    imageCaptions: {
      "media-theatre-02-charcoal-lounge":
        "Conceptual media lounge study — charcoal fabric acoustic panels and bouclé sectional.",
    },
    relatedDesignIds: ["design-concept-09", "design-concept-13", "design-concept-01"],
    featured: false,
    sortOrder: 10,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Charcoal Acoustic Media Lounge Concept",
      description:
        "Conceptual family media lounge featuring matte acoustic panels and warm indirect step lighting.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-11",
    slug: "floating-smoked-oak-tv-cabinet-concept",
    title: "Floating Smoked Oak TV Cabinet Concept",
    collectionId: "room-tv-units",
    roomCategoryId: "room-tv-units",
    shortDescription:
      "Cantilevered fluted smoked oak media console set cleanly against honed stone panels.",
    summary:
      "Conceptual living wall featuring a floating fluted smoked oak TV console, recessed plinth light, and honed travertine stone backdrop.",
    detailedDescription:
      "Clean wall-mounted joinery keeps floor stone uninterrupted while vertical fluting and warm indirect under-cabinet illumination soften the dark architectural silhouette.",
    styleIds: ["style-architectural-minimal"],
    styleTags: ["Architectural Minimal"],
    materialIds: ["mat-charred-timber", "mat-taupe-travertine"],
    materialTags: ["Smoked Charcoal Oak", "Honed Warm Travertine"],
    colourPaletteTags: ["Charcoal", "Mineral", "Taupe"],
    palette: ["#35332F", "#DDD8CF", "#A49B8C"],
    coverMediaId: "media-tv-01-smoked-oak",
    mobileCoverMediaId: "media-tv-01-smoked-oak-mobile",
    galleryMediaIds: ["media-tv-01-smoked-oak", "material-01-natural-stone"],
    mediaIds: ["media-tv-01-smoked-oak", "material-01-natural-stone"],
    imageCaptions: {
      "media-tv-01-smoked-oak":
        "Conceptual TV cabinet study — floating fluted smoked oak unit against honed stone panels.",
    },
    relatedDesignIds: ["design-concept-12", "design-concept-01", "design-concept-02"],
    featured: true,
    sortOrder: 11,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Floating Smoked Oak TV Cabinet Concept",
      description:
        "Conceptual cantilevered fluted smoked oak media cabinet over honed travertine stone wall panels.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-12",
    slug: "ivory-walnut-entertainment-wall-concept",
    title: "Ivory & Walnut Entertainment Wall Concept",
    collectionId: "room-tv-units",
    roomCategoryId: "room-tv-units",
    shortDescription:
      "Handleless warm ivory storage tall bays framing a recessed walnut media alcove.",
    summary:
      "Conceptual living entertainment elevation uniting full-height ivory concealed storage cupboards with a warm walnut media recess.",
    detailedDescription:
      "Surrounding matte ivory push-to-open tall bays hide audio equipment and household storage cleanly out of sight, letting the natural walnut niche and sculpted ceramics anchor the living wall.",
    styleIds: ["style-warm-editorial", "style-architectural-minimal"],
    styleTags: ["Warm Editorial", "Architectural Minimal"],
    materialIds: ["mat-limewash", "mat-charred-timber"],
    materialTags: ["Mineral Limewash Plaster", "Smoked Charcoal Oak"],
    colourPaletteTags: ["Warm Ivory", "Walnut", "Mineral"],
    palette: ["#F5F3EE", "#A49B8C", "#DDD8CF"],
    coverMediaId: "media-tv-02-ivory-walnut",
    mobileCoverMediaId: "media-tv-02-ivory-walnut-mobile",
    galleryMediaIds: ["media-tv-02-ivory-walnut", "material-02-timber-joinery"],
    mediaIds: ["media-tv-02-ivory-walnut", "material-02-timber-joinery"],
    imageCaptions: {
      "media-tv-02-ivory-walnut":
        "Conceptual entertainment wall study — matte ivory concealed bays flanking a walnut media recess.",
    },
    relatedDesignIds: ["design-concept-11", "design-concept-03", "design-concept-01"],
    featured: false,
    sortOrder: 12,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Ivory & Walnut Entertainment Wall Concept",
      description:
        "Conceptual living room entertainment wall with concealed warm ivory cabinets and walnut media bay.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-13",
    slug: "recessed-ceiling-profile-lighting-concept",
    title: "Recessed Linear Ceiling Lighting Concept",
    collectionId: "room-architectural-lighting",
    roomCategoryId: "room-architectural-lighting",
    shortDescription:
      "Multi-tiered recessed architectural ceiling coves illuminating travertine and fluted oak.",
    summary:
      "Conceptual living room ceiling architecture integrating warm recessed linear coves to cast shadowless ambient illumination across stone and timber.",
    detailedDescription:
      "Rather than scattering downlight cutouts across the ceiling plane, stepped architectural plaster coffers conceal continuous linear light channels that wash walls with calm evening warmth.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-limewash", "mat-taupe-travertine", "mat-charred-timber"],
    materialTags: [
      "Mineral Limewash Plaster",
      "Honed Warm Travertine",
      "Smoked Charcoal Oak",
    ],
    colourPaletteTags: ["Warm Ivory", "Mineral", "Charcoal"],
    palette: ["#F5F3EE", "#DDD8CF", "#35332F"],
    coverMediaId: "media-hero-b-perspective",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-hero-b-perspective", "media-detail-plinth-lighting"],
    mediaIds: ["media-hero-b-perspective", "media-detail-plinth-lighting"],
    imageCaptions: {
      "media-hero-b-perspective":
        "Conceptual ceiling lighting study — tiered plaster coffers with warm recessed linear LED wash.",
    },
    relatedDesignIds: ["design-concept-06", "design-concept-01", "design-concept-10"],
    featured: false,
    sortOrder: 13,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Recessed Linear Ceiling Lighting Concept",
      description:
        "Conceptual architectural ceiling lighting composition with tiered plaster coves and fluted timber.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-14",
    slug: "transparent-framed-glass-partition-concept",
    title: "Slim Framed Glass Partition Concept",
    collectionId: "room-glass-profiles",
    roomCategoryId: "room-glass-profiles",
    shortDescription:
      "Clear acoustic architectural glass in slim anodized dark metal profiles uniting daylight.",
    summary:
      "Conceptual transparent partition system separating a warm white-oak study from adjacent circulation corridors with minimal black-bronze framing.",
    detailedDescription:
      "Full-height clear tempered glazing set into crisp anodized profiles delivers acoustic separation between rooms without blocking sightlines or morning daylight.",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    styleTags: ["Architectural Minimal", "Warm Editorial"],
    materialIds: ["mat-fluted-glass", "mat-limewash"],
    materialTags: ["Fluted Bronze Glass & Profile", "Mineral Limewash Plaster"],
    colourPaletteTags: ["Warm Oak", "Warm Ivory", "Charcoal"],
    palette: ["#A49B8C", "#F5F3EE", "#35332F"],
    coverMediaId: "media-gallery-04-workspace",
    mobileCoverMediaId: null,
    galleryMediaIds: ["media-gallery-04-workspace", "media-gallery-05-lounge"],
    mediaIds: ["media-gallery-04-workspace", "media-gallery-05-lounge"],
    imageCaptions: {
      "media-gallery-04-workspace":
        "Conceptual glass profile study — slim metal-framed transparent partition separating oak study and corridor.",
    },
    relatedDesignIds: ["design-concept-04", "design-concept-08", "design-concept-03"],
    featured: false,
    sortOrder: 14,
    publicationStatus: "published",
    contentApprovalStatus: "approved",
    provenance: "conceptual-placeholder",
    referenceClassification: "conceptual-study",
    seo: {
      title: "Slim Framed Glass Partition Concept",
      description:
        "Conceptual clear architectural glass partition set inside slim dark metal framing.",
    },
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
];
