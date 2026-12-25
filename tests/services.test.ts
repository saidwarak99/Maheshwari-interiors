import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SERVICES_DATA } from "@content/data/services";
import { contentRepo } from "@content/repositories";
import {
  buildCatalogueConsultationMessage,
  resolveConsultationService,
} from "@features/consultation";
import {
  BEYOND_AESTHETICS_CONTENT,
  buildSpatialDisciplines,
  getNextServiceTabIndex,
  MATERIAL_ATELIER_CONTENT,
  SERVICES_CLOSING_CONTENT,
  SERVICES_ENTRANCE_CONTENT,
  SPATIAL_EXPERIENCES_HEADER,
} from "@features/services";

const ROOT = path.resolve(import.meta.dirname, "..");

function hasValidWebpHeader(filePath: string): boolean {
  const fd = fs.openSync(filePath, "r");
  try {
    const buf = Buffer.alloc(12);
    fs.readSync(fd, buf, 0, 12, 0);
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  } finally {
    fs.closeSync(fd);
  }
}

describe("Phase 6A — Services Exhibition Content, Assets & Isolation", () => {
  it("maps the three verified services cleanly to spatial disciplines with valid detail & consultation routes", async () => {
    const [services, mediaList] = await Promise.all([
      contentRepo.services.listServices(),
      contentRepo.media.listMedia(),
    ]);

    expect(services.map((s) => s.slug)).toEqual(["residential", "commercial", "office"]);
    const disciplines = buildSpatialDisciplines(
      services,
      new Map(mediaList.map((m) => [m.id, m]))
    );

    expect(disciplines).toHaveLength(3);
    expect(disciplines.map((d) => `${d.displayNumber}:${d.slug}:${d.headline}`)).toEqual([
      "01:residential:Spaces to call home.",
      "02:commercial:Spaces that define brands.",
      "03:office:Spaces that inspire work.",
    ]);

    for (const discipline of disciplines) {
      expect(discipline.detailHref).toBe(`/services/${discipline.slug}`);
      expect(discipline.consultationHref).toBe(`/consultation?service=${discipline.slug}`);
      expect(discipline.subcategories.length).toBeGreaterThanOrEqual(3);
      expect(discipline.imageDisclosure.toLowerCase()).toContain("conceptual");
    }

    expect(SPATIAL_EXPERIENCES_HEADER.defaultSlug).toBe("residential");
  });

  it("verifies all Services page imagery exists on disk as valid WebP without /living-studio/ requests", async () => {
    const [services, mediaList] = await Promise.all([
      contentRepo.services.listServices(),
      contentRepo.media.listMedia(),
    ]);
    const disciplines = buildSpatialDisciplines(
      services,
      new Map(mediaList.map((m) => [m.id, m]))
    );

    const imagePaths = [
      SERVICES_ENTRANCE_CONTENT.desktopImage.src,
      SERVICES_ENTRANCE_CONTENT.mobileImage.src,
      ...disciplines.flatMap((d) =>
        d.image.mobileSrc ? [d.image.src, d.image.mobileSrc] : [d.image.src]
      ),
      ...MATERIAL_ATELIER_CONTENT.categories.flatMap((c) => [
        ...(c.tileImage ? [c.tileImage.src] : []),
        c.previewImage.src,
        c.detailPlate.src,
      ]),
      BEYOND_AESTHETICS_CONTENT.studioImage.src,
      SERVICES_CLOSING_CONTENT.desktopImage.src,
      SERVICES_CLOSING_CONTENT.mobileImage.src,
    ];

    for (const rel of imagePaths) {
      expect(rel).not.toContain("/living-studio/");
      const diskPath = path.join(ROOT, "public", rel.replace(/^\/+/, ""));
      expect(fs.existsSync(diskPath), `Missing Services image: ${rel}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(0);
      expect(hasValidWebpHeader(diskPath), `Invalid WebP header: ${rel}`).toBe(true);
    }
  });

  it("provides six Material Atelier categories and four Beyond Aesthetics principles with conceptual disclosures", () => {
    expect(MATERIAL_ATELIER_CONTENT.categories).toHaveLength(6);
    expect(MATERIAL_ATELIER_CONTENT.categories.map((c) => c.name)).toEqual([
      "Natural Wood",
      "Stone & Travertine",
      "Fabric & Upholstery",
      "Glass",
      "Metal Finishes",
      "Architectural Surfaces",
    ]);
    expect(MATERIAL_ATELIER_CONTENT.disclosure.toLowerCase()).toContain("conceptual");

    expect(BEYOND_AESTHETICS_CONTENT.principles).toHaveLength(4);
    expect(BEYOND_AESTHETICS_CONTENT.ctaHref).toBe("/process");
    expect(BEYOND_AESTHETICS_CONTENT.drawingDisclosure.toLowerCase()).toContain("conceptual");
    expect(SERVICES_CLOSING_CONTENT.primaryCtaHref).toBe("/consultation");
    expect(SERVICES_CLOSING_CONTENT.secondaryCtaHref).toBe("/designs");
  });

  it("isolates Three.js and Living Studio runtime modules away from /services", () => {
    const servicesFiles = [
      "src/app/services/page.tsx",
      "src/features/services/ServicesEntrance.tsx",
      "src/features/services/SpatialExperienceExplorer.tsx",
      "src/features/services/MaterialAtelier.tsx",
      "src/features/services/BeyondAesthetics.tsx",
      "src/features/services/ServicesClosing.tsx",
      "src/features/services/servicesContent.ts",
      "src/features/services/servicesMotion.ts",
    ];

    for (const rel of servicesFiles) {
      const source = fs.readFileSync(path.join(ROOT, rel), "utf8");
      expect(source, `Forbidden 3D import in ${rel}`).not.toMatch(
        /@react-three|from\s+["']three["']|features\/living-studio|\.glb|\.hdr/i
      );
    }
  });

  it("handles keyboard service tablist navigation and service consultation query resolution", () => {
    expect(getNextServiceTabIndex(0, 3, "ArrowDown")).toBe(1);
    expect(getNextServiceTabIndex(2, 3, "ArrowDown")).toBe(0);
    expect(getNextServiceTabIndex(0, 3, "ArrowUp")).toBe(2);
    expect(getNextServiceTabIndex(1, 3, "Home")).toBe(0);
    expect(getNextServiceTabIndex(0, 3, "End")).toBe(2);
    expect(getNextServiceTabIndex(1, 3, "Enter")).toBeNull();

    const officeService = resolveConsultationService("office", SERVICES_DATA);
    expect(officeService?.slug).toBe("office");
    expect(resolveConsultationService("non-existent", SERVICES_DATA)).toBeNull();

    const message = buildCatalogueConsultationMessage({
      service: officeService,
      publicOrigin: null,
    });
    expect(message).toContain("Office Interior Design");
    expect(message).toContain("consultation");
  });
});
