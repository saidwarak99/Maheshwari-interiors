import type { DetailsChapterContent } from "../types";

/**
 * Chapter 06 — The Details ("Beauty in the details.") Material Journal content.
 * All imagery represents conceptual material studies, distinct from supplier catalogs
 * or verified completed client commissions.
 */
export const DETAILS_CHAPTER_CONTENT: DetailsChapterContent = {
  chapterLabel: "06 / THE DETAILS",
  secondaryLabel: "Materials & Craftsmanship",
  headingLine1: "Beauty in the",
  headingLine2: "details.",
  supportingStatement: "Every texture tells a story.",
  bodyParagraphs: [
    "The character of a space is often found in its smallest details. The warmth of timber, the quiet texture of natural stone and the softness of carefully considered fabrics come together to shape how an interior feels.",
    "Explore a collection of material inspirations that celebrate texture, proportion and thoughtful design.",
  ],
  closingPhrase: ["Thoughtful materials.", "Meaningful spaces."],
  ctaLabel: "Discover our approach",
  ctaHref: "/studio",
  collectionDisclosure: "Conceptual material study — presented for design inspiration.",
  studies: [
    {
      id: "material-01-natural-stone",
      slug: "natural-stone",
      studyNumber: "01",
      title: "Natural Stone",
      statement: "Character shaped by nature.",
      description:
        "Subtle variations in tone and texture bring depth and individuality to architectural surfaces.",
      aspectRatio: "4/3",
      disclosure: "Conceptual material study",
      mediaId: "material-01-natural-stone",
      homepageAssetId: "hp-details-stone",
      classification: "conceptual-material-study",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "material-02-timber-joinery",
      slug: "timber-joinery",
      studyNumber: "02",
      title: "Timber & Joinery",
      statement: "Warmth in every grain.",
      description:
        "Natural timber and considered joinery introduce warmth, rhythm and visual continuity.",
      aspectRatio: "3/4",
      disclosure: "Conceptual material study",
      mediaId: "material-02-timber-joinery",
      homepageAssetId: "hp-details-timber",
      classification: "conceptual-material-study",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "material-03-tactile-fabrics",
      slug: "tactile-fabrics",
      studyNumber: "03",
      title: "Tactile Fabrics",
      statement: "Comfort you can feel.",
      description:
        "Layered textiles soften architectural forms and introduce a sense of comfort.",
      aspectRatio: "4/3",
      disclosure: "Conceptual material study",
      mediaId: "material-03-tactile-fabrics",
      homepageAssetId: "hp-details-fabrics",
      classification: "conceptual-material-study",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
    {
      id: "material-04-architectural-finishes",
      slug: "architectural-finishes",
      studyNumber: "04",
      title: "Architectural Finishes",
      statement: "Precision in the smallest details.",
      description:
        "Thoughtful finishing elements bring coherence and refinement to an interior.",
      aspectRatio: "4/3",
      disclosure: "Conceptual material study",
      mediaId: "material-04-architectural-finishes",
      homepageAssetId: "hp-details-finishes",
      classification: "conceptual-material-study",
      isVerifiedCompletedProject: false,
      published: true,
      status: "placeholder-dev",
    },
  ],
};
