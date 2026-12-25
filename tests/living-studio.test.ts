import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";
import { DESIGNS_DATA } from "../src/content/data/designs";
import { LIVING_STUDIO_SCENES } from "../src/content/data/services";
import {
  buildCatalogueConsultationMessage,
  resolveConsultationSceneContext,
} from "../src/features/consultation";
import {
  ARCHITECTURAL_HOTSPOTS,
  DEV_INSPECTION_PRESETS,
  DRACO_DECODER_PATH,
  GUIDED_CAMERA_STOPS,
  PAVILION_DIMENSIONS,
  STUDIO_PERFORMANCE_BUDGET,
  STUDIO_RUNTIME_ASSETS,
} from "../src/features/living-studio/config/sceneConfig";
import {
  countCustomizedElements,
  createInitialStudioOverrides,
  EDITABLE_STUDIO_ELEMENTS,
  STUDIO_COLOR_SWATCHES,
} from "../src/features/living-studio/config/studioComposerConfig";
import { detectStudioCapability } from "../src/features/living-studio/utils/capability";
import { disposeObject3D } from "../src/features/living-studio/utils/disposal";

describe("Living Studio Phase 5B.2 — Experience, Assets & Isolation", () => {
  it("keeps all declared runtime 3D assets, HDRI, textures, and local Draco decoders on disk within budgets", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const files: string[] = [
      STUDIO_RUNTIME_ASSETS.environmentHdr,
      ...Object.values(STUDIO_RUNTIME_ASSETS.models),
      ...Object.values(STUDIO_RUNTIME_ASSETS.textures).flatMap((t) => Object.values(t)),
    ];

    let totalBytes = 0;
    for (const rel of files) {
      const full = path.join(publicDir, rel.replace(/^\/+/, ""));
      expect(fs.existsSync(full), `Missing asset: ${rel}`).toBe(true);
      totalBytes += fs.statSync(full).size;
    }

    for (const f of ["draco_decoder.js", "draco_decoder.wasm", "draco_wasm_wrapper.js"]) {
      const full = path.join(publicDir, DRACO_DECODER_PATH.replace(/^\/+/, ""), f);
      expect(fs.existsSync(full), `Missing Draco decoder file: ${f}`).toBe(true);
    }

    expect(totalBytes).toBeLessThanOrEqual(STUDIO_PERFORMANCE_BUDGET.maxTransferBytes);
    expect(totalBytes).toBeLessThanOrEqual(STUDIO_PERFORMANCE_BUDGET.targetTransferBytes);
  });

  it("defines 6 guided architectural camera stops and 6 verified hotspots backed by existing assets", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    const publishedDesignSlugs = new Set(DESIGNS_DATA.map((d) => d.slug));

    expect(PAVILION_DIMENSIONS.width).toBe(11.5);
    expect(PAVILION_DIMENSIONS.depth).toBe(8.5);
    expect(PAVILION_DIMENSIONS.height).toBe(3.2);
    expect(DEV_INSPECTION_PRESETS).toHaveLength(8);
    expect(GUIDED_CAMERA_STOPS).toHaveLength(6);
    expect(ARCHITECTURAL_HOTSPOTS).toHaveLength(6);

    for (const stop of GUIDED_CAMERA_STOPS) {
      const imgPath = path.join(publicDir, stop.fallbackImageSrc.replace(/^\/+/, ""));
      expect(fs.existsSync(imgPath), `Missing fallback plate: ${stop.fallbackImageSrc}`).toBe(true);
      expect(stop.hotspotIds.length).toBeGreaterThan(0);
    }

    for (const spot of ARCHITECTURAL_HOTSPOTS) {
      const imgPath = path.join(publicDir, spot.photoSrc.replace(/^\/+/, ""));
      expect(fs.existsSync(imgPath), `Missing hotspot photo: ${spot.photoSrc}`).toBe(true);
      if (spot.relatedDesignSlug) {
        expect(publishedDesignSlugs.has(spot.relatedDesignSlug)).toBe(true);
      }
    }
  });

  it("resolves Living Studio consultation query params cleanly from the canonical chapter source", () => {
    const livingCtx = resolveConsultationSceneContext(
      "atelier-residence-concept",
      "stop-living",
      LIVING_STUDIO_SCENES
    );
    expect(livingCtx).not.toBeNull();
    expect(livingCtx?.stop?.label).toBe("Living Pavilion");

    const hotspotCtx = resolveConsultationSceneContext(
      "atelier-residence-concept",
      "stop-details",
      LIVING_STUDIO_SCENES,
      "hotspot-walnut-joinery"
    );
    expect(hotspotCtx?.stop?.label).toBe("Architectural Craftsmanship");
    expect(hotspotCtx?.hotspot?.title).toBe("Smoked Walnut & Fluted Joinery");

    // Ensure repository chapter labels stay strictly synchronized with sceneConfig stops
    expect(LIVING_STUDIO_SCENES[0]!.cameraStops.map((s) => s.label)).toEqual(
      GUIDED_CAMERA_STOPS.map((s) => s.label)
    );

    const msg = buildCatalogueConsultationMessage({
      sceneContext: hotspotCtx,
      publicOrigin: null,
    });
    expect(msg).toContain("The Living Studio");
    expect(msg).toContain("Architectural Craftsmanship");
    expect(msg).toContain("Smoked Walnut & Fluted Joinery");
    expect(msg).not.toMatch(/localhost|127\.0\.0\.1/i);

    const invalid = resolveConsultationSceneContext(
      "fake-scene",
      "stop-fake",
      LIVING_STUDIO_SCENES,
      "fake-hotspot"
    );
    expect(invalid).toBeNull();
  });

  it("isolates Three.js and GLB code away from homepage Atelier preview and catalogue", () => {
    const atelierSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/features/home/AtelierSection.tsx"),
      "utf8"
    );
    expect(atelierSrc).not.toMatch(/@react-three|from\s+["']three["']|\.glb/i);
  });

  it("safely reports server fallback when DOM/WebGL is absent", () => {
    const cap = detectStudioCapability();
    expect(cap.webglSupported).toBe(false);
    expect(cap.shouldPreferFallback).toBe(true);
  });

  it("disposes Three.js mesh geometries, materials, and texture maps cleanly on unmount", () => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const tex = new THREE.Texture();
    const mat = new THREE.MeshStandardMaterial({ map: tex });
    const geoSpy = vi.spyOn(geo, "dispose");
    const matSpy = vi.spyOn(mat, "dispose");
    const texSpy = vi.spyOn(tex, "dispose");

    const group = new THREE.Group();
    group.add(new THREE.Mesh(geo, mat));
    disposeObject3D(group);

    expect(geoSpy).toHaveBeenCalledOnce();
    expect(matSpy).toHaveBeenCalledOnce();
    expect(texSpy).toHaveBeenCalledOnce();
  });

  it("initializes Studio Composer defaults, swatches, and element customization counters cleanly", () => {
    expect(EDITABLE_STUDIO_ELEMENTS.length).toBeGreaterThanOrEqual(8);
    expect(STUDIO_COLOR_SWATCHES.length).toBeGreaterThanOrEqual(10);

    const overrides = createInitialStudioOverrides();
    expect(countCustomizedElements(overrides)).toBe(0);

    for (const spec of EDITABLE_STUDIO_ELEMENTS) {
      if (spec.movable) {
        expect(spec.bounds).toBeDefined();
        const pos = overrides[spec.id].position;
        expect(pos[0]).toBeGreaterThanOrEqual(spec.bounds!.minX);
        expect(pos[0]).toBeLessThanOrEqual(spec.bounds!.maxX);
        expect(pos[2]).toBeGreaterThanOrEqual(spec.bounds!.minZ);
        expect(pos[2]).toBeLessThanOrEqual(spec.bounds!.maxZ);
      }
    }

    overrides.sofa.color = "#77796B";
    overrides["coffee-table"].position = [0.65, 0.015, 1.15];
    expect(countCustomizedElements(overrides)).toBe(2);
  });
});
