import type { StudioChapterContent } from "../types";

/**
 * Chapter 07 — The Studio ("Thoughtfully imagined. Carefully crafted.") typed content.
 * Proposed practice copy and workflow stages remain centralized pending client review.
 */
export const STUDIO_CHAPTER_CONTENT: StudioChapterContent = {
  chapterLabel: "07 / THE STUDIO",
  secondaryLabel: "Practice & Execution",
  headingLine1: "Thoughtfully imagined.",
  headingLine2: "Carefully crafted.",
  supportingCopy:
    "From the first conversation to the finishing details, every space begins with understanding how you want to live and work. Our design approach brings together spatial planning, material exploration and considered detailing.",
  imageCaption: "Conceptual studio study — illustrative reference.",
  homepageAssetId: "hp-studio-worktable",
  mediaId: "studio-practice-worktable",
  processTitle: "Design Approach",
  processDisclosure: "Proposed design process — pending client confirmation.",
  processStages: [
    {
      id: "studio-stage-discover",
      stepNumber: "01",
      title: "Discover",
      description: "Understand your space, lifestyle and requirements.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-design",
      stepNumber: "02",
      title: "Design",
      description: "Explore layouts, materials and visual directions.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-refine",
      stepNumber: "03",
      title: "Refine",
      description: "Bring the details together around your preferences.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-transform",
      stepNumber: "04",
      title: "Transform",
      description: "Translate the agreed design into a coordinated execution plan.",
      status: "provisional-pending-client",
    },
  ],
  primaryCtaLabel: "Explore the studio",
  primaryCtaHref: "/studio",
  secondaryCtaLabel: "Discover our services",
  secondaryCtaHref: "/services",
  classification: "conceptual-studio-study",
  isVerifiedCompletedProject: false,
  status: "provisional-pending-client",
};
