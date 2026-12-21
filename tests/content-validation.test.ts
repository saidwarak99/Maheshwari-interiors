import { describe, expect, it } from "vitest";
import { DESIGNS_DATA } from "@content/data/designs";
import { MEDIA_ASSETS } from "@content/data/media";
import { PROJECTS_DATA } from "@content/data/projects";
import { LIVING_STUDIO_SCENES, SERVICES_DATA } from "@content/data/services";
import { DESIGN_STYLES, MATERIAL_SPECS, ROOM_CATEGORIES } from "@content/data/taxonomy";
import { validateContentBundle } from "@content/validation";

describe("Local Content Integrity & Validation", () => {
  it("validates the Phase 1 local content bundle with zero issues", () => {
    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: PROJECTS_DATA,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
    });

    expect(issues).toEqual([]);
  });

  it("rejects publishing an unverified project", () => {
    const invalidProjects = PROJECTS_DATA.map((p) => ({
      ...p,
      verified: false,
      published: true,
    }));

    const issues = validateContentBundle({
      media: MEDIA_ASSETS,
      roomCategories: ROOM_CATEGORIES,
      designStyles: DESIGN_STYLES,
      materials: MATERIAL_SPECS,
      projects: invalidProjects,
      designs: DESIGNS_DATA,
      services: SERVICES_DATA,
      scenes: LIVING_STUDIO_SCENES,
    });

    expect(issues.some((issue) => issue.message.includes("published without verification"))).toBe(true);
  });
});
