import type { StudioChapterContent } from "../types";
import { LEGACY_BUSINESS_STATS } from "./business";

/**
 * Chapter 07 — The Studio ("Thoughtfully imagined. Carefully crafted.") typed content.
 * Integrates legacy business statistics, actual four-stage workflow, and Hyderabad
 * practice background under Maheshwari Interiors (formerly OM Creative Works).
 */
export const STUDIO_CHAPTER_CONTENT: StudioChapterContent = {
  chapterLabel: "07 / THE STUDIO",
  secondaryLabel: "Practice & Execution",
  headingLine1: "Thoughtfully imagined.",
  headingLine2: "Carefully crafted.",
  supportingCopy:
    "Maheshwari Interiors, formerly known as OM Creative Works, is a Hyderabad-based interior design and execution practice dedicated to creating spaces that reflect the people who inhabit them.",
  formerBrandNote: "Formerly known as OM Creative Works · Hyderabad",
  imageCaption: "Conceptual studio study — illustrative reference.",
  homepageAssetId: "hp-studio-worktable",
  mediaId: "studio-practice-worktable",
  statsTitle: "Practice Footprint",
  statsDisclosure: "Figures reported from legacy website — pending final client confirmation.",
  stats: LEGACY_BUSINESS_STATS,
  processTitle: "Design & Execution Process",
  processDisclosure: "Four-stage execution approach — commercial terms confirmed upon project agreement.",
  processStages: [
    {
      id: "studio-stage-connect",
      stepNumber: "01",
      title: "Connect",
      description:
        "Free consultation through phone, WhatsApp or email to understand your space, preferences, requirements and concerns.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-design-quote",
      stepNumber: "02",
      title: "Design & Quote",
      description:
        "Explore design directions, colour palettes and materials, followed by a detailed quotation and agreed terms.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-execute",
      stepNumber: "03",
      title: "Execute",
      description:
        "Coordinate the installation and execution of your agreed interior design with transparent communication throughout.",
      status: "provisional-pending-client",
    },
    {
      id: "studio-stage-handover",
      stepNumber: "04",
      title: "Handover",
      description:
        "Complete quality checks, hand over the finished space and provide post-installation support per agreed terms.",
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
