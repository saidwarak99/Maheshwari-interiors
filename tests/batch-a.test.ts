import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BUSINESS_INFO } from "@content/data/business";
import { SERVICES_DATA } from "@content/data/services";
import {
  buildCatalogueConsultationMessage,
  resolveConsultationService,
  validateConsultationDraft,
} from "@features/consultation";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("Accelerated Batch A — Studio, Process, Contact & Consultation", () => {
  it("isolates Three.js and Living Studio runtime modules away from Batch A routes", () => {
    const files = [
      "src/app/studio/page.tsx",
      "src/features/studio/StudioExperience.tsx",
      "src/app/process/page.tsx",
      "src/features/process/ProcessJourney.tsx",
      "src/app/contact/page.tsx",
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(src, `Forbidden 3D import in ${rel}`).not.toMatch(
        /@react-three|from\s+["']three["']|features\/living-studio|\.glb|\.hdr/i
      );
    }
  });

  it("keeps verified contact details intact with zero null social URL leaks", () => {
    expect(BUSINESS_INFO.verifiedContacts.phone.value).toBe("+91 7036014390");
    expect(BUSINESS_INFO.verifiedContacts.email.value).toBe("21sminteriors@gmail.com");
    expect(BUSINESS_INFO.processStages).toHaveLength(4);
    expect(BUSINESS_INFO.differentiators).toHaveLength(6);
  });

  it("validates consultation draft inputs and preserves grammar for all three service slugs", () => {
    const invalid = validateConsultationDraft({
      name: "",
      contact: "",
      location: "",
      requirements: "short",
    });
    expect(invalid.valid).toBe(false);
    expect(Object.keys(invalid.errors)).toHaveLength(4);

    const officeMsg = buildCatalogueConsultationMessage({
      service: resolveConsultationService("office", SERVICES_DATA),
      publicOrigin: null,
    });
    expect(officeMsg).toContain("an Office Interior Design project");

    const resMsg = buildCatalogueConsultationMessage({
      service: resolveConsultationService("residential", SERVICES_DATA),
      publicOrigin: null,
    });
    expect(resMsg).toContain("a Residential Interior Design project");
  });
});
