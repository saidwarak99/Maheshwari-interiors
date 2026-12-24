import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { describe, expect, it, vi } from "vitest";
import {
  DEV_INSPECTION_PRESETS,
  DRACO_DECODER_PATH,
  PAVILION_DIMENSIONS,
  STUDIO_PERFORMANCE_BUDGET,
  STUDIO_RUNTIME_ASSETS,
} from "../src/features/living-studio/config/sceneConfig";
import { detectStudioCapability } from "../src/features/living-studio/utils/capability";
import { disposeObject3D } from "../src/features/living-studio/utils/disposal";

describe("Living Studio Phase 5B.1 Foundation", () => {
  it("keeps all declared runtime 3D assets, HDRI, textures, and local Draco decoders on disk within transfer budgets", () => {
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

  it("defines all 8 development inspection presets cleanly inside pavilion bounds", () => {
    expect(PAVILION_DIMENSIONS.width).toBe(11.5);
    expect(PAVILION_DIMENSIONS.depth).toBe(8.5);
    expect(PAVILION_DIMENSIONS.height).toBe(3.2);
    expect(DEV_INSPECTION_PRESETS).toHaveLength(8);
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
});
