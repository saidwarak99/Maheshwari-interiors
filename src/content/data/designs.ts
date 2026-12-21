import type { DesignItem } from "../types";

/**
 * Design catalogue concepts (kept strictly separate from completed Projects).
 * Marked as conceptual development placeholders awaiting licensed editorial imagery.
 */
export const DESIGNS_DATA: DesignItem[] = [
  {
    id: "design-concept-01",
    slug: "ivory-travertine-living-concept",
    title: "Ivory & Honed Travertine Living Concept",
    summary:
      "Conceptual Phase 1 placeholder exploring warm ivory plaster walls, low architectural seating, and honed travertine thresholds.",
    roomCategoryId: "room-living",
    styleIds: ["style-architectural-minimal", "style-warm-editorial"],
    materialIds: ["mat-limewash", "mat-taupe-travertine"],
    palette: ["#F5F3EE", "#DDD8CF", "#A49B8C", "#35332F"],
    mediaIds: ["media-placeholder-living-concept"],
    provenance: "conceptual-placeholder",
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
  {
    id: "design-concept-02",
    slug: "charcoal-oak-kitchen-concept",
    title: "Smoked Oak & Mineral Kitchen Concept",
    summary:
      "Conceptual Phase 1 placeholder exploring monolithic stone islands paired with smoked charcoal oak joinery.",
    roomCategoryId: "room-kitchen",
    styleIds: ["style-architectural-minimal"],
    materialIds: ["mat-charred-timber", "mat-limewash"],
    palette: ["#151513", "#35332F", "#DDD8CF", "#F5F3EE"],
    mediaIds: ["media-placeholder-living-concept"],
    provenance: "conceptual-placeholder",
    verified: false,
    published: true,
    status: "placeholder-dev",
  },
];
