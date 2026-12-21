import type { BusinessInfo } from "../types";

/**
 * Business identity and unverified contact placeholders.
 * No phone numbers, emails, addresses, testimonials, or metrics are fabricated.
 */
export const BUSINESS_INFO: BusinessInfo = {
  brandName: "Maheshwari Interior Works",
  legalName: null,
  locationScope: "Hyderabad, India (client confirmation pending on full trading details)",
  philosophy: "Minimal when still. Cinematic when moving.",
  provisionalTaglines: {
    hero: "Beyond spaces. Into living.",
    philosophy: "Designed around the way you live.",
    closing: "Your vision. Our canvas.",
    status: "provisional-pending-client",
  },
  verifiedContacts: {
    whatsapp: {
      value: null,
      status: "provisional-pending-client",
      note: "Awaiting verified WhatsApp Business number before consultation handoff activation.",
    },
    phone: {
      value: null,
      status: "provisional-pending-client",
      note: "Awaiting verified studio phone number.",
    },
    email: {
      value: null,
      status: "provisional-pending-client",
      note: "Awaiting verified studio email address.",
    },
    studioAddress: {
      value: null,
      status: "provisional-pending-client",
      note: "Awaiting verified Hyderabad studio address.",
    },
  },
  socials: [],
  processStages: [
    {
      id: "stage-discovery",
      stepNumber: "01",
      title: "Spatial Discovery & Brief",
      summary: "Provisional stage: understanding how occupants move, gather, rest, and store.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-concept",
      stepNumber: "02",
      title: "Architectural Concept & Materiality",
      summary: "Provisional stage: establishing spatial proportions, light, and material honesties.",
      status: "provisional-pending-client",
    },
    {
      id: "stage-detailing",
      stepNumber: "03",
      title: "Detailed Drawings & Execution",
      summary: "Provisional stage: translating approved concepts into buildable joinery and site craft.",
      status: "provisional-pending-client",
    },
  ],
};
