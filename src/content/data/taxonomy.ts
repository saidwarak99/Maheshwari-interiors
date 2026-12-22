import type { DesignStyle, MaterialSpec, RoomCategory } from "../types";

/**
 * Eight Design Showroom Categories across three approved collections:
 * Living & Lifestyle | Furniture & Architectural Elements | Details & Finishes
 */
export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "room-living-rooms",
    slug: "living-rooms",
    name: "Living rooms",
    collectionGroup: "living-lifestyle",
    collectionTitle: "Living & Lifestyle",
    summary: "Proportioned gathering rooms shaped around daylight, seating depth, and stone.",
    status: "provisional-pending-client",
  },
  {
    id: "room-modular-kitchens",
    slug: "modular-kitchens",
    name: "Modular kitchens",
    collectionGroup: "living-lifestyle",
    collectionTitle: "Living & Lifestyle",
    summary: "Architectural joinery, seamless stone islands, and concealed appliance bays.",
    status: "provisional-pending-client",
  },
  {
    id: "room-home-theatres",
    slug: "home-theatres",
    name: "Home theatres",
    collectionGroup: "living-lifestyle",
    collectionTitle: "Living & Lifestyle",
    summary: "Acoustically calibrated dark-ink media lounges with warm indirect lighting.",
    status: "provisional-pending-client",
  },
  {
    id: "room-wardrobes",
    slug: "wardrobes",
    name: "Wardrobes",
    collectionGroup: "furniture-elements",
    collectionTitle: "Furniture & Architectural Elements",
    summary: "Full-height dressing systems in smoked timber, linen glass, and flush hardware.",
    status: "provisional-pending-client",
  },
  {
    id: "room-tv-units",
    slug: "tv-units",
    name: "TV units",
    collectionGroup: "furniture-elements",
    collectionTitle: "Furniture & Architectural Elements",
    summary: "Low-slung stone and timber media consoles integrated cleanly with wall paneling.",
    status: "provisional-pending-client",
  },
  {
    id: "room-entrance-doors",
    slug: "entrance-doors",
    name: "Entrance doors",
    collectionGroup: "furniture-elements",
    collectionTitle: "Furniture & Architectural Elements",
    summary: "Architectural threshold portals crafted in solid timber, bronze, and stone framing.",
    status: "provisional-pending-client",
  },
  {
    id: "room-architectural-lighting",
    slug: "architectural-lighting",
    name: "Architectural lighting",
    collectionGroup: "details-finishes",
    collectionTitle: "Details & Finishes",
    summary: "Grazing coves, recessed wash, and warm low-glare fixtures sculpting volume.",
    status: "provisional-pending-client",
  },
  {
    id: "room-glass-profiles",
    slug: "glass-profiles",
    name: "Glass profiles",
    collectionGroup: "details-finishes",
    collectionTitle: "Details & Finishes",
    summary: "Fluted, bronze-tinted, and slim anodized aluminium partitions filtering light.",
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
  {
    id: "mat-fluted-glass",
    slug: "fluted-bronze-glass",
    name: "Fluted Bronze Glass & Profile",
    finish: "Reeded architectural glazing in dark bronze frame",
    notes: "Softly diffuses daylight between living and dressing zones.",
    paletteHex: "#77796B",
    status: "placeholder-dev",
  },
];
