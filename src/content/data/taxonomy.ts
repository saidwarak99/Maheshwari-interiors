import type { DesignStyle, MaterialSpec, RoomCategory } from "../types";

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "room-living",
    slug: "living-rooms",
    name: "Living Spaces",
    summary: "Provisional category: proportioned gathering rooms shaped around daylight.",
    status: "provisional-pending-client",
  },
  {
    id: "room-kitchen",
    slug: "kitchens",
    name: "Kitchens",
    summary: "Provisional category: architectural joinery, stone worktops, and clean utility.",
    status: "provisional-pending-client",
  },
  {
    id: "room-bedroom",
    slug: "bedrooms",
    name: "Bedrooms",
    summary: "Provisional category: calm acoustic retreats with integrated wardrobe systems.",
    status: "provisional-pending-client",
  },
  {
    id: "room-office",
    slug: "offices",
    name: "Studios & Offices",
    summary: "Provisional category: focused residential studies and executive workspaces.",
    status: "provisional-pending-client",
  },
];

export const DESIGN_STYLES: DesignStyle[] = [
  {
    id: "style-architectural-minimal",
    slug: "architectural-minimal",
    name: "Architectural Minimal",
    summary: "Restrained geometry, concealed storage, and generous negative space.",
    status: "provisional-pending-client",
  },
  {
    id: "style-warm-editorial",
    slug: "warm-editorial",
    name: "Warm Editorial",
    summary: "Tactile natural stones, warm timber veneers, and soft mineral walls.",
    status: "provisional-pending-client",
  },
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: "mat-limewash",
    slug: "mineral-limewash",
    name: "Mineral Limewash Plaster",
    finish: "Matte troweled mineral surface",
    notes: "Reference material tone aligned with Warm Ivory (#F5F3EE) and Mineral (#DDD8CF).",
    paletteHex: "#DDD8CF",
    status: "placeholder-dev",
  },
  {
    id: "mat-taupe-travertine",
    slug: "honed-travertine",
    name: "Honed Warm Travertine",
    finish: "Open-pore honed stone",
    notes: "Reference neutral stone aligned with Taupe (#A49B8C).",
    paletteHex: "#A49B8C",
    status: "placeholder-dev",
  },
  {
    id: "mat-charred-timber",
    slug: "smoked-charcoal-oak",
    name: "Smoked Charcoal Oak",
    finish: "Wire-brushed low-sheen veneer",
    notes: "Reference architectural timber aligned with Charcoal (#35332F) and Ink (#151513).",
    paletteHex: "#35332F",
    status: "placeholder-dev",
  },
];
