/**
 * Consultation handoff helpers for Maheshwari Interiors.
 * Validates enquiry fields locally and constructs encoded WhatsApp / mailto links
 * without persisting personal data or auto-sending messages.
 */

export const DEFAULT_CONSULTATION_MESSAGE =
  "Hello Maheshwari Interiors, I would like to discuss an interior design project and book a free consultation. Please let me know how we can proceed.";

export interface ConsultationDraft {
  name: string;
  contact: string;
  location: string;
  requirements: string;
  savedDesignTitles?: string[];
  savedDesignLinks?: string[];
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationDraft, string>>;
}

export function validateConsultationDraft(draft: ConsultationDraft): ValidationResult {
  const errors: Partial<Record<keyof ConsultationDraft, string>> = {};
  if (!draft.name.trim()) errors.name = "Please enter your name.";
  if (!draft.contact.trim()) errors.contact = "Please enter a phone number or email.";
  if (!draft.location.trim()) errors.location = "Please share your project city or neighbourhood.";
  if (draft.requirements.trim().length < 10) {
    errors.requirements =
      "Please describe your space or requirements briefly (at least 10 characters).";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildConsultationMessage(draft: ConsultationDraft): string {
  const lines = [
    DEFAULT_CONSULTATION_MESSAGE,
    "",
    `Name: ${draft.name.trim()}`,
    `Contact: ${draft.contact.trim()}`,
    `Location: ${draft.location.trim()}`,
    `Project Notes: ${draft.requirements.trim()}`,
  ];
  if (draft.savedDesignTitles && draft.savedDesignTitles.length > 0) {
    lines.push(`Shortlisted Concepts: ${draft.savedDesignTitles.join(", ")}`);
  }
  if (draft.savedDesignLinks && draft.savedDesignLinks.length > 0) {
    lines.push(`Design References: ${draft.savedDesignLinks.join(", ")}`);
  }
  return lines.join("\n");
}

export function buildQuickWhatsAppUrl(
  verifiedDigits: string | null,
  customMessage: string = DEFAULT_CONSULTATION_MESSAGE
): string | null {
  if (!verifiedDigits) return null;
  const digits = verifiedDigits.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(customMessage)}`;
}

export function buildWhatsAppHandoffUrl(
  verifiedDigits: string | null,
  draft: ConsultationDraft
): string | null {
  if (!verifiedDigits) return null;
  const digits = verifiedDigits.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  const text = encodeURIComponent(buildConsultationMessage(draft));
  return `https://wa.me/${digits}?text=${text}`;
}
