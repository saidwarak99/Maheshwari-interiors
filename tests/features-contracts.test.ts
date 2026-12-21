import { describe, expect, it } from "vitest";
import { parseSavedDesignIds, SAVED_DESIGNS_STORAGE_KEY } from "@features/catalogue";
import {
  buildConsultationMessage,
  buildWhatsAppHandoffUrl,
  validateConsultationDraft,
} from "@features/consultation";

describe("Feature Module Contracts", () => {
  it("parses versioned localStorage shortlist IDs safely", () => {
    expect(SAVED_DESIGNS_STORAGE_KEY).toBe("miw:saved:v1");
    expect(parseSavedDesignIds(null)).toEqual([]);
    expect(parseSavedDesignIds("not-json")).toEqual([]);
    expect(parseSavedDesignIds('{"wrong":"shape"}')).toEqual([]);
    expect(parseSavedDesignIds('["design-concept-01", "", 123]')).toEqual(["design-concept-01"]);
  });

  it("validates consultation draft and prevents WhatsApp handoff without verified destination", () => {
    const invalid = validateConsultationDraft({
      name: "",
      contact: "",
      location: "",
      requirements: "short",
    });
    expect(invalid.valid).toBe(false);
    expect(Object.keys(invalid.errors)).toHaveLength(4);

    const validDraft = {
      name: "Aarav",
      contact: "+91 90000 00000",
      location: "Jubilee Hills, Hyderabad",
      requirements: "Looking for 3BHK minimalist interior design and kitchen joinery.",
      savedDesignTitles: ["Ivory & Honed Travertine Living Concept"],
    };
    expect(validateConsultationDraft(validDraft).valid).toBe(true);
    expect(buildWhatsAppHandoffUrl(null, validDraft)).toBeNull();

    const url = buildWhatsAppHandoffUrl("+91 99999 88888", validDraft);
    expect(url).toContain("https://wa.me/919999988888?text=");
    expect(buildConsultationMessage(validDraft)).toContain("Shortlisted Concepts:");
  });
});
