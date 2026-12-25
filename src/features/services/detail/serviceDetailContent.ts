import type { ProcessStage, ServiceItem } from "@content/types";

export type ServiceSlug = "residential" | "commercial" | "office";

export interface EditorialPhotoSpec {
  src: string;
  mobileSrc?: string;
  alt: string;
  width: number;
  height: number;
  focalPoint: string;
  caption?: string;
  disclosure?: string;
}

export interface ServiceNavigationTarget {
  label: string;
  eyebrow: string;
  href: string;
}

export interface ResidentialDetailData {
  slug: "residential";
  creativeTitle: string;
  eyebrow: string;
  hero: {
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    anchorLabel: string;
    anchorHref: string;
    coordinateNote: string;
    image: EditorialPhotoSpec;
  };
  manifesto: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    primaryImage: EditorialPhotoSpec;
    secondaryImage: EditorialPhotoSpec;
  };
  spacesGallery: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    intro: string;
    disclosure: string;
    items: Array<{
      id: string;
      number: string;
      title: string;
      subtitle: string;
      href: string;
      linkLabel: string;
      image: EditorialPhotoSpec;
    }>;
  };
  detailsContactSheet: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    disclosure: string;
    frames: Array<{
      id: string;
      frameNumber: string;
      title: string;
      note: string;
      image: EditorialPhotoSpec;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    ctaHref: string;
  };
  closing: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: EditorialPhotoSpec;
    nextService: ServiceNavigationTarget;
  };
}

export interface CommercialDetailData {
  slug: "commercial";
  creativeTitle: string;
  eyebrow: string;
  hero: {
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    anchorLabel: string;
    anchorHref: string;
    metadataLabel: string;
    image: EditorialPhotoSpec;
  };
  atmosphere: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    statement: string;
    spreadImage: EditorialPhotoSpec;
    pillars: Array<{
      number: string;
      title: string;
      detail: string;
    }>;
  };
  environments: {
    eyebrow: string;
    heading: string;
    disclosure: string;
    items: Array<{
      id: string;
      number: string;
      title: string;
      description: string;
      typologyTag: string;
      image: EditorialPhotoSpec;
    }>;
  };
  materialCharacter: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    disclosure: string;
    studies: Array<{
      id: string;
      number: string;
      title: string;
      note: string;
      image: EditorialPhotoSpec;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    ctaHref: string;
    stageNotes: Record<string, string>;
  };
  closing: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: EditorialPhotoSpec;
    nextService: ServiceNavigationTarget;
  };
}

export interface WorkplaceDetailData {
  slug: "office";
  displayedName: string;
  creativeTitle: string;
  eyebrow: string;
  hero: {
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    anchorLabel: string;
    anchorHref: string;
    scopeTags: string[];
    primaryImage: EditorialPhotoSpec;
    insetImage: EditorialPhotoSpec;
  };
  manifesto: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    leadCopy: string;
    image: EditorialPhotoSpec;
    observations: Array<{
      number: string;
      title: string;
      summary: string;
    }>;
  };
  purposesGrid: {
    eyebrow: string;
    heading: string;
    disclosure: string;
    spaces: Array<{
      id: string;
      number: string;
      title: string;
      purpose: string;
      image: EditorialPhotoSpec;
    }>;
  };
  everydayArchitecture: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    diagramTitle: string;
    diagramDisclosure: string;
    zones: Array<{
      id: string;
      number: string;
      label: string;
      detail: string;
    }>;
    studies: Array<{
      id: string;
      label: string;
      note: string;
      image: EditorialPhotoSpec;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    ctaHref: string;
  };
  closing: {
    eyebrow: string;
    headingStart: string;
    headingItalic: string;
    supportingCopy: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: EditorialPhotoSpec;
    nextService: ServiceNavigationTarget;
  };
}

export const RESIDENTIAL_DETAIL_CONTENT: ResidentialDetailData = {
  slug: "residential",
  creativeTitle: "The Art of Living",
  eyebrow: "01 / RESIDENTIAL INTERIORS",
  hero: {
    headingStart: "The art of ",
    headingItalic: "living.",
    supportingCopy:
      "Thoughtfully considered spaces shaped around the way you live.",
    anchorLabel: "Explore residential approach",
    anchorHref: "#residential-manifesto",
    coordinateNote: "Apartments · 2BHK & 3BHK Homes · Villas · Independent Houses",
    image: {
      src: "/images/editorial/hero-candidate-b-perspective-1344w.webp",
      mobileSrc: "/images/editorial/hero-candidate-b-mobile-567w.webp",
      alt: "Sunlit contemporary residential living room with fluted natural oak panelling, limestone hearth, and sculpted linen sectional",
      width: 1344,
      height: 756,
      focalPoint: "50% 52%",
      caption: "Conceptual residential pavilion — warm oak joinery, limestone hearth, and daylight.",
      disclosure: "Conceptual residential study",
    },
  },
  manifesto: {
    eyebrow: "02 / PHILOSOPHY OF HOME",
    heading: "More than a place to live.",
    paragraphs: [
      "Thoughtfully designed homes begin with quiet observation—how morning light reaches the dining table, where family rituals gather, and how storage keeps daily life effortless.",
      "From compact 2BHK and 3BHK apartments to villas and independent houses, every proportion balances warmth, functionality, and personal expression.",
    ],
    primaryImage: {
      src: "/images/catalogue/gallery-03-courtyard-villa-1152w.webp",
      alt: "Travertine colonnade residential corridor opening onto a sunlit courtyard",
      width: 1152,
      height: 864,
      focalPoint: "52% 50%",
      caption: "Threshold circulation & courtyard light — conceptual residence study.",
    },
    secondaryImage: {
      src: "/images/editorial/philosophy-01-dining-threshold-1152w.webp",
      alt: "Sunlit travertine dining table and smoked oak chairs framed beside an interior portal",
      width: 1152,
      height: 864,
      focalPoint: "50% 50%",
      caption: "Everyday dining stillness.",
    },
  },
  spacesGallery: {
    eyebrow: "03 / SPACES WITHIN SPACES",
    headingStart: "Rooms composed for ",
    headingItalic: "everyday rhythm.",
    intro:
      "Each room holds its own calm atmosphere while speaking the same architectural language across the home.",
    disclosure: "Conceptual room studies — linked collections preview design possibilities.",
    items: [
      {
        id: "res-living",
        number: "01",
        title: "Living Spaces",
        subtitle: "Gathering rooms shaped by daylight, generous seating depth, and warm stone.",
        href: "/designs?room=living-rooms",
        linkLabel: "Explore Living Spaces",
        image: {
          src: "/images/catalogue/gallery-01-living-pavilion-1152w.webp",
          alt: "Serene living pavilion with mineral limewash plaster walls, linen sofa, and smoked oak console",
          width: 1152,
          height: 864,
          focalPoint: "48% 55%",
        },
      },
      {
        id: "res-bedrooms",
        number: "02",
        title: "Bedrooms",
        subtitle: "Restful retreats layered in matte mineral plaster, soft linen, and indirect cove light.",
        href: "/designs",
        linkLabel: "Explore Showroom",
        image: {
          src: "/images/catalogue/gallery-03-sage-bedroom-1152w.webp",
          mobileSrc: "/images/catalogue/gallery-03-sage-bedroom-mobile-576w.webp",
          alt: "Contemporary bedroom with matte muted sage mineral plaster accent wall and walnut headboard",
          width: 1152,
          height: 864,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "res-kitchens",
        number: "03",
        title: "Modular Kitchens",
        subtitle: "Monolithic stone islands, concealed tall cabinetry, and durable daily ergonomics.",
        href: "/designs?room=modular-kitchens",
        linkLabel: "Explore Kitchens",
        image: {
          src: "/images/catalogue/gallery-02-monolith-kitchen-1152w.webp",
          alt: "Monolithic honed stone kitchen island with dark fluted oak tall cabinetry",
          width: 1152,
          height: 864,
          focalPoint: "42% 55%",
        },
      },
      {
        id: "res-dining",
        number: "04",
        title: "Dining Spaces",
        subtitle: "Sculpted solid walnut tables and warm pendant light welcoming shared meals.",
        href: "/designs",
        linkLabel: "Explore Showroom",
        image: {
          src: "/images/catalogue/gallery-05-dining-1152w.webp",
          mobileSrc: "/images/catalogue/gallery-05-dining-mobile-576w.webp",
          alt: "Residential dining room with solid walnut table, bouclé dining chairs, and linear pendant light",
          width: 1152,
          height: 864,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "res-wardrobes",
        number: "05",
        title: "Storage & Wardrobes",
        subtitle: "Full-height dressing systems uniting smoked timber, fluted glass, and recessed LEDs.",
        href: "/designs?room=wardrobes",
        linkLabel: "Explore Wardrobes",
        image: {
          src: "/images/catalogue/room-06-walkin-wardrobe-1152w.webp",
          mobileSrc: "/images/catalogue/room-06-walkin-wardrobe-mobile-576w.webp",
          alt: "Bespoke walk-in wardrobe with smoked oak cabinetry and fluted bronze glass doors",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "res-complete",
        number: "06",
        title: "Complete Residential Environments",
        subtitle: "From sculpted pivot entrance doors to acoustic media rooms, unified under one vision.",
        href: "/designs?room=entrance-doors",
        linkLabel: "Explore Main Doors",
        image: {
          src: "/images/editorial/hero-candidate-a-threshold-1344w.webp",
          mobileSrc: "/images/editorial/hero-candidate-a-mobile-567w.webp",
          alt: "Symmetrical honed travertine archways framing a sunlit contemporary residence",
          width: 1344,
          height: 756,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  detailsContactSheet: {
    eyebrow: "04 / THE DETAILS OF HOME",
    headingStart: "Comfort is in ",
    headingItalic: "the details.",
    supportingCopy:
      "Intimate craftsmanship lives in the surfaces touched every morning—joinery reveals, woven linen, honed stone, and warm indirect light.",
    disclosure: "Conceptual detail studies — curated photographic contact sheet.",
    frames: [
      {
        id: "det-timber",
        frameNumber: "FRAME 01",
        title: "Timber Joinery",
        note: "Precision finger-jointed oak and walnut mitres.",
        image: {
          src: "/images/materials/material-02-timber-joinery-864w.webp",
          alt: "Natural oak and walnut joinery showing precision-cut grain alignment and recessed shadow gap",
          width: 864,
          height: 1152,
          focalPoint: "50% 48%",
        },
      },
      {
        id: "det-upholstery",
        frameNumber: "FRAME 02",
        title: "Soft Upholstery",
        note: "Heavyweight woven linen layered over tactile bouclé.",
        image: {
          src: "/images/materials/material-03-tactile-fabrics-1152w.webp",
          alt: "Warm ivory woven linen drapery falling softly over mineral sand wool bouclé upholstery",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "det-stone",
        frameNumber: "FRAME 03",
        title: "Natural Stone",
        note: "Open-pore honed travertine with soft chamfered edges.",
        image: {
          src: "/images/materials/material-01-natural-stone-1152w.webp",
          alt: "Close-up of sculpted natural travertine stone surface with visible pores and honed edge",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "det-lighting",
        frameNumber: "FRAME 04",
        title: "Architectural Lighting",
        note: "Warm low-glare plinth and cove illumination.",
        image: {
          src: "/images/materials/detail-recessed-plinth-lighting.webp",
          alt: "Warm indirect architectural plinth lighting under monolithic honed stone",
          width: 640,
          height: 480,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "det-finishes",
        frameNumber: "FRAME 05",
        title: "Hardware & Finishes",
        note: "Brushed bronze pulls recessed cleanly into dark timber.",
        image: {
          src: "/images/materials/material-04-architectural-finishes-1152w.webp",
          alt: "Brushed bronze hardware recessed cleanly into dark walnut cabinetry",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  process: {
    eyebrow: "05 / FROM IMAGINATION TO HOME",
    heading: "A calm path from conversation to handover.",
    intro:
      "Every residential project moves through four transparent stages—aligning scope, palette, quotation, and coordinated site execution.",
    ctaLabel: "View full design process",
    ctaHref: "/process",
  },
  closing: {
    eyebrow: "06 / YOUR NEXT CHAPTER",
    headingStart: "Make room for the ",
    headingItalic: "life you imagine.",
    supportingCopy:
      "Share your floor plan, aspirations, and daily routines during a complimentary residential design consultation.",
    primaryCtaLabel: "Discuss your home",
    primaryCtaHref: "/consultation?service=residential",
    secondaryCtaLabel: "Explore residential inspiration",
    secondaryCtaHref: "/designs?room=living-rooms",
    image: {
      src: "/images/editorial/your-space-twilight-sanctuary-1344w.webp",
      mobileSrc: "/images/editorial/your-space-twilight-sanctuary-mobile-512w.webp",
      alt: "Twilight sanctuary living room with dark charcoal oak millwork, warm niche lighting, and honed hearth",
      width: 1344,
      height: 756,
      focalPoint: "50% 55%",
      caption: "Conceptual twilight residence study.",
    },
    nextService: {
      eyebrow: "Next Discipline · 02",
      label: "Commercial Interiors",
      href: "/services/commercial",
    },
  },
};

export const COMMERCIAL_DETAIL_CONTENT: CommercialDetailData = {
  slug: "commercial",
  creativeTitle: "Spaces with Identity",
  eyebrow: "01 / COMMERCIAL INTERIORS",
  hero: {
    headingStart: "Spaces with ",
    headingItalic: "identity.",
    supportingCopy:
      "Distinctive environments that bring a brand's character into physical space.",
    anchorLabel: "Explore commercial atmosphere",
    anchorHref: "#commercial-atmosphere",
    metadataLabel: "Hotels · Restaurants · Retail Stores · Convention Centres",
    image: {
      src: "/images/services/service-commercial-hero-1344w.webp",
      mobileSrc: "/images/services/service-commercial-hero-mobile-576w.webp",
      alt: "Dusk-lit luxury hotel lobby pavilion with monolithic honed travertine reception counter, fluted limestone columns, and warm bronze cove lighting",
      width: 1344,
      height: 756,
      focalPoint: "50% 54%",
      caption: "Conceptual commercial hospitality pavilion.",
    },
  },
  atmosphere: {
    eyebrow: "02 / THE EXPERIENCE OF A BRAND",
    headingStart: "Identity becomes ",
    headingItalic: "atmosphere.",
    statement:
      "Every commercial interior translates a brand's character into light, surface durability, acoustic composure, and intuitive guest movement.",
    spreadImage: {
      src: "/images/catalogue/gallery-05-hospitality-lounge-1152w.webp",
      alt: "Arched stone hospitality lounge framed by dark bronze fluted glass partitions",
      width: 1152,
      height: 864,
      focalPoint: "50% 54%",
      caption: "Conceptual hospitality lounge — arched travertine thresholds and bronze glazing.",
    },
    pillars: [
      {
        number: "01",
        title: "Spatial Identity",
        detail: "Architectural geometry and material restraint that express a brand without noisy signage.",
      },
      {
        number: "02",
        title: "Customer Experience",
        detail: "Intuitive arrival thresholds, welcoming seating rhythm, and calm acoustic buffering.",
      },
      {
        number: "03",
        title: "Material Choices",
        detail: "Hard-wearing natural stones, smoked timber veneers, and patinated metals suited to high traffic.",
      },
      {
        number: "04",
        title: "Architectural Lighting",
        detail: "Layered 2700K indirect coves and focused accents shifting smoothly from day to evening.",
      },
      {
        number: "05",
        title: "Functional Movement",
        detail: "Clear sightlines and service circulation balancing front-of-house poise with staff efficiency.",
      },
    ],
  },
  environments: {
    eyebrow: "03 / ENVIRONMENTS WITH PURPOSE",
    heading: "Commercial typologies shaped for character and endurance.",
    disclosure: "Conceptual commercial studies across Maheshwari Interiors' four commercial environments.",
    items: [
      {
        id: "comm-hotels",
        number: "01",
        title: "Hotels & Hospitality",
        typologyTag: "Arrival Lobbies & Guest Lounges",
        description:
          "Monumental stone thresholds, tactile lounge clusters, and calm evening illumination that establish immediate poise from the moment guests step inside.",
        image: {
          src: "/images/services/service-commercial-hero-1344w.webp",
          alt: "Luxury hotel lobby reception counter in honed travertine with fluted stone columns",
          width: 1344,
          height: 756,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "comm-restaurants",
        number: "02",
        title: "Restaurants & Dining",
        typologyTag: "Banquettes, Lighting & Acoustic Warmth",
        description:
          "Tailored banquette millwork, honed travertine tables, and low-glare linear pendants calibrated to foster intimacy and effortless table service.",
        image: {
          src: "/images/services/service-commercial-restaurant-1152w.webp",
          alt: "Contemporary fine-dining restaurant with smoked walnut banquette, travertine tables, and bronze pendant",
          width: 1152,
          height: 864,
          focalPoint: "50% 55%",
        },
      },
      {
        id: "comm-retail",
        number: "03",
        title: "Retail Spaces",
        typologyTag: "Display Plinths & Gallery Vitrines",
        description:
          "Gallery-paced limestone display plinths, bronze-framed fluted glass vitrines, and disciplined circulation framing merchandise as curated craft.",
        image: {
          src: "/images/services/service-commercial-retail-1152w.webp",
          alt: "Minimalist luxury retail flagship gallery with monolithic limestone display plinths and bronze glass vitrines",
          width: 1152,
          height: 864,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "comm-convention",
        number: "04",
        title: "Convention & Gathering Environments",
        typologyTag: "Acoustic Lounges & Reception Halls",
        description:
          "Large-scale gathering environments combining acoustic wall paneling, clear spatial zoning, and durable architectural finishes for sustained public use.",
        image: {
          src: "/images/catalogue/showroom-home-theatres-02-charcoal-lounge-1152w.webp",
          mobileSrc: "/images/catalogue/showroom-home-theatres-02-charcoal-lounge-mobile-576w.webp",
          alt: "Contemporary charcoal acoustic lounge with recessed ceiling lighting and bouclé seating",
          width: 1152,
          height: 864,
          focalPoint: "50% 55%",
        },
      },
    ],
  },
  materialCharacter: {
    eyebrow: "04 / MATERIAL, LIGHT AND CHARACTER",
    headingStart: "Character is ",
    headingItalic: "constructed.",
    supportingCopy:
      "Commercial permanence relies on how light grazes real materials—dark timber portals, reeded bronze glazing, and recessed architectural luminance.",
    disclosure: "Conceptual commercial material & detail studies.",
    studies: [
      {
        id: "comm-det-portal",
        number: "01",
        title: "Monumental Entry Portals",
        note: "Solid dark walnut pivot thresholds framed in travertine surrounds.",
        image: {
          src: "/images/catalogue/showroom-main-doors-01-walnut-pivot-1152w.webp",
          alt: "Sculptural wide solid dark walnut pivot entrance door framed in honed travertine",
          width: 1152,
          height: 864,
          focalPoint: "46% 52%",
        },
      },
      {
        id: "comm-det-glass",
        number: "02",
        title: "Fluted Bronze Glazing",
        note: "Reeded architectural glass partitioning light and privacy.",
        image: {
          src: "/images/materials/detail-fluted-bronze-glass.webp",
          alt: "Detail of fluted bronze-framed architectural glass profile beside honed stone",
          width: 380,
          height: 506,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "comm-det-lighting",
        number: "03",
        title: "Architectural Plinth Luminance",
        note: "Recessed indirect lighting washing monolithic stone floors.",
        image: {
          src: "/images/materials/detail-recessed-plinth-lighting.webp",
          alt: "Warm indirect architectural plinth lighting under monolithic honed stone",
          width: 640,
          height: 480,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "comm-det-metal",
        number: "04",
        title: "Bespoke Metal & Timber Joinery",
        note: "Brushed bronze hardware integrated into dark smoked cabinetry.",
        image: {
          src: "/images/materials/material-04-architectural-finishes-1152w.webp",
          alt: "Brushed bronze hardware recessed cleanly into dark walnut cabinetry",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  process: {
    eyebrow: "05 / DESIGN WITH INTENTION",
    heading: "Structured coordination for hospitality, dining, and retail environments.",
    intro:
      "Every commercial commission follows four clear stages aligned with operational needs, spatial flow, and agreed commercial scope.",
    ctaLabel: "Review our full process",
    ctaHref: "/process",
    stageNotes: {
      "stage-connect":
        "Discuss your commercial environment, brand identity, guest flow, and spatial requirements through a free initial consultation.",
      "stage-design-quote":
        "Develop the spatial concept, colour palette, and durable material direction alongside a detailed quotation before work commences.",
      "stage-execute":
        "Coordinate installation and on-site execution of the agreed commercial design with clear milestone communication.",
      "stage-handover":
        "Complete quality checks, hand over the finished commercial space, and provide post-installation support per agreed terms.",
    },
  },
  closing: {
    eyebrow: "06 / BUILD SOMETHING DISTINCTIVE",
    headingStart: "Give your brand ",
    headingItalic: "a space of its own.",
    supportingCopy:
      "Start a conversation around your hotel, restaurant, retail store, or commercial venue in Hyderabad.",
    primaryCtaLabel: "Discuss your commercial project",
    primaryCtaHref: "/consultation?service=commercial",
    secondaryCtaLabel: "Explore our work",
    secondaryCtaHref: "/projects",
    image: {
      src: "/images/services/service-commercial-restaurant-1152w.webp",
      alt: "Warm evening restaurant interior with walnut banquettes and honed travertine tables",
      width: 1152,
      height: 864,
      focalPoint: "50% 55%",
      caption: "Conceptual commercial hospitality study.",
    },
    nextService: {
      eyebrow: "Next Discipline · 03",
      label: "Workplace Interiors",
      href: "/services/office",
    },
  },
};

export const WORKPLACE_DETAIL_CONTENT: WorkplaceDetailData = {
  slug: "office",
  displayedName: "Workplace Interiors",
  creativeTitle: "Designed Around People",
  eyebrow: "01 / WORKPLACE INTERIORS",
  hero: {
    headingStart: "Designed around ",
    headingItalic: "people.",
    supportingCopy:
      "Considered workplaces that balance focus, collaboration and everyday comfort.",
    anchorLabel: "Explore workplace planning",
    anchorHref: "#workplace-manifesto",
    scopeTags: ["Conference Halls", "Working Spaces", "Office Desk Spaces"],
    primaryImage: {
      src: "/images/services/service-workplace-hero-1344w.webp",
      mobileSrc: "/images/services/service-workplace-hero-mobile-576w.webp",
      alt: "Daylight-filled contemporary open-plan office studio with solid oak collaborative worktables, charcoal task chairs, and fluted glass meeting room partitions",
      width: 1344,
      height: 756,
      focalPoint: "50% 52%",
      caption: "Conceptual open-plan architectural studio — natural daylight and timber worktables.",
    },
    insetImage: {
      src: "/images/services/service-workplace-collaborative-1152w.webp",
      alt: "Contemporary office reception threshold and collaborative lounge with travertine desk and glass studio bay",
      width: 1152,
      height: 864,
      focalPoint: "50% 52%",
      caption: "Reception & glass studio bay.",
    },
  },
  manifesto: {
    eyebrow: "02 / A BETTER WAY TO WORK",
    headingStart: "Space shapes the ",
    headingItalic: "working day.",
    leadCopy:
      "A thoughtful workplace responds to how teams actually move between quiet concentration, formal meetings, and informal exchange—without visual clutter.",
    image: {
      src: "/images/services/service-workplace-collaborative-1152w.webp",
      alt: "Contemporary office collaborative lounge and reception threshold bathed in morning daylight",
      width: 1152,
      height: 864,
      focalPoint: "50% 52%",
      caption: "Conceptual workplace reception & collaborative lounge.",
    },
    observations: [
      {
        number: "01",
        title: "Focus",
        summary:
          "Calibrated desk zoning, glare-controlled daylight, and acoustic separation supporting uninterrupted individual work.",
      },
      {
        number: "02",
        title: "Collaboration",
        summary:
          "Shared oak worktables and transparent meeting bays positioned cleanly along primary circulation paths.",
      },
      {
        number: "03",
        title: "Comfort",
        summary:
          "Ergonomic seating geometry, breathable textiles, and warm timber tones that soften long studio hours.",
      },
      {
        number: "04",
        title: "Movement",
        summary:
          "Legible corridors linking reception thresholds, team desks, and conference halls with zero spatial bottlenecks.",
      },
      {
        number: "05",
        title: "Adaptability",
        summary:
          "Modular storage walls and glazed partitions planned to accommodate evolving team workflows.",
      },
    ],
  },
  purposesGrid: {
    eyebrow: "03 / DIFFERENT SPACES, DIFFERENT PURPOSES",
    heading: "Structured environments for every mode of work.",
    disclosure: "Conceptual workplace studies aligned with Maheshwari Interiors' office scope.",
    spaces: [
      {
        id: "wp-open",
        number: "01",
        title: "Open Working Spaces",
        purpose:
          "Daylit collaborative desk tables, acoustic ceiling baffles, and shared material libraries.",
        image: {
          src: "/images/services/service-workplace-hero-1344w.webp",
          alt: "Open-plan contemporary office studio with solid oak worktables and glass meeting rooms",
          width: 1344,
          height: 756,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "wp-conference",
        number: "02",
        title: "Conference Halls",
        purpose:
          "Sculpted walnut boardroom tables, fluted acoustic timber walls, and sheer daylight control.",
        image: {
          src: "/images/services/service-workplace-conference-1152w.webp",
          alt: "Executive conference room with sculpted American walnut table and fluted oak acoustic paneling",
          width: 1152,
          height: 864,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "wp-desks",
        number: "03",
        title: "Focused Desk Zones",
        purpose:
          "Quiet timber-lined private offices and executive workstations with integrated shelving.",
        image: {
          src: "/images/catalogue/gallery-04-workspace-1152w.webp",
          mobileSrc: "/images/catalogue/gallery-04-workspace-mobile-576w.webp",
          alt: "Contemporary private office desk zone with warm oak shelving and glass partition",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "wp-reception",
        number: "04",
        title: "Reception & Collaborative Lounges",
        purpose:
          "Monolithic travertine welcome counters paired with soft modular seating for informal reviews.",
        image: {
          src: "/images/services/service-workplace-collaborative-1152w.webp",
          alt: "Minimalist office reception counter in travertine beside modular oatmeal-linen lounge seating",
          width: 1152,
          height: 864,
          focalPoint: "50% 52%",
        },
      },
      {
        id: "wp-thresholds",
        number: "05",
        title: "Acoustic & Partition Thresholds",
        purpose:
          "Fluted oak wall systems and slim metal-framed glazing defining quiet zones without losing light.",
        image: {
          src: "/images/catalogue/showroom-main-doors-02-fluted-oak-1152w.webp",
          mobileSrc: "/images/catalogue/showroom-main-doors-02-fluted-oak-mobile-576w.webp",
          alt: "Vertical fluted natural oak architectural entrance door with dark bronze reveal",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  everydayArchitecture: {
    eyebrow: "04 / THE ARCHITECTURE OF EVERYDAY WORK",
    headingStart: "Clarity in structure, ",
    headingItalic: "calm in execution.",
    supportingCopy:
      "Rational spatial organization pairs clear acoustic zoning with durable timber, mineral surfaces, and low-glare overhead lighting.",
    diagramTitle: "Conceptual Workplace Zoning Diagram",
    diagramDisclosure:
      "Conceptual spatial organization diagram — illustrative only (not an engineering or measured project drawing).",
    zones: [
      {
        id: "zone-focus",
        number: "01",
        label: "Daylight Perimeter & Focus Desks",
        detail: "Individual workstations oriented along natural daylight edges.",
      },
      {
        id: "zone-collab",
        number: "02",
        label: "Central Collaborative Spine",
        detail: "Shared studio tables and reception flow connecting teams.",
      },
      {
        id: "zone-conf",
        number: "03",
        label: "Glazed Acoustic Conference Bay",
        detail: "Fluted timber and framed glass partitions containing meeting sound.",
      },
      {
        id: "zone-storage",
        number: "04",
        label: "Integrated Wall Millwork",
        detail: "Concealed cabinetry and brushed metal hardware keeping surfaces clear.",
      },
    ],
    studies: [
      {
        id: "wp-study-oak",
        label: "Acoustic Fluted Oak",
        note: "Vertical timber slats moderating ambient studio reverberation.",
        image: {
          src: "/images/materials/detail-smoked-fluted-oak.webp",
          alt: "Vertical smoked fluted oak wall panelling under grazing daylight",
          width: 520,
          height: 520,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "wp-study-glass",
        label: "Glazed Partitions",
        note: "Slim bronze-framed reeded glazing sharing light across meeting bays.",
        image: {
          src: "/images/materials/detail-fluted-bronze-glass.webp",
          alt: "Fluted bronze-framed architectural glass partition beside honed stone",
          width: 380,
          height: 506,
          focalPoint: "50% 50%",
        },
      },
      {
        id: "wp-study-finish",
        label: "Durable Joinery Hardware",
        note: "Recessed satin bronze pulls engineered for daily workplace touchpoints.",
        image: {
          src: "/images/materials/material-04-architectural-finishes-1152w.webp",
          alt: "Brushed bronze hardware recessed cleanly into dark walnut cabinetry",
          width: 1152,
          height: 864,
          focalPoint: "50% 50%",
        },
      },
    ],
  },
  process: {
    eyebrow: "05 / FROM CONCEPT TO WORKPLACE",
    heading: "A structured workflow built around practical office delivery.",
    intro:
      "Each workplace engagement follows Maheshwari Interiors' four verified stages—from initial space walkthrough through coordinated site handover.",
    ctaLabel: "Explore our process",
    ctaHref: "/process",
  },
  closing: {
    eyebrow: "06 / THE NEXT WORKING ENVIRONMENT",
    headingStart: "Make space for ",
    headingItalic: "better ways of working.",
    supportingCopy:
      "Tell us about your team size, meeting zones, and office space in Hyderabad.",
    primaryCtaLabel: "Discuss your workplace",
    primaryCtaHref: "/consultation?service=office",
    secondaryCtaLabel: "Explore our designs",
    secondaryCtaHref: "/designs",
    image: {
      src: "/images/services/service-workplace-hero-1344w.webp",
      mobileSrc: "/images/services/service-workplace-hero-mobile-576w.webp",
      alt: "Contemporary daylight-filled open-plan office studio with solid oak worktables",
      width: 1344,
      height: 756,
      focalPoint: "50% 52%",
      caption: "Conceptual open-plan workplace study.",
    },
    nextService: {
      eyebrow: "Next Discipline · 01",
      label: "Residential Interiors",
      href: "/services/residential",
    },
  },
};

export function getServiceDetailExperienceMeta(slug: string) {
  if (slug === "residential") {
    return {
      creativeTitle: RESIDENTIAL_DETAIL_CONTENT.creativeTitle,
      heroImage: RESIDENTIAL_DETAIL_CONTENT.hero.image.src,
    };
  }
  if (slug === "commercial") {
    return {
      creativeTitle: COMMERCIAL_DETAIL_CONTENT.creativeTitle,
      heroImage: COMMERCIAL_DETAIL_CONTENT.hero.image.src,
    };
  }
  if (slug === "office") {
    return {
      creativeTitle: WORKPLACE_DETAIL_CONTENT.creativeTitle,
      heroImage: WORKPLACE_DETAIL_CONTENT.hero.primaryImage.src,
    };
  }
  return null;
}

export function normalizeProcessStages(
  stages: ProcessStage[],
  overrides?: Record<string, string>
): ProcessStage[] {
  return stages.map((stage) => ({
    ...stage,
    summary: overrides?.[stage.id] ?? stage.summary,
  }));
}

export function isSupportedServiceSlug(service: ServiceItem): service is ServiceItem & {
  slug: ServiceSlug;
} {
  return (
    service.slug === "residential" ||
    service.slug === "commercial" ||
    service.slug === "office"
  );
}
