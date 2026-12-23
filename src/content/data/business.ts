import type { BusinessInfo, BusinessStatItem } from "../types";

export const LEGACY_BUSINESS_STATS: BusinessStatItem[] = [
  {
    id: "stat-experience",
    value: "13+",
    label: "Years of experience",
    provenance: "legacy-website-supplied",
    clientConfirmed: false,
    status: "provisional-pending-client",
  },
  {
    id: "stat-projects",
    value: "80+",
    label: "Completed projects",
    provenance: "legacy-website-supplied",
    clientConfirmed: false,
    status: "provisional-pending-client",
  },
  {
    id: "stat-customers",
    value: "200+",
    label: "Happy customers",
    provenance: "legacy-website-supplied",
    clientConfirmed: false,
    status: "provisional-pending-client",
  },
  {
    id: "stat-experts",
    value: "10+",
    label: "Design experts",
    provenance: "legacy-website-supplied",
    clientConfirmed: false,
    status: "provisional-pending-client",
  },
];

/**
 * Centralized Maheshwari Interiors business configuration.
 * Direct client-supplied contact details live here; missing social links remain null
 * so UI surfaces hide them cleanly without dummy URLs.
 */
export const BUSINESS_INFO: BusinessInfo = {
  brandName: "Maheshwari Interiors",
  formerBrandName: "OM Creative Works",
  legalName: null,
  industry: "Interior Design & Execution",
  serviceRegion: "Hyderabad",
  locationScope: "Hyderabad, Telangana, India",
  founderName: null,
  philosophy: "Minimal when still. Cinematic when moving.",
  primaryTagline: "Spaces designed around life.",
  heroHeadline: "Beyond spaces.\nInto living.",
  supportingHeadline: "Thoughtfully imagined interiors. Beautifully crafted experiences.",
  brandIntroduction: [
    "Maheshwari Interiors, formerly known as OM Creative Works, is a Hyderabad-based interior design and execution practice dedicated to creating spaces that reflect the people who inhabit them.",
    "We bring together thoughtful spatial planning, considered materials, modern techniques and personal expression to create interiors that balance beauty with everyday functionality.",
    "From residential spaces to commercial environments and workplaces, our approach begins with understanding your vision and translating it into a space that feels distinctly yours.",
  ],
  missionStatement:
    "To bring our clients' visions to life through personalised design, considered craftsmanship and functional interiors that enrich everyday experiences.",
  philosophyChapter: {
    chapterLabel: "02 / THE PHILOSOPHY",
    headingLine1: "Spaces designed",
    headingLine2: "around life.",
    supportingStatement: "Every space begins with a story.",
    bodyParagraphs: [
      "Maheshwari Interiors, formerly known as OM Creative Works, is a Hyderabad-based interior design and execution practice dedicated to creating spaces that reflect the people who inhabit them.",
      "We bring together thoughtful spatial planning, considered materials, modern techniques and personal expression to create functional environments tailored to your vision.",
    ],
    editorialPhrase: ["Thoughtfully imagined.", "Carefully crafted."],
    ctaLabel: "Discover our approach",
    ctaHref: "/studio",
    imageCaption:
      "Conceptual architectural study — dining threshold & natural travertine. Illustrative visual reference.",
  },
  provisionalTaglines: {
    hero: "Beyond spaces. Into living.",
    philosophy: "Spaces designed around life.",
    closing: "Your vision. Our canvas.",
    status: "provisional-pending-client",
  },
  verifiedContacts: {
    phone: {
      value: "+91 7036014390",
      href: "tel:+917036014390",
      status: "verified",
      note: "Primary studio telephone line supplied by Maheshwari Interiors.",
    },
    secondaryPhone: {
      value: "+91 9640155125",
      href: "tel:+919640155125",
      status: "verified",
      note: "Secondary studio telephone line supplied by Maheshwari Interiors.",
    },
    whatsapp: {
      value: "+91 7036014390",
      href: "https://wa.me/917036014390",
      status: "verified",
      note: "Primary WhatsApp enquiry number for free consultations.",
    },
    secondaryWhatsapp: {
      value: "+91 9640155125",
      href: "https://wa.me/919640155125",
      status: "verified",
      note: "Secondary WhatsApp contact number.",
    },
    email: {
      value: "21sminteriors@gmail.com",
      href: "mailto:21sminteriors@gmail.com",
      status: "verified",
      note: "Official Maheshwari Interiors consultation email.",
    },
    officeAddress: {
      value:
        "LIG-153, Street No. 20, HUDA Colony, Hyderguda, Attapur, Rajendranagar, Hyderabad, Telangana – 500048.",
      status: "verified",
      note: "Studio location in Hyderguda / Attapur, Hyderabad.",
    },
    googleMapsUrl: {
      value:
        "https://www.google.com/maps/search/?api=1&query=LIG-153%2C%20Street%20No.%2020%2C%20HUDA%20Colony%2C%20Hyderguda%2C%20Attapur%2C%20Rajendranagar%2C%20Hyderabad%2C%20Telangana%20500048",
      status: "verified",
      note: "Address-based directions link (no unverified geo coordinates stored).",
    },
  },
  socialUrls: {
    instagramUrl: null,
    facebookUrl: null,
    linkedinUrl: null,
    youtubeUrl: null,
  },
  socials: [],
  businessStats: LEGACY_BUSINESS_STATS,
  differentiators: [
    {
      id: "diff-experience",
      title: "Experienced practice",
      summary:
        "Over 13 years of experience, as reported by the legacy website, with an emphasis on considered interior design and execution.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-personalization",
      title: "Personalised design",
      summary:
        "Distinctive interiors shaped around individual preferences, lifestyles and requirements.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-budget",
      title: "Budget-conscious planning",
      summary:
        "Design and material decisions considered in relation to the client's agreed budget.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-execution",
      title: "Coordinated execution",
      summary: "A structured approach to planning and coordinating project delivery.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-transparency",
      title: "Material transparency",
      summary: "Clear communication about material choices, finishes and sourcing.",
      status: "provisional-pending-client",
    },
    {
      id: "diff-support",
      title: "Continued support",
      summary:
        "Guidance throughout the design and execution journey, with post-installation support according to agreed project terms.",
      status: "provisional-pending-client",
    },
  ],
  processStages: [
    {
      id: "stage-connect",
      stepNumber: "01",
      title: "Connect",
      summary:
        "Free consultation through phone, WhatsApp or email to understand your space, preferences, requirements and concerns through personal discussion.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-design-quote",
      stepNumber: "02",
      title: "Design & Quote",
      summary:
        "Explore design directions, colour palettes and materials, followed by a detailed quotation before proceeding with agreed payment terms.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-execute",
      stepNumber: "03",
      title: "Execute",
      summary:
        "Coordinate installation and execution of the agreed interior design, maintaining clear communication throughout the project.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-handover",
      stepNumber: "04",
      title: "Handover",
      summary:
        "Complete quality checks, hand over the finished space and provide post-installation support according to agreed terms.",
      status: "provisional-pending-client",
    },
  ],
  unpublishedDraftMeta: {
    legacyStats: LEGACY_BUSINESS_STATS.map((s) => ({
      id: s.id,
      label: s.label,
      value: s.value,
      verified: false as const,
      published: false as const,
      note: "Supplied from legacy OM Creative Works copy; pending written final confirmation.",
    })),
    legacyTestimonials: [
      {
        id: "test-lingamurthy",
        quote: null,
        author: "Mr. Lingamurthy",
        legacyBrandMentioned: true,
        verified: false,
        published: false,
        note: "Stored in testimonials repository strictly pending permission and attribution sign-off.",
      },
      {
        id: "test-vinod-kumar",
        quote: null,
        author: "Mr. Vinod Kumar",
        legacyBrandMentioned: true,
        verified: false,
        published: false,
        note: "Stored in testimonials repository strictly pending permission and attribution sign-off.",
      },
      {
        id: "test-vishnu-vardhan",
        quote: null,
        author: "Mr. Vishnu Vardhan",
        legacyBrandMentioned: true,
        verified: false,
        published: false,
        note: "Stored in testimonials repository strictly pending permission and attribution sign-off.",
      },
    ],
    pendingCommercialTermsNote:
      "Legacy website mentions 50% advance payment, periodic service visits, and comprehensive warranty; recorded internally only until written commercial terms are approved.",
  },
};

export interface VisibleContactEntry {
  key:
    | "phone"
    | "secondaryPhone"
    | "whatsapp"
    | "secondaryWhatsapp"
    | "email"
    | "officeAddress";
  label: string;
  value: string;
  href: string | null;
  note: string;
}

/**
 * Returns non-null contact methods in clean order without provisional labels
 * on user-confirmed client numbers, email, and address.
 */
export function getVisibleContacts(info: BusinessInfo): VisibleContactEntry[] {
  const entries: VisibleContactEntry[] = [];

  if (info.verifiedContacts.phone.value) {
    entries.push({
      key: "phone",
      label: "Primary Phone",
      value: info.verifiedContacts.phone.value,
      href: info.verifiedContacts.phone.href ?? `tel:${info.verifiedContacts.phone.value.replace(/[^\d+]/g, "")}`,
      note: info.verifiedContacts.phone.note,
    });
  }
  if (info.verifiedContacts.secondaryPhone.value) {
    entries.push({
      key: "secondaryPhone",
      label: "Secondary Phone",
      value: info.verifiedContacts.secondaryPhone.value,
      href:
        info.verifiedContacts.secondaryPhone.href ??
        `tel:${info.verifiedContacts.secondaryPhone.value.replace(/[^\d+]/g, "")}`,
      note: info.verifiedContacts.secondaryPhone.note,
    });
  }
  if (info.verifiedContacts.whatsapp.value) {
    entries.push({
      key: "whatsapp",
      label: "Primary WhatsApp",
      value: info.verifiedContacts.whatsapp.value,
      href: info.verifiedContacts.whatsapp.href ?? "https://wa.me/917036014390",
      note: info.verifiedContacts.whatsapp.note,
    });
  }
  if (info.verifiedContacts.secondaryWhatsapp.value) {
    entries.push({
      key: "secondaryWhatsapp",
      label: "Secondary WhatsApp",
      value: info.verifiedContacts.secondaryWhatsapp.value,
      href: info.verifiedContacts.secondaryWhatsapp.href ?? "https://wa.me/919640155125",
      note: info.verifiedContacts.secondaryWhatsapp.note,
    });
  }
  if (info.verifiedContacts.email.value) {
    entries.push({
      key: "email",
      label: "Email",
      value: info.verifiedContacts.email.value,
      href: info.verifiedContacts.email.href ?? `mailto:${info.verifiedContacts.email.value}`,
      note: info.verifiedContacts.email.note,
    });
  }
  if (info.verifiedContacts.officeAddress.value) {
    entries.push({
      key: "officeAddress",
      label: "Studio Address",
      value: info.verifiedContacts.officeAddress.value,
      href: info.verifiedContacts.googleMapsUrl.value ?? null,
      note: info.verifiedContacts.officeAddress.note,
    });
  }
  return entries;
}
