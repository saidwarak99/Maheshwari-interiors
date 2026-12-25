import type { MediaAsset, ServiceItem } from "@content/types";

export interface ServicesEntranceContent {
  eyebrow: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  anchorLabel: string;
  anchorHref: string;
  coordinateLabel: string;
  imageCaption: string;
  desktopImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  mobileImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
}

export interface SpatialDisciplineEntry {
  id: string;
  slug: string;
  displayNumber: string;
  tabLabel: string;
  headline: string;
  title: string;
  summary: string;
  detailedDescription: string;
  subcategories: string[];
  deliverablesNote: string;
  detailHref: string;
  detailCtaLabel: string;
  consultationHref: string;
  consultationCtaLabel: string;
  image: {
    src: string;
    mobileSrc?: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  imageDisclosure: string;
}

export interface SpatialExperiencesContent {
  sectionLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  disclosure: string;
  defaultSlug: string;
}

export interface MaterialAtelierCategory {
  id: string;
  slug: string;
  indexNumber: string;
  name: string;
  tactileClass: string;
  characteristics: string;
  application: string;
  finishTone: string;
  swatchHex: string;
  ratioClass: string;
  moodboardLayoutClass: string;
  tileImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  previewImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  detailPlate: {
    src: string;
    alt: string;
    width: number;
    height: number;
    label: string;
  };
}

export interface MaterialAtelierContent {
  sectionLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  disclosure: string;
  inspectHint: string;
  categories: MaterialAtelierCategory[];
}

export interface BeyondAestheticsPrinciple {
  id: string;
  number: string;
  title: string;
  summary: string;
  architecturalCue: string;
  blueprintZone: "axes" | "envelope" | "joinery" | "lighting";
}

export interface BeyondAestheticsContent {
  sectionLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  drawingTitle: string;
  drawingDisclosure: string;
  ctaLabel: string;
  ctaHref: string;
  studioImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  principles: BeyondAestheticsPrinciple[];
}

export interface ServicesClosingContent {
  sectionLabel: string;
  secondaryLabel: string;
  headingLine1: string;
  headingLine2: string;
  supportingCopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageCaption: string;
  desktopImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
  mobileImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
  };
}

export const SERVICES_ENTRANCE_CONTENT: ServicesEntranceContent = {
  eyebrow: "01 / OUR SERVICES",
  secondaryLabel: "Maheshwari Interiors · Hyderabad",
  headingLine1: "Spaces for every",
  headingLine2: "way of living.",
  supportingCopy:
    "Thoughtfully imagined interiors for the places we live, work and connect.",
  anchorLabel: "Explore services",
  anchorHref: "#spatial-experiences",
  coordinateLabel: "03 Disciplines · Design & Execution",
  imageCaption: "Conceptual architectural study — daylight across limewash plaster & honed travertine.",
  desktopImage: {
    src: "/images/editorial/hero-candidate-c-light-material-1344w.webp",
    alt: "Morning daylight grazing across limewash plaster walls, a honed travertine bench, and an oak doorway",
    width: 1344,
    height: 756,
    focalPoint: "46% 56%",
  },
  mobileImage: {
    src: "/images/editorial/hero-candidate-c-mobile-567w.webp",
    alt: "Morning daylight grazing across limewash plaster walls, a honed travertine bench, and an oak doorway",
    width: 567,
    height: 756,
    focalPoint: "42% 60%",
  },
};

export const SPATIAL_EXPERIENCES_HEADER: SpatialExperiencesContent = {
  sectionLabel: "02 / SPATIAL EXPERIENCES",
  secondaryLabel: "Three Core Disciplines",
  headingLine1: "Disciplines shaped",
  headingLine2: "around purpose.",
  supportingCopy:
    "Each environment demands its own proportion, material endurance, and spatial rhythm—from private homes to hospitality and focused workplaces.",
  disclosure: "Conceptual spatial studies — illustrating each service discipline.",
  defaultSlug: "residential",
};

const DISCIPLINE_EDITORIAL_META: Record<
  string,
  {
    displayNumber: string;
    tabLabel: string;
    headline: string;
    imageSrc: string;
    mobileSrc?: string;
    imageAlt: string;
    focalPoint: string;
  }
> = {
  residential: {
    displayNumber: "01",
    tabLabel: "Residential Interiors",
    headline: "Spaces to call home.",
    imageSrc: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
    imageAlt:
      "Serene residential living pavilion with mineral limewash plaster walls, linen sofa, and smoked oak console",
    focalPoint: "48% 55%",
  },
  commercial: {
    displayNumber: "02",
    tabLabel: "Commercial Interiors",
    headline: "Spaces that define brands.",
    imageSrc: "/images/catalogue/gallery-05-hospitality-lounge-1152w.webp",
    imageAlt:
      "Arched travertine commercial hospitality lounge framed by dark bronze fluted glass partitions",
    focalPoint: "50% 54%",
  },
  office: {
    displayNumber: "03",
    tabLabel: "Workplace Interiors",
    headline: "Spaces that inspire work.",
    imageSrc: "/images/catalogue/gallery-04-workspace-1152w.webp",
    mobileSrc: "/images/catalogue/gallery-04-workspace-mobile-576w.webp",
    imageAlt:
      "Contemporary workplace interior with warm solid oak desk, ergonomic seating, glass partition, and natural daylight",
    focalPoint: "50% 50%",
  },
};

/**
 * Maps verified repository ServiceItem records cleanly into Phase 6A exhibition
 * disciplines while preserving slug, scope, and consultation query contracts.
 */
export function buildSpatialDisciplines(
  services: ServiceItem[],
  mediaById: Map<string, MediaAsset>
): SpatialDisciplineEntry[] {
  return services.map((service, index) => {
    const meta = DISCIPLINE_EDITORIAL_META[service.slug];
    const fallbackMedia = mediaById.get(service.mediaId);
    const displayNumber = meta?.displayNumber ?? String(index + 1).padStart(2, "0");

    return {
      id: service.id,
      slug: service.slug,
      displayNumber,
      tabLabel: meta?.tabLabel ?? service.title,
      headline: meta?.headline ?? service.title,
      title: service.title,
      summary: service.shortDescription,
      detailedDescription: service.detailedDescription,
      subcategories: service.subcategories,
      deliverablesNote: service.deliverablesNote,
      detailHref: `/services/${service.slug}`,
      detailCtaLabel: `View ${meta?.tabLabel ?? service.title}`,
      consultationHref: service.consultationCtaHref,
      consultationCtaLabel: service.consultationCtaLabel,
      image: {
        src:
          meta?.imageSrc ??
          fallbackMedia?.src ??
          "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
        mobileSrc: meta?.mobileSrc,
        alt: meta?.imageAlt ?? fallbackMedia?.alt ?? service.title,
        width: fallbackMedia?.width ?? 1152,
        height: fallbackMedia?.height ?? 864,
        focalPoint: meta?.focalPoint ?? fallbackMedia?.focalPoint ?? "50% 50%",
      },
      imageDisclosure: "Conceptual spatial study — illustrative visual reference.",
    };
  });
}

export const MATERIAL_ATELIER_CONTENT: MaterialAtelierContent = {
  sectionLabel: "03 / THE MATERIAL ATELIER",
  secondaryLabel: "Material Inspiration · Conceptual Exploration",
  headingLine1: "Every detail",
  headingLine2: "has a purpose.",
  supportingCopy:
    "Materials shape how a space feels, functions and evolves.",
  disclosure:
    "Conceptual material studies presented for tactile exploration—specific finishes and availability are reviewed during design consultation.",
  inspectHint: "Inspect surface grain",
  categories: [
    {
      id: "mat-atelier-wood",
      slug: "natural-wood",
      indexNumber: "01",
      name: "Natural Wood",
      tactileClass: "Timber & Architectural Joinery",
      characteristics:
        "Warm quarter-sawn oak and smoked walnut veneers selected for continuous grain alignment, chamfered edges, and crisp shadow gaps.",
      application: "Bespoke wall panelling, wardrobes, pivot doors & dining joinery",
      finishTone: "Low-sheen matte oil & wire-brushed flutes",
      swatchHex: "#5B4634",
      ratioClass: "aspect-[3/4]",
      moodboardLayoutClass: "lg:col-span-4 lg:col-start-1 lg:mt-4",
      previewImage: {
        src: "/images/materials/material-02-timber-joinery-864w.webp",
        alt: "Warm natural oak and walnut joinery showing precision grain alignment, mitred edges, and recessed shadow gap",
        width: 864,
        height: 1152,
        focalPoint: "50% 48%",
      },
      detailPlate: {
        src: "/images/materials/detail-smoked-fluted-oak.webp",
        alt: "Vertical smoked fluted oak wall panelling under grazing daylight",
        width: 520,
        height: 520,
        label: "Fluted Oak Elevation",
      },
    },
    {
      id: "mat-atelier-stone",
      slug: "stone-travertine",
      indexNumber: "02",
      name: "Stone & Travertine",
      tactileClass: "Mineral Slabs & Monoliths",
      characteristics:
        "Open-pore honed travertine and calm limestone tones that soften daylight reflections and anchor islands, hearths, and plinths.",
      application: "Kitchen islands, feature walls, benches & bathroom vanities",
      finishTone: "Honed open-pore matte stone",
      swatchHex: "#C9BFB0",
      ratioClass: "aspect-[4/3]",
      moodboardLayoutClass: "lg:col-span-6 lg:col-start-6 lg:mt-0",
      previewImage: {
        src: "/images/materials/material-01-natural-stone-1152w.webp",
        alt: "Close-up of natural travertine stone surface with visible pores, warm ivory mineral tones, and honed curved edge",
        width: 1152,
        height: 864,
        focalPoint: "50% 50%",
      },
      detailPlate: {
        src: "/images/materials/detail-honed-travertine-plaster.webp",
        alt: "Honed travertine stone bench against troweled limewash plaster",
        width: 680,
        height: 510,
        label: "Honed Bench Study",
      },
    },
    {
      id: "mat-atelier-fabric",
      slug: "fabric-upholstery",
      indexNumber: "03",
      name: "Fabric & Upholstery",
      tactileClass: "Woven Linen & Wool Bouclé",
      characteristics:
        "Breathable heavyweight natural linen drapery layered over mineral-toned wool bouclé to introduce acoustic softness and everyday comfort.",
      application: "Sectional seating, tailored headboards, acoustic panels & drapery",
      finishTone: "Dry natural slub & textured weave",
      swatchHex: "#DED6C9",
      ratioClass: "aspect-[4/3]",
      moodboardLayoutClass: "lg:col-span-5 lg:col-start-2 lg:mt-8",
      previewImage: {
        src: "/images/materials/material-03-tactile-fabrics-1152w.webp",
        alt: "Heavyweight warm ivory woven linen drapery falling softly over mineral sand wool bouclé upholstery",
        width: 1152,
        height: 864,
        focalPoint: "50% 50%",
      },
      detailPlate: {
        src: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
        alt: "Linen upholstery applied within a sunlit residential living pavilion",
        width: 1152,
        height: 864,
        label: "Living Pavilion Seating",
      },
    },
    {
      id: "mat-atelier-glass",
      slug: "architectural-glass",
      indexNumber: "04",
      name: "Glass",
      tactileClass: "Fluted & Tinted Glazing",
      characteristics:
        "Reeded and bronze-tinted architectural glazing framed in slim dark profiles to borrow daylight while preserving privacy between zones.",
      application: "Room partitions, wardrobe doors, hospitality alcoves & studies",
      finishTone: "Vertical fluted glass & smoked bronze tint",
      swatchHex: "#6F6B60",
      ratioClass: "aspect-[3/4]",
      moodboardLayoutClass: "lg:col-span-4 lg:col-start-8 lg:-mt-6",
      tileImage: {
        src: "/images/materials/detail-fluted-bronze-glass.webp",
        alt: "Detail of fluted bronze-framed architectural glass profile beside honed stone",
        width: 380,
        height: 506,
        focalPoint: "50% 50%",
      },
      previewImage: {
        src: "/images/catalogue/gallery-05-hospitality-lounge-1152w.webp",
        alt: "Fluted bronze-framed glass partitions flanking an arched travertine lounge",
        width: 1152,
        height: 864,
        focalPoint: "22% 45%",
      },
      detailPlate: {
        src: "/images/materials/detail-fluted-bronze-glass.webp",
        alt: "Detail of fluted bronze-framed architectural glass profile beside honed stone",
        width: 380,
        height: 506,
        label: "Reeded Bronze Frame",
      },
    },
    {
      id: "mat-atelier-metal",
      slug: "metal-finishes",
      indexNumber: "05",
      name: "Metal Finishes",
      tactileClass: "Brushed Bronze & Anodized Trim",
      characteristics:
        "Restrained brushed bronze pulls, recessed shadow channels, and warm anodized hardware that patina quietly beside dark timber.",
      application: "Recessed cabinet pulls, architectural reveals, door hardware & lighting trims",
      finishTone: "Fine directional satin brush",
      swatchHex: "#4D463D",
      ratioClass: "aspect-[4/3]",
      moodboardLayoutClass: "lg:col-span-5 lg:col-start-1 lg:mt-6",
      previewImage: {
        src: "/images/materials/material-04-architectural-finishes-1152w.webp",
        alt: "Brushed bronze recessed hardware set cleanly into dark walnut cabinetry",
        width: 1152,
        height: 864,
        focalPoint: "50% 50%",
      },
      detailPlate: {
        src: "/images/materials/detail-recessed-plinth-lighting.webp",
        alt: "Warm architectural plinth lighting beneath dark fluted cabinetry and stone",
        width: 640,
        height: 480,
        label: "Recessed Plinth Detail",
      },
    },
    {
      id: "mat-atelier-surfaces",
      slug: "architectural-surfaces",
      indexNumber: "06",
      name: "Architectural Surfaces",
      tactileClass: "Mineral Limewash & Plaster",
      characteristics:
        "Hand-troweled mineral limewash and matte plaster walls that register subtle shifts in morning and twilight sun without synthetic glare.",
      application: "Primary interior envelopes, ceiling coves & seamless wall transitions",
      finishTone: "Breathable matte mineral trowel finish",
      swatchHex: "#E7E1D6",
      ratioClass: "aspect-[16/10]",
      moodboardLayoutClass: "lg:col-span-6 lg:col-start-6 lg:mt-4",
      previewImage: {
        src: "/images/editorial/hero-candidate-c-light-material-1344w.webp",
        alt: "Morning daylight grazing across hand-troweled limewash plaster walls and honed travertine bench",
        width: 1344,
        height: 756,
        focalPoint: "58% 45%",
      },
      detailPlate: {
        src: "/images/materials/detail-honed-travertine-plaster.webp",
        alt: "Close-up of matte mineral limewash plaster wall above travertine bench",
        width: 680,
        height: 510,
        label: "Daylight Surface Study",
      },
    },
  ],
};

export const BEYOND_AESTHETICS_CONTENT: BeyondAestheticsContent = {
  sectionLabel: "04 / BEYOND AESTHETICS",
  secondaryLabel: "Design Philosophy",
  headingLine1: "Beautiful is only",
  headingLine2: "the beginning.",
  supportingCopy:
    "Every interior begins as measured linework—testing circulation, daylight, joinery tolerances, and material honesty before a single wall is dressed.",
  drawingTitle: "From Line to Life · Conceptual Spatial Study",
  drawingDisclosure:
    "Conceptual architectural drawing and studio worktable study—illustrative design storytelling.",
  ctaLabel: "Explore our design process",
  ctaHref: "/process",
  studioImage: {
    src: "/images/studio/studio-practice-worktable-1152w.webp",
    alt: "Minimalist architectural design studio worktable with unrolled floor plans, natural travertine and walnut samples, linen swatches, and brass scale ruler",
    width: 1152,
    height: 864,
    focalPoint: "50% 54%",
  },
  principles: [
    {
      id: "principle-personalization",
      number: "01",
      title: "Personalization",
      summary:
        "Interiors shaped around individual preferences, daily routines, and how light moves through the spaces you inhabit.",
      architecturalCue: "Datum & Circulation Axes",
      blueprintZone: "axes",
    },
    {
      id: "principle-functionality",
      number: "02",
      title: "Functionality",
      summary:
        "Spatial planning that balances proportion, concealed storage, acoustic comfort, and effortless everyday movement.",
      architecturalCue: "Spatial Envelope & Thresholds",
      blueprintZone: "envelope",
    },
    {
      id: "principle-craftsmanship",
      number: "03",
      title: "Craftsmanship & Transparency",
      summary:
        "Clear communication around timber, stone, fabrics, and finishes—honouring joinery details and agreed budgets.",
      architecturalCue: "Millwork & Material Joinery",
      blueprintZone: "joinery",
    },
    {
      id: "principle-execution",
      number: "04",
      title: "Coordinated Execution & Support",
      summary:
        "Structured coordination from initial consultation and detailed quotation through site execution, handover, and post-installation care.",
      architecturalCue: "Lighting & Settled Spatial Resolution",
      blueprintZone: "lighting",
    },
  ],
};

export const SERVICES_CLOSING_CONTENT: ServicesClosingContent = {
  sectionLabel: "05 / YOUR SPACE, YOUR STORY",
  secondaryLabel: "Free Consultation · Hyderabad",
  headingLine1: "Every great space",
  headingLine2: "begins with a conversation.",
  supportingCopy:
    "Tell us how you imagine living, working or experiencing your space.",
  primaryCtaLabel: "Start a project",
  primaryCtaHref: "/consultation",
  secondaryCtaLabel: "Explore our designs",
  secondaryCtaHref: "/designs",
  imageCaption: "Conceptual twilight sanctuary study — illustrative visual reference.",
  desktopImage: {
    src: "/images/editorial/your-space-twilight-sanctuary-1344w.webp",
    alt: "Twilight sanctuary living room with dark charcoal oak millwork, warm niche lighting, and honed stone hearth",
    width: 1344,
    height: 756,
    focalPoint: "50% 55%",
  },
  mobileImage: {
    src: "/images/editorial/your-space-twilight-sanctuary-mobile-512w.webp",
    alt: "Twilight sanctuary living room with dark charcoal oak millwork, warm niche lighting, and honed stone hearth",
    width: 512,
    height: 683,
    focalPoint: "50% 52%",
  },
};
