import type { BusinessInfo } from "../types";

/**
 * Centralized Maheshwari Interior Works business configuration.
 * Unavailable/unverified fields are explicitly set to null so UI components
 * hide them automatically without fabricated links or placeholder addresses.
 */
export const BUSINESS_INFO: BusinessInfo = {
  brandName: "Maheshwari Interior Works",
  legalName: null,
  industry: "Interior Design & Execution",
  serviceRegion: "Hyderabad",
  locationScope: "Hyderabad, India",
  founderName: null,
  philosophy: "Minimal when still. Cinematic when moving.",
  primaryTagline: "Spaces designed around life.",
  heroHeadline: "Beyond spaces.\nInto living.",
  supportingHeadline: "Thoughtfully imagined interiors. Beautifully crafted experiences.",
  brandIntroduction: [
    "At Maheshwari Interior Works, we believe a space is more than its walls. It is an expression of who you are, how you live and what inspires you.",
    "From intimate residential spaces to purposeful commercial environments, we bring together thoughtful design, refined materials and meticulous execution to create interiors that feel uniquely yours.",
  ],
  philosophyChapter: {
    chapterLabel: "02 / THE PHILOSOPHY",
    headingLine1: "Spaces designed",
    headingLine2: "around life.",
    supportingStatement: "Every space begins with a story.",
    bodyParagraphs: [
      "At Maheshwari Interior Works, we believe interiors should reflect the people who inhabit them. From the way light enters a room to the materials you touch every day, each detail contributes to how a space feels and functions.",
      "Our approach brings together thoughtful design, personal expression and careful execution to create environments that feel distinctly yours.",
    ],
    editorialPhrase: ["Thoughtfully imagined.", "Carefully crafted."],
    ctaLabel: "Discover our approach",
    ctaHref: "/studio",
    imageCaption:
      "Conceptual architectural study — dining threshold & natural travertine. Temporary visual reference.",
  },
  provisionalTaglines: {
    hero: "Beyond spaces. Into living.",
    philosophy: "Spaces designed around life.",
    closing: "Your vision. Our canvas.",
    status: "provisional-pending-client",
  },
  verifiedContacts: {
    phone: {
      value: "+91 9640155125",
      status: "provisional-pending-client",
      note: "Provisional legacy contact pending final client verification.",
    },
    whatsapp: {
      value: null,
      status: "provisional-pending-client",
      note: "Explicitly null until client confirms WhatsApp Business destination.",
    },
    email: {
      value: null,
      status: "provisional-pending-client",
      note: "Explicitly null; legacy email removed from runtime content.",
    },
    officeAddress: {
      value: null,
      status: "provisional-pending-client",
      note: "Explicitly null; legacy office address removed from runtime content.",
    },
    googleMapsUrl: {
      value: null,
      status: "provisional-pending-client",
      note: "Explicitly null pending verified studio location.",
    },
  },
  socialUrls: {
    instagramUrl: null,
    facebookUrl: null,
    linkedinUrl: null,
    youtubeUrl: null,
  },
  socials: [],
  differentiators: [
    {
      id: "diff-experience",
      title: "Experience",
      summary: "Grounded architectural judgment shaped across residential and commercial commissions.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-personalization",
      title: "Personalization",
      summary: "Layouts, joinery, and finishes tailored around how occupants actually live and work.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-value",
      title: "Value",
      summary: "Material honesty and disciplined specification focused on lasting durability.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-execution",
      title: "Execution",
      summary: "Coordinated detailing and supervised site craftsmanship from drawing to installation.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-transparency",
      title: "Transparency",
      summary: "Clear scope definition, material clarity, and milestone visibility throughout the project.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-aftercare",
      title: "Aftercare",
      summary: "Continued post-handover support for fittings, finishes, and lived-in care.",
      status: "provisional-pending-client",
    },
  ],
  processStages: [
    {
      id: "stage-discover",
      stepNumber: "01",
      title: "Discover",
      summary: "Understanding lifestyle rhythms, site conditions, spatial priorities, and budget scope.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-design",
      stepNumber: "02",
      title: "Design",
      summary: "Developing spatial layouts, daylight flow, material palettes, and technical elevations.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-craft",
      stepNumber: "03",
      title: "Craft",
      summary: "Fabricating custom joinery, stone detailing, lighting integration, and site finishes.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-deliver",
      stepNumber: "04",
      title: "Deliver",
      summary: "Final quality inspection, thoughtful handover, and ongoing aftercare support.",
      status: "provisional-pending-client",
    },
  ],
  unpublishedDraftMeta: {
    legacyStats: [],
    legacyTestimonials: [],
  },
};

export interface VisibleContactEntry {
  key: "phone" | "whatsapp" | "email" | "officeAddress" | "googleMapsUrl";
  label: string;
  value: string;
  href: string | null;
  note: string;
}

/**
 * Returns only non-null contact methods so unavailable endpoints stay hidden.
 */
export function getVisibleContacts(info: BusinessInfo): VisibleContactEntry[] {
  const entries: VisibleContactEntry[] = [];
  if (info.verifiedContacts.phone.value) {
    const cleanTel = info.verifiedContacts.phone.value.replace(/[^\d+]/g, "");
    entries.push({
      key: "phone",
      label: "Phone (Provisional)",
      value: info.verifiedContacts.phone.value,
      href: `tel:${cleanTel}`,
      note: info.verifiedContacts.phone.note,
    });
  }
  if (info.verifiedContacts.whatsapp.value) {
    const digits = info.verifiedContacts.whatsapp.value.replace(/[^\d]/g, "");
    entries.push({
      key: "whatsapp",
      label: "WhatsApp",
      value: info.verifiedContacts.whatsapp.value,
      href: digits ? `https://wa.me/${digits}` : null,
      note: info.verifiedContacts.whatsapp.note,
    });
  }
  if (info.verifiedContacts.email.value) {
    entries.push({
      key: "email",
      label: "Email",
      value: info.verifiedContacts.email.value,
      href: `mailto:${info.verifiedContacts.email.value}`,
      note: info.verifiedContacts.email.note,
    });
  }
  if (info.verifiedContacts.officeAddress.value) {
    entries.push({
      key: "officeAddress",
      label: "Studio Address",
      value: info.verifiedContacts.officeAddress.value,
      href: info.verifiedContacts.googleMapsUrl.value,
      note: info.verifiedContacts.officeAddress.note,
    });
  }
  return entries;
}
