# Asset Sourcing, Licensing & Compression Pipeline Specification

**Document:** `docs/living-studio/ASSET_REQUIREMENTS.md`  
**Asset Provenance Policy:** Every asset introduced in Phase 5B must have a verified commercial-compatible license (`CC0-1.0` preferred), documented source URL, SHA-256 checksum, triangle/texture stats recorded in `docs/content-audit/ASSET_MANIFEST.json`, and explicit `conceptual-3d-study` classification.

---

## 1. Required 3D Geometry Assets (`CC0` Sourced + Bespoke Architectural Shell)

Because Blender is not currently installed on the development workstation, the Phase 5B implementation can either:
- **Path 1 (Preferred for Phase 5B authoring):** Install open-source **Blender (`4.x LTS`)** locally (no cost) to assemble, bake soft architectural ambient occlusion onto a lightweight UV lightmap (`uv1`), trim excess furniture mesh sub-parts, and export a single Draco-compressed `.glb`, **or**
- **Path 2 (Pure TypeScript Procedural Shell + Individual Prop GLBs):** Build the clean planar architectural shell walls/ceiling/floor/mullions cleanly via Three.js `BoxGeometry`/`ExtrudeGeometry` modules dressed with `ambientCG` CC0 WebP/KTX2 PBR maps, loading `3–5` tiny standalone CC0 Poly Haven `.glb` hero pieces cleanly inside `useGLTF`. *(Note: Path 1 single-baked `.glb` produces markedly superior soft interior bounce shadows and baked Ambient Occlusion at lower runtime GPU draw calls and is recommended if Blender LTS is permitted during Phase 5B.)*

### Exact Conceptual Prop & Architectural List (Poly Haven CC0 Candidates Verified)

| Zone / Element | Asset Source & Candidate Name | Verified License | Intended Post-Decimation Budget | Notes |
| --- | --- | --- | --- | --- |
| **Zone 01: Envelope** | Custom Architectural Shell (walls, stepped cove ceiling, shadow-gap trims, window frames, walnut pivot door) | First-party (`Maheshwari Interiors`) | `<= 6,500 tris` | Procedural or Blender-authored around exact `11.5m × 8.5m × 3.2m` floor plan |
| **Zone 02: Sofa** | Poly Haven (`Sofa_01` / `Sofa_02` / `Sofa_03`) | **CC0** (`polyhaven.com/models/furniture`) | `<= 22,000 tris` | Re-tint base linen texture neutrally (`#D5CEC2`) without modifying silhouette unfairly |
| **Zone 02: Lounge Chair** | Poly Haven (`Modern Arm Chair 01` or `armchair`) | **CC0** | `<= 12,000 tris` | Asymmetric accent chair angled toward East joinery wall |
| **Zone 02: Coffee Table** | Bespoke travertine plinth block (`Box + subtle chamfer`) OR Poly Haven (`coffee_table`) | First-party / **CC0** | `<= 3,000 tris` | Monolithic honed stone slab aesthetic |
| **Zone 03: Dining Table & Chairs** | Poly Haven (`Wooden Table 02` / `dining_table` + matching dining chair quartet) | **CC0** | `<= 20,000 tris` total (instanced chairs) | Instanced `THREE.InstancedMesh` reduces draw calls from 4 to 1 |
| **Zone 03: Pendant Light** | Poly Haven (`Modern Ceiling Lamp 01` or `Chandelier_02`) | **CC0** | `<= 6,500 tris` | Suspended over Zone 03 dining table at `Y = 2.15m` |
| **Zone 04: Joinery & Plinth** | Custom Fluted Walnut Feature Wall + Niche Shelving + Ceramic Vase (`vase` prop) | First-party / **CC0** | `<= 10,000 tris` | Fluted verticals baked cleanly via normal map + light geometry |

---

## 2. PBR Textures & Environment Lighting (`ambientCG` & `Poly Haven` CC0)

| Slot | Source & Material Family | Target Resolution (Desktop / Mobile) | Maps Used | Compressed Format Target |
| --- | --- | --- | --- | --- |
| **Floor Slab** | `ambientCG` (`Travertine` series) | `1024×1024` | Albedo, Normal (`1024` or `512`), Roughness (`512` packed) | WebP / BasisU KTX2 (`<= 280 KB`) |
| **Plaster Walls** | `ambientCG` (`Plaster` / `Painted Plaster`) | `512×512` (tiled `3×`) | Albedo (`Warm Ivory`), Roughness, soft Normal | WebP / KTX2 (`<= 140 KB`) |
| **Walnut & Smoked Oak** | `ambientCG` (`Wood` fine walnut/oak series) | `1024×1024` | Albedo, Normal, Roughness | WebP / KTX2 (`<= 240 KB`) |
| **Linen Upholstery / Rug** | `ambientCG` (`Fabric` woven linen) | `512×512` (tiled) | Albedo, Normal, Roughness | WebP / KTX2 (`<= 120 KB`) |
| **Environment IBL (Lighting)** | `Poly Haven` Indoor Daylight HDRI (`hdris/interiors/residential`) | `1K` equirectangular (`1024×512`, or `512×256` HDR/EXR) | PMREM prefiltered IBL only (soft warm window reflection & bounce) | `.hdr` (`<= 450 KB` compressed 1K) |

---

## 3. Existing Photographic Detail & Fallback Assets (Ready in Repo — `0 KB` Net New Image Cost)

Under Strategy C, all six interactive hotspots and photographic fallback cards map cleanly to already-verified, local WebP assets in `public/images/`:

- **Threshold / Studio Overview:** `media-atelier-concept` (`/images/studio/atelier-living-studio-teaser-1344w.webp`)
- **Entrance Walnut Door:** `media-door-01-walnut-pivot` (`/images/catalogue/showroom-main-doors-01-walnut-pivot-1152w.webp`)
- **Living Space Pavilion:** `media-room-living-rooms` (`/images/catalogue/gallery-01-living-pavilion-1152w.webp`)
- **Dining Transition:** `media-gallery-05-dining` (`/images/catalogue/gallery-05-art-of-gathering-1152w.webp`)
- **Natural Stone Plinth:** `material-01-natural-stone` (`/images/materials/material-01-natural-stone.webp` — or existing path in `media.ts`)
- **Timber Joinery & Finishes:** `material-02-timber-joinery` & `material-04-architectural-finishes`

---

## 4. Compression & Optimization Toolchain (Phase 5B Gate)

Before placing any `.glb` inside `public/models/living-studio/`:
1. **Archive Raw Sources:** Store unmodified downloaded `.blend`/`.glb`/`.hdr` masters inside `assets-source/living-studio/` (gitignored raw archive) with `LICENSE.txt` & source metadata.
2. **Pack & Optimize via `@gltf-transform/cli`:**
   - Merge duplicate materials, prune unused nodes, `dedup()`.
   - Apply **Draco** or **Meshopt** geometry compression (`-c draco` / `meshopt` with WASM decoder hosted locally under `public/draco/`—no external CDN fetch!).
   - Resize all textures `<= 1024px` (`<= 512px` for secondary ambient/roughness channels) and convert to WebP / KTX2.
3. **Manifest Compliance:** Record `id`, `path`, `sourceUrl`, `creator`, `license`, `attributionRequired`, `rawSizeBytes`, `compressedSizeBytes`, `triangleCount`, and `sha256` inside `docs/content-audit/ASSET_MANIFEST.json`.
