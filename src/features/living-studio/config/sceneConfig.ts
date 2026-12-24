export type DevInspectionPresetId =
  | "entrance"
  | "living"
  | "dining"
  | "details"
  | "overview"
  | "top-down"
  | "hero-furniture"
  | "material-sample";

export interface InspectionPreset {
  id: DevInspectionPresetId;
  label: string;
  zone: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  hideCeiling?: boolean;
}

export const PAVILION_DIMENSIONS = {
  width: 11.5, // X: -5.75 to +5.75
  depth: 8.5, // Z: -4.25 to +4.25
  height: 3.2, // Y: 0.0 to 3.2
  wallThickness: 0.24,
  halfWidth: 5.75,
  halfDepth: 4.25,
} as const;

export const STUDIO_PERFORMANCE_BUDGET = {
  targetTransferBytes: 3_800_000,
  maxTransferBytes: 4_500_000,
  maxTriangles: 85_000,
  maxDrawCalls: 45,
  desktopDprCap: 1.75,
  mobileDprCap: 1.35,
} as const;

export const DRACO_DECODER_PATH = "/draco/";

export const STUDIO_RUNTIME_ASSETS = {
  environmentHdr: "/living-studio/environments/glasshouse_interior_1k.hdr",
  models: {
    armChair: "/living-studio/models/mid-century-lounge-chair.glb",
    coffeeTable: "/living-studio/models/modern-coffee-table-01.glb",
    woodenCabinet: "/living-studio/models/modern-wooden-cabinet.glb",
    diningChair: "/living-studio/models/dining-chair-02.glb",
    pendantLamp: "/living-studio/models/modern-ceiling-lamp-01.glb",
    ceramicVase: "/living-studio/models/ceramic-vase-02.glb",
    pottedPlant: "/living-studio/models/potted-plant-02.glb",
    courtyardTree: "/living-studio/models/courtyard-pachira-01.glb",
    courtyardShrub: "/living-studio/models/courtyard-shrub-02.glb",
  },
  textures: {
    travertine: {
      color: "/living-studio/textures/travertine-honed-color.webp",
      normal: "/living-studio/textures/travertine-honed-normal.webp",
      roughness: "/living-studio/textures/travertine-honed-roughness.webp",
    },
    travertineWall: {
      color: "/living-studio/textures/travertine-wall-color.webp",
      normal: "/living-studio/textures/travertine-wall-normal.webp",
      roughness: "/living-studio/textures/travertine-wall-roughness.webp",
    },
    plaster: {
      color: "/living-studio/textures/mineral-plaster-color.webp",
      normal: "/living-studio/textures/mineral-plaster-normal.webp",
      roughness: "/living-studio/textures/mineral-plaster-roughness.webp",
    },
    naturalOak: {
      color: "/living-studio/textures/natural-oak-color.webp",
      normal: "/living-studio/textures/natural-oak-normal.webp",
      roughness: "/living-studio/textures/natural-oak-roughness.webp",
    },
    smokedWalnut: {
      color: "/living-studio/textures/smoked-walnut-color.webp",
      normal: "/living-studio/textures/smoked-walnut-normal.webp",
      roughness: "/living-studio/textures/smoked-walnut-roughness.webp",
    },
    oatmealLinen: {
      color: "/living-studio/textures/oatmeal-linen-color.webp",
      normal: "/living-studio/textures/oatmeal-linen-normal.webp",
      roughness: "/living-studio/textures/oatmeal-linen-roughness.webp",
    },
  },
} as const;

/**
 * Development-only architectural inspection viewpoints (never exposed in customer UX).
 * Used in Phase 5B.1 to inspect geometry grounding, light response, and zone flow.
 */
export const DEV_INSPECTION_PRESETS: InspectionPreset[] = [
  {
    id: "entrance",
    label: "Zone 01 · Entrance",
    zone: "Architectural Entrance & Walnut Pivot Portal",
    position: [-0.95, 1.48, 1.25],
    target: [-3.25, 1.38, 4.18],
    fov: 46,
  },
  {
    id: "living",
    label: "Zone 02 · Living",
    zone: "Open-Plan Living Pavilion",
    position: [-2.65, 1.48, 2.55],
    target: [1.15, 0.92, -0.45],
    fov: 44,
  },
  {
    id: "dining",
    label: "Zone 03 · Dining",
    zone: "Dining Transition & Pendant Axis",
    position: [0.95, 1.50, 0.70],
    target: [-2.85, 1.15, -2.55],
    fov: 42,
  },
  {
    id: "details",
    label: "Zone 04 · Details",
    zone: "Fluted Walnut Joinery & Travertine Plinth",
    position: [2.15, 1.42, -0.45],
    target: [5.35, 1.15, -0.45],
    fov: 40,
  },
  {
    id: "overview",
    label: "Spatial Overview",
    zone: "Full Conceptual Pavilion Diagonal",
    position: [4.25, 1.88, -3.15],
    target: [-1.40, 0.90, 0.70],
    fov: 48,
  },
  {
    id: "top-down",
    label: "Top-Down Plan",
    zone: "Architectural Circulation & Footprint Audit",
    position: [0.0, 14.8, 0.01],
    target: [0.0, 0.0, 0.0],
    fov: 52,
    hideCeiling: true,
  },
  {
    id: "hero-furniture",
    label: "Hero Furniture",
    zone: "Sofa, Coffee Table, Lounge Chair & Fluted Cabinet",
    position: [-0.65, 1.24, 2.75],
    target: [0.35, 0.58, 0.85],
    fov: 44,
  },
  {
    id: "material-sample",
    label: "Material Sample",
    zone: "Travertine, Smoked Walnut, Plaster & Concealed Cove",
    position: [2.85, 1.32, 0.95],
    target: [5.40, 1.15, -0.20],
    fov: 34,
  },
];

export const INITIAL_STUDIO_CAMERA = {
  position: [-2.88, 1.54, 5.62] as [number, number, number],
  target: [-1.85, 1.22, -0.55] as [number, number, number],
  fov: 48,
};

export interface StudioGuidedStop {
  id: string;
  stepNumber: string;
  label: string;
  zoneLabel: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
  mobilePosition?: [number, number, number];
  mobileTarget?: [number, number, number];
  fovDesktop: number;
  fovMobile: number;
  transitionSeconds: number;
  fallbackImageSrc: string;
  hotspotIds: string[];
}

export interface StudioHotspotItem {
  id: string;
  title: string;
  category: string;
  detail: string;
  anchor: [number, number, number];
  stopId: string;
  photoSrc: string;
  photoAlt: string;
  relatedDesignSlug?: string;
}

export const GUIDED_CAMERA_STOPS: StudioGuidedStop[] = [
  {
    id: "stop-entrance",
    stepNumber: "01",
    label: "Architectural Entrance",
    zoneLabel: "Zone 01 · Arrival Threshold",
    description:
      "Walnut pivot door and honed travertine jambs opening onto the living pavilion.",
    position: [-2.88, 1.54, 5.62],
    target: [-1.85, 1.22, -0.55],
    mobilePosition: [-3.02, 1.54, 5.45],
    mobileTarget: [-2.05, 1.20, -0.80],
    fovDesktop: 48,
    fovMobile: 58,
    transitionSeconds: 1.5,
    fallbackImageSrc: "/images/studio/atelier-studio-01-entrance-1344w.webp",
    hotspotIds: ["hotspot-walnut-joinery", "hotspot-travertine-floor"],
  },
  {
    id: "stop-living",
    stepNumber: "02",
    label: "Living Pavilion",
    zoneLabel: "Zone 02 · Open Residence",
    description:
      "Tailored oatmeal-linen seating framed by travertine stonework and garden views.",
    position: [-3.25, 1.50, 2.75],
    target: [1.15, 0.98, -0.85],
    mobilePosition: [-3.45, 1.56, 2.95],
    mobileTarget: [0.65, 0.90, -0.25],
    fovDesktop: 44,
    fovMobile: 56,
    transitionSeconds: 1.55,
    fallbackImageSrc: "/images/studio/atelier-studio-02-living-1344w.webp",
    hotspotIds: ["hotspot-travertine-floor", "hotspot-linen-upholstery", "hotspot-glass-profiles"],
  },
  {
    id: "stop-seating",
    stepNumber: "03",
    label: "Material Experience",
    zoneLabel: "Zone 02 · Tactile Craft",
    description:
      "Soft linen upholstery, ashlar honed travertine pavers, and oak table detail.",
    position: [1.05, 1.06, 2.52],
    target: [-0.52, 0.50, 0.72],
    mobilePosition: [1.28, 1.18, 2.75],
    mobileTarget: [-0.55, 0.48, 0.75],
    fovDesktop: 38,
    fovMobile: 50,
    transitionSeconds: 1.4,
    fallbackImageSrc: "/images/materials/material-03-tactile-fabrics-1152w.webp",
    hotspotIds: ["hotspot-linen-upholstery", "hotspot-travertine-floor"],
  },
  {
    id: "stop-dining",
    stepNumber: "04",
    label: "Dining Experience",
    zoneLabel: "Zone 03 · Shared Table",
    description:
      "Chamfered oak pedestal dining beneath an opal luminaire facing the courtyard.",
    position: [0.42, 1.48, -0.22],
    target: [-2.85, 1.08, -2.50],
    mobilePosition: [0.65, 1.56, 0.65],
    mobileTarget: [-2.85, 1.02, -2.50],
    fovDesktop: 44,
    fovMobile: 55,
    transitionSeconds: 1.55,
    fallbackImageSrc: "/images/studio/atelier-studio-03-dining-1344w.webp",
    hotspotIds: ["hotspot-oak-dining", "hotspot-architectural-lighting", "hotspot-glass-profiles"],
  },
  {
    id: "stop-details",
    stepNumber: "05",
    label: "Architectural Craftsmanship",
    zoneLabel: "Zone 04 · Joinery & Light",
    description:
      "Fluted smoked-walnut slats, warm LED light coves, and vein-cut travertine stone.",
    position: [2.45, 1.42, 1.48],
    target: [5.38, 1.24, -0.58],
    mobilePosition: [1.85, 1.44, 1.35],
    mobileTarget: [5.35, 1.18, -0.50],
    fovDesktop: 38,
    fovMobile: 52,
    transitionSeconds: 1.45,
    fallbackImageSrc: "/images/materials/material-02-timber-joinery-864w.webp",
    hotspotIds: ["hotspot-walnut-joinery", "hotspot-architectural-lighting"],
  },
  {
    id: "stop-closing",
    stepNumber: "06",
    label: "Closing Overview",
    zoneLabel: "Zones 01–04 · Unified Flow",
    description:
      "Continuous architectural vista uniting entrance, lounge, dining, and courtyard.",
    position: [4.85, 1.74, 3.45],
    target: [-1.45, 0.96, -0.75],
    mobilePosition: [4.95, 1.82, 3.55],
    mobileTarget: [-1.25, 0.95, -0.65],
    fovDesktop: 49,
    fovMobile: 60,
    transitionSeconds: 1.65,
    fallbackImageSrc: "/images/studio/atelier-studio-04-overview-1344w.webp",
    hotspotIds: ["hotspot-travertine-floor", "hotspot-oak-dining", "hotspot-glass-profiles"],
  },
];

export const ARCHITECTURAL_HOTSPOTS: StudioHotspotItem[] = [
  {
    id: "hotspot-travertine-floor",
    title: "Honed Travertine Flooring",
    category: "Natural Stone",
    detail:
      "Pale matte-honed ashlar travertine stone pavers run seamlessly across the pavilion, softening glare while anchoring warm walnut joinery.",
    anchor: [2.15, 0.04, -1.65],
    stopId: "stop-living",
    photoSrc: "/images/materials/material-01-natural-stone-1152w.webp",
    photoAlt: "Honed travertine natural stone grain close-up",
    relatedDesignSlug: "ivory-travertine-living-concept",
  },
  {
    id: "hotspot-linen-upholstery",
    title: "Neutral Oatmeal Linen Seating",
    category: "Tactile Upholstery",
    detail:
      "Contoured cushions wrapped in warm neutral linen weave atop a recessed smoked-walnut architectural plinth.",
    anchor: [-1.05, 0.62, 0.85],
    stopId: "stop-seating",
    photoSrc: "/images/materials/material-03-tactile-fabrics-1152w.webp",
    photoAlt: "Neutral woven linen and tactile interior upholstery textile study",
    relatedDesignSlug: "ivory-travertine-living-concept",
  },
  {
    id: "hotspot-walnut-joinery",
    title: "Smoked Walnut & Fluted Joinery",
    category: "Timber Craftsmanship",
    detail:
      "Vertical fluted walnut wall slats and the slatted timber credenza introduce rhythm and warmth against plaster.",
    anchor: [5.28, 0.68, -0.45],
    stopId: "stop-details",
    photoSrc: "/images/materials/material-02-timber-joinery-864w.webp",
    photoAlt: "Fluted smoked walnut and warm oak architectural joinery study",
    relatedDesignSlug: "floating-smoked-oak-tv-cabinet-concept",
  },
  {
    id: "hotspot-architectural-lighting",
    title: "Concealed Cove & Opal Luminaire",
    category: "Profile Lighting",
    detail:
      "Integrated 2700K LED vertical coves and the frosted dining globe cast warm indirect atmospheric wash.",
    anchor: [5.52, 1.85, 1.02],
    stopId: "stop-details",
    photoSrc: "/images/editorial/hero-candidate-b-perspective-1344w.webp",
    photoAlt: "Concealed architectural cove lighting and limestone interior study",
    relatedDesignSlug: "recessed-ceiling-profile-lighting-concept",
  },
  {
    id: "hotspot-oak-dining",
    title: "Oak Dining Craftsmanship",
    category: "Dining Ensemble",
    detail:
      "Chamfered solid-oak tabletop with brushed bronze pedestal collars and four tailored dining chairs.",
    anchor: [-2.85, 0.80, -2.45],
    stopId: "stop-dining",
    photoSrc: "/images/editorial/philosophy-01-dining-threshold-1152w.webp",
    photoAlt: "Natural oak dining table and chairs bathed in directional daylight",
    relatedDesignSlug: "courtyard-daylight-living-concept",
  },
  {
    id: "hotspot-glass-profiles",
    title: "Glazed Aluminium Profiles",
    category: "Architectural Framing",
    detail:
      "Slender dark anodized aluminium mullions maximize north daylight while maintaining sharp perimeter lines.",
    anchor: [-0.35, 1.55, -4.18],
    stopId: "stop-living",
    photoSrc: "/images/materials/material-04-architectural-finishes-1152w.webp",
    photoAlt: "Slim anodized bronze framing and matte mineral plaster architectural detail",
    relatedDesignSlug: "transparent-framed-glass-partition-concept",
  },
];
