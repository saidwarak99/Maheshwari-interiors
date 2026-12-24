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
    armChair: "/living-studio/models/modern-arm-chair-01.glb",
    coffeeTable: "/living-studio/models/modern-coffee-table-01.glb",
    woodenCabinet: "/living-studio/models/modern-wooden-cabinet.glb",
    diningChair: "/living-studio/models/dining-chair-02.glb",
    pendantLamp: "/living-studio/models/modern-ceiling-lamp-01.glb",
    ceramicVase: "/living-studio/models/ceramic-vase-02.glb",
    pottedPlant: "/living-studio/models/potted-plant-02.glb",
  },
  textures: {
    travertine: {
      color: "/living-studio/textures/travertine-honed-color.webp",
      normal: "/living-studio/textures/travertine-honed-normal.webp",
      roughness: "/living-studio/textures/travertine-honed-roughness.webp",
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
  position: [-2.65, 1.48, 2.55] as [number, number, number],
  target: [1.15, 0.92, -0.45] as [number, number, number],
  fov: 44,
};
