/**
 * Maheshwari Interior Works — Approved Design System Tokens
 *
 * Core palette from docs/DESIGN_SYSTEM.md:
 * Warm Ivory #F5F3EE | Mineral #DDD8CF | Taupe #A49B8C
 * Muted Sage #77796B | Charcoal #35332F | Architectural Ink #151513
 *
 * Note on contrast: Taupe (#A49B8C) and Muted Sage (#77796B) are reserved for
 * decorative hairlines, borders, and dark-surface accents where contrast >= 4.5:1.
 * Light-surface secondary text uses #57554E / #4A4841 to guarantee WCAG 2.2 AA.
 */

export const PALETTE = {
  warmIvory: { name: "Warm Ivory", hex: "#F5F3EE", role: "Primary light editorial canvas" },
  mineral: { name: "Mineral", hex: "#DDD8CF", role: "Secondary warm stone surface & hairlines" },
  taupe: { name: "Taupe", hex: "#A49B8C", role: "Architectural accent, hairlines & dark-surface muted label" },
  mutedSage: { name: "Muted Sage", hex: "#77796B", role: "Subtle botanical accent & decorative indicators" },
  charcoal: { name: "Charcoal", hex: "#35332F", role: "Elevated dark surface & secondary dark text" },
  architecturalInk: { name: "Architectural Ink", hex: "#151513", role: "Primary ink text & dark cinematic canvas" },
} as const;

export const SEMANTIC_TEXT_ACCESSIBILITY = {
  inkOnIvory: { fg: "#151513", bg: "#F5F3EE", label: "Primary text on Warm Ivory" },
  charcoalOnIvory: { fg: "#35332F", bg: "#F5F3EE", label: "Secondary emphasis on Warm Ivory" },
  mutedOnIvory: { fg: "#57554E", bg: "#F5F3EE", label: "Accessible muted text on Warm Ivory" },
  inkOnMineral: { fg: "#151513", bg: "#DDD8CF", label: "Primary text on Mineral" },
  mutedOnMineral: { fg: "#4A4841", bg: "#DDD8CF", label: "Accessible muted text on Mineral" },
  ivoryOnInk: { fg: "#F5F3EE", bg: "#151513", label: "Primary text on Architectural Ink" },
  mineralOnInk: { fg: "#DDD8CF", bg: "#151513", label: "Secondary text on Architectural Ink" },
  taupeOnInk: { fg: "#A49B8C", bg: "#151513", label: "Taupe accent text on Architectural Ink" },
  ivoryOnCharcoal: { fg: "#F5F3EE", bg: "#35332F", label: "Primary text on Charcoal" },
  taupeOnCharcoal: { fg: "#A49B8C", bg: "#35332F", label: "Taupe accent text on Charcoal" },
} as const;

export const SPACING_SCALE = [
  { token: "--space-1", px: "4px", rem: "0.25rem", usage: "Micro hairlines & tight gaps" },
  { token: "--space-2", px: "8px", rem: "0.5rem", usage: "Compact inline spacing" },
  { token: "--space-3", px: "12px", rem: "0.75rem", usage: "Control padding & label gaps" },
  { token: "--space-4", px: "16px", rem: "1rem", usage: "Default component gutter" },
  { token: "--space-6", px: "24px", rem: "1.5rem", usage: "Card & column spacing" },
  { token: "--space-8", px: "32px", rem: "2rem", usage: "Block rhythm" },
  { token: "--space-12", px: "48px", rem: "3rem", usage: "Sub-section separation" },
  { token: "--space-16", px: "64px", rem: "4rem", usage: "Editorial section breathing room" },
  { token: "--space-24", px: "96px", rem: "6rem", usage: "Chapter vertical padding" },
  { token: "--space-32", px: "128px", rem: "8rem", usage: "Cinematic threshold spacing" },
] as const;

export type SurfaceTheme = "ivory" | "mineral" | "charcoal" | "ink";
