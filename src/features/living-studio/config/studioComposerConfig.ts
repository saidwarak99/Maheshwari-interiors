export type EditableStudioElementId =
  | "sofa"
  | "coffee-table"
  | "armchair"
  | "cabinet"
  | "dining-set"
  | "rug"
  | "plant"
  | "plaster-walls"
  | "travertine-stone";

export interface StudioColorSwatch {
  id: string;
  label: string;
  hex: string;
}

export interface StudioElementOverride {
  color: string;
  secondaryColor?: string;
  position: [number, number, number];
  rotationYDeg: number;
  scale: number;
}

export type StudioOverridesMap = Record<EditableStudioElementId, StudioElementOverride>;

export interface EditableElementSpec {
  id: EditableStudioElementId;
  label: string;
  shortLabel: string;
  category: "furniture" | "textile" | "surface" | "decor";
  movable: boolean;
  scalable: boolean;
  supportsSecondaryColor?: boolean;
  secondaryLabel?: string;
  colorLabel: string;
  useSolidOverrideWhenCustomized?: boolean;
  bounds?: {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
  };
  defaultOverride: StudioElementOverride;
}

export const STUDIO_COLOR_SWATCHES: StudioColorSwatch[] = [
  { id: "ivory", label: "Warm Ivory", hex: "#F5F3EE" },
  { id: "linen", label: "Oatmeal Linen", hex: "#EAE2D6" },
  { id: "mineral", label: "Honed Mineral", hex: "#DDD8CF" },
  { id: "taupe", label: "Warm Taupe", hex: "#A49B8C" },
  { id: "sage", label: "Muted Sage", hex: "#77796B" },
  { id: "olive", label: "Olive Moss", hex: "#5C6855" },
  { id: "terracotta", label: "Terracotta Clay", hex: "#9E634B" },
  { id: "oak", label: "Honey Oak", hex: "#C9A478" },
  { id: "walnut", label: "Smoked Walnut", hex: "#6F533E" },
  { id: "charcoal", label: "Charcoal Stone", hex: "#35332F" },
  { id: "slate", label: "Mist Slate", hex: "#7A858C" },
  { id: "ink", label: "Architectural Ink", hex: "#151513" },
];

export const EDITABLE_STUDIO_ELEMENTS: EditableElementSpec[] = [
  {
    id: "sofa",
    label: "Sculpted Linen Sofa",
    shortLabel: "Sofa",
    category: "furniture",
    movable: true,
    scalable: true,
    supportsSecondaryColor: true,
    secondaryLabel: "Bolster Pillows",
    colorLabel: "Upholstery Tone",
    bounds: { minX: -4.2, maxX: 4.1, minZ: -2.8, maxZ: 2.9 },
    defaultOverride: {
      color: "#D8CFC3",
      secondaryColor: "#8E8A7A",
      position: [-1.25, 0, 0.85],
      rotationYDeg: 90,
      scale: 1,
    },
  },
  {
    id: "coffee-table",
    label: "Stone & Oak Coffee Table",
    shortLabel: "Coffee Table",
    category: "furniture",
    movable: true,
    scalable: true,
    colorLabel: "Surface Finish",
    useSolidOverrideWhenCustomized: true,
    bounds: { minX: -4.5, maxX: 4.5, minZ: -3.2, maxZ: 3.3 },
    defaultOverride: {
      color: "#FFFFFF",
      position: [0.32, 0.015, 0.85],
      rotationYDeg: 0,
      scale: 1,
    },
  },
  {
    id: "armchair",
    label: "Lounge Armchair",
    shortLabel: "Armchair",
    category: "furniture",
    movable: true,
    scalable: true,
    colorLabel: "Chair Finish",
    useSolidOverrideWhenCustomized: true,
    bounds: { minX: -4.5, maxX: 4.5, minZ: -3.2, maxZ: 3.3 },
    defaultOverride: {
      color: "#FFFFFF",
      position: [1.52, 0.015, 2.02],
      rotationYDeg: -146,
      scale: 1,
    },
  },
  {
    id: "cabinet",
    label: "Fluted Credenza",
    shortLabel: "Credenza",
    category: "furniture",
    movable: true,
    scalable: true,
    colorLabel: "Timber Finish",
    useSolidOverrideWhenCustomized: true,
    bounds: { minX: -4.6, maxX: 5.3, minZ: -3.2, maxZ: 3.2 },
    defaultOverride: {
      color: "#FFFFFF",
      position: [5.26, 0, -0.45],
      rotationYDeg: -90,
      scale: 1,
    },
  },
  {
    id: "dining-set",
    label: "Oak Dining Ensemble",
    shortLabel: "Dining Set",
    category: "furniture",
    movable: true,
    scalable: true,
    supportsSecondaryColor: true,
    secondaryLabel: "Dining Chairs",
    colorLabel: "Table Timber",
    bounds: { minX: -4.1, maxX: 3.8, minZ: -3.0, maxZ: 2.8 },
    defaultOverride: {
      color: "#D2B694",
      secondaryColor: "#FFFFFF",
      position: [-2.85, 0, -2.45],
      rotationYDeg: 0,
      scale: 1,
    },
  },
  {
    id: "rug",
    label: "Woven Area Rug",
    shortLabel: "Area Rug",
    category: "textile",
    movable: true,
    scalable: true,
    colorLabel: "Weave Tone",
    bounds: { minX: -3.4, maxX: 3.4, minZ: -2.4, maxZ: 2.4 },
    defaultOverride: {
      color: "#E5DED2",
      position: [0.45, 0.008, 0.95],
      rotationYDeg: 0,
      scale: 1,
    },
  },
  {
    id: "plant",
    label: "Potted Ficus Planter",
    shortLabel: "Planter",
    category: "decor",
    movable: true,
    scalable: true,
    colorLabel: "Tone & Accent",
    useSolidOverrideWhenCustomized: true,
    bounds: { minX: -4.8, maxX: 4.9, minZ: -3.5, maxZ: 3.5 },
    defaultOverride: {
      color: "#FFFFFF",
      position: [4.62, 0, -3.15],
      rotationYDeg: -46,
      scale: 1,
    },
  },
  {
    id: "plaster-walls",
    label: "Mineral Plaster Walls",
    shortLabel: "Walls",
    category: "surface",
    movable: false,
    scalable: false,
    colorLabel: "Limewash Tint",
    defaultOverride: {
      color: "#F5F2EB",
      position: [0, 0, 0],
      rotationYDeg: 0,
      scale: 1,
    },
  },
  {
    id: "travertine-stone",
    label: "Travertine Floor & Stone",
    shortLabel: "Travertine",
    category: "surface",
    movable: false,
    scalable: false,
    colorLabel: "Stone Tone",
    defaultOverride: {
      color: "#F0EBE1",
      position: [0, 0, 0],
      rotationYDeg: 0,
      scale: 1,
    },
  },
];

export function createInitialStudioOverrides(): StudioOverridesMap {
  const map = {} as StudioOverridesMap;
  for (const spec of EDITABLE_STUDIO_ELEMENTS) {
    map[spec.id] = {
      ...spec.defaultOverride,
      position: [...spec.defaultOverride.position] as [number, number, number],
    };
  }
  return map;
}

export function getEditableElementSpec(id: EditableStudioElementId): EditableElementSpec {
  return (
    EDITABLE_STUDIO_ELEMENTS.find((item) => item.id === id) ?? EDITABLE_STUDIO_ELEMENTS[0]!
  );
}

export function countCustomizedElements(overrides: StudioOverridesMap): number {
  let count = 0;
  for (const spec of EDITABLE_STUDIO_ELEMENTS) {
    const cur = overrides[spec.id];
    const def = spec.defaultOverride;
    const changedColor = cur.color.toUpperCase() !== def.color.toUpperCase();
    const changedSecondary =
      spec.supportsSecondaryColor &&
      (cur.secondaryColor ?? "").toUpperCase() !== (def.secondaryColor ?? "").toUpperCase();
    const changedPos =
      Math.abs(cur.position[0] - def.position[0]) > 0.01 ||
      Math.abs(cur.position[2] - def.position[2]) > 0.01;
    const changedRot = Math.abs(cur.rotationYDeg - def.rotationYDeg) > 0.5;
    const changedScale = Math.abs(cur.scale - def.scale) > 0.01;

    if (changedColor || changedSecondary || changedPos || changedRot || changedScale) {
      count += 1;
    }
  }
  return count;
}
