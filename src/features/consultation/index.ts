import type {
  CameraStop,
  DesignItem,
  LivingStudioScene,
  Project,
  SceneHotspot,
  ServiceItem,
} from "@content/types";

/**
 * Consultation handoff helpers for Maheshwari Interiors.
 * Validates enquiry fields and incoming design/project identifiers locally and
 * constructs encoded WhatsApp / mailto links without persisting personal data or
 * claiming an automatic submission.
 */

export const DEFAULT_CONSULTATION_MESSAGE =
  "Hello Maheshwari Interiors, I would like to discuss an interior design project and schedule a consultation. Please let me know how we can proceed.";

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

/**
 * Validates incoming URL tokens (`design`, `designs`, or `collection`) against published
 * catalogue data, discarding unknown, malformed, or unpublished items.
 */
export function resolveConsultationDesigns(
  tokens: string[],
  publishedDesigns: DesignItem[]
): DesignItem[] {
  if (tokens.length === 0 || publishedDesigns.length === 0) return [];
  const seenIds = new Set<string>();
  const resolved: DesignItem[] = [];

  for (const rawToken of tokens) {
    const clean = rawToken.trim().toLowerCase();
    if (!clean) continue;
    const match = publishedDesigns.find(
      (item) => item.slug.toLowerCase() === clean || item.id.toLowerCase() === clean
    );
    if (match && !seenIds.has(match.id)) {
      seenIds.add(match.id);
      resolved.push(match);
    }
  }
  return resolved;
}

export function resolveConsultationSceneContext(
  sceneToken: string,
  stopToken: string,
  scenes: LivingStudioScene[],
  hotspotToken: string = ""
): { scene: LivingStudioScene; stop: CameraStop | null; hotspot: SceneHotspot | null } | null {
  const cleanScene = sceneToken.trim().toLowerCase();
  if (!cleanScene) return null;
  const matchedScene = scenes.find(
    (s) => s.slug.toLowerCase() === cleanScene || s.id.toLowerCase() === cleanScene
  );
  if (!matchedScene) return null;

  const cleanStop = stopToken.trim().toLowerCase();
  const matchedStop = cleanStop
    ? matchedScene.cameraStops.find((st) => st.id.toLowerCase() === cleanStop) ?? null
    : null;

  const cleanHotspot = hotspotToken.trim().toLowerCase();
  const matchedHotspot = cleanHotspot
    ? matchedScene.hotspots.find((h) => h.id.toLowerCase() === cleanHotspot) ?? null
    : null;

  return { scene: matchedScene, stop: matchedStop, hotspot: matchedHotspot };
}

export function resolveConsultationService(
  serviceToken: string,
  services: ServiceItem[]
): ServiceItem | null {
  const clean = serviceToken.trim().toLowerCase();
  if (!clean || services.length === 0) return null;
  return (
    services.find(
      (s) => s.slug.toLowerCase() === clean || s.id.toLowerCase() === clean
    ) ?? null
  );
}

/**
 * Builds a concise, human-readable consultation message for selected catalogue designs,
 * a verified project reference, an active Living Studio viewpoint/hotspot, or a service discipline.
 * Includes absolute shareable URLs only when a verified non-localhost `publicOrigin` is supplied.
 */
export function buildCatalogueConsultationMessage(options: {
  designs?: DesignItem[];
  project?: Project | null;
  collectionName?: string | null;
  service?: ServiceItem | null;
  sceneContext?: {
    scene: LivingStudioScene;
    stop: CameraStop | null;
    hotspot?: SceneHotspot | null;
  } | null;
  publicOrigin?: string | null;
}): string {
  const {
    designs = [],
    project = null,
    collectionName = null,
    service = null,
    sceneContext = null,
    publicOrigin = null,
  } = options;
  const base =
    publicOrigin && !/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(publicOrigin)
      ? publicOrigin.replace(/\/+$/, "")
      : null;

  if (sceneContext) {
    const stopLabel = sceneContext.stop
      ? ` — ${sceneContext.stop.stepNumber ? `${sceneContext.stop.stepNumber}. ` : ""}${sceneContext.stop.label}`
      : "";
    const hotspotLabel = sceneContext.hotspot ? ` (${sceneContext.hotspot.title})` : "";
    const sceneRef = base ? ` (${base}/living-studio)` : "";
    return `Hello Maheshwari Interiors, I explored The Living Studio${stopLabel}${hotspotLabel}${sceneRef} and would like to discuss a similar spatial direction and schedule a consultation.`;
  }

  if (project) {
    const projectRef = base ? ` (${base}/projects/${project.slug})` : "";
    return `Hello Maheshwari Interiors, I would like to discuss a project inspired by "${project.title}"${projectRef}. Could we schedule a consultation?`;
  }

  if (designs.length === 1) {
    const design = designs[0]!;
    const designRef = base ? ` (${base}/designs/${design.slug})` : "";
    return `Hello Maheshwari Interiors, I saved "${design.title}" from the Showroom${designRef} and would like to discuss a similar direction for my space.`;
  }

  if (designs.length > 1) {
    const limited = designs.slice(0, 8);
    const itemsList = limited
      .map((d, i) => {
        const ref = base ? ` (${base}/designs/${d.slug})` : "";
        return `${i + 1}. ${d.title}${ref}`;
      })
      .join("\n");
    return `Hello Maheshwari Interiors, I would like to schedule a consultation around these Showroom concepts:\n${itemsList}`;
  }

  if (collectionName && collectionName.trim().length > 0) {
    return `Hello Maheshwari Interiors, I would like to discuss a custom "${collectionName.trim()}" requirement and schedule a consultation.`;
  }

  if (service) {
    const serviceRef = base ? ` (${base}/services/${service.slug})` : "";
    const article = /^[aeiou]/i.test(service.title) ? "an" : "a";
    return `Hello Maheshwari Interiors, I would like to discuss ${article} ${service.title} project${serviceRef} and schedule a free consultation.`;
  }

  return DEFAULT_CONSULTATION_MESSAGE;
}

export function buildCatalogueConsultationHref(designs: DesignItem[]): string {
  if (designs.length === 0) return "/consultation";
  if (designs.length === 1) {
    return `/consultation?design=${encodeURIComponent(designs[0]!.slug)}`;
  }
  const slugs = designs.map((d) => d.slug).join(",");
  return `/consultation?designs=${encodeURIComponent(slugs)}`;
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
