# Living Studio Asset Optimization Report — Phase 5B.1

**Audit Date:** 2026-12-24  
**Scope:** Raw CC0 3D furniture models, PBR material textures, HDRI lighting map, and Draco decoder hosting  
**Manifest:** `docs/living-studio/LIVING_STUDIO_ASSET_MANIFEST.json`

---

## 1. Payload Reduction Summary

| Category | Raw Source Size | Runtime Format | Optimized Disk Size | Budget Compliance |
| --- | --- | --- | --- | --- |
| **7 CC0 Hero Models** | `11.58 MB` (`11,626,852` B across glTF+bin+JPGs) | Binary `.glb` (`Draco` + `WebP <=512px`) | **`609,800` B** (`~595.5 KB`) | **-94.8% reduction** |
| **5 PBR Texture Sets (15 Maps)** | `14.94 MB` (`14,936,848` B raw JPG/ZIPs) | `WebP` (`1024px` wood/stone albedo; `512px` normal/roughness/plaster/linen) | **`398,654` B** (`~389.3 KB`) | **-97.3% reduction** |
| **1 Interior Daylight HDRI** | `1.56 MB` (`1,636,636` B) | `1K` RGBE Radiance `.hdr` | **`1,636,636` B** (`~1.56 MB`) | Verified on disk |
| **Total Scene Assets** | `28.20 MB` | Runtime disk sum | **`2,645,090` B** (`~2.52 MB`) | Inside `< 3.8 MB` target |
| **Live Browser Transfer (`next start`)** | Including local `/draco/*.wasm` & headers | Verified CDP `Network.loadingFinished` | **`2,696,036` B** (`~2.57 MB`) | **Under `3.8 MB` target & `4.5 MB` cap** |

---

## 2. Geometry & Draw-Call Optimization Techniques

1. **`gltf-transform` + `meshoptimizer` Simplification (`weld` + `simplify` + `draco`):**
   - `potted_plant_02`: `69,806` -> **`5,570` triangles** (`2.63 MB` -> `151.6 KB`).
   - `dining_chair_02`: `22,013` -> **`2,421` triangles** (`921.1 KB` -> `66.0 KB`); rendered as **4 instances via `THREE.InstancedMesh`** (`1` draw call).
   - `modern_wooden_cabinet`: `24,976` -> **`12,008` triangles** (`2.86 MB` -> `118.0 KB`).
   - `ceramic_vase_02`: `11,128` -> **`2,782` triangles** (`750.2 KB` -> `62.7 KB`).
   - `modern_ceiling_lamp_01`: `5,602` -> **`3,450` triangles** (`436.1 KB` -> `56.0 KB`).
   - `modern_arm_chair_01`: **`8,916` triangles** (`2.70 MB` -> `109.0 KB`).
   - `modern_coffee_table_01`: **`4,504` triangles** (`1.33 MB` -> `46.4 KB`).
2. **Architectural Instancing & Selective Shadow Casting (`ArchitecturalShell.tsx`, `HeroAssets.tsx`):**
   - East fluted walnut wall slats (`19` slats -> **`1` `InstancedMesh`** draw call) and North curtain-wall mullions (`6` mullions -> **`1` `InstancedMesh`** draw call).
   - Non-critical floor/ceiling/back-walls and tiny table decor set `castShadow={false}` so real-time shadow mapping renders only key silhouette blockers.
3. **Self-Hosted Draco WASM (`public/draco/`):**
   - Copied `draco_decoder.wasm`, `draco_wasm_wrapper.js`, and `draco_decoder.js` directly from installed `three` package so zero third-party `gstatic.com` network dependencies exist.

---

## 3. Material & Creative Inspection Corrections Applied

- Rejected initially tested ambientCG `Fabric061` (checkered plaid tweed pattern) and `PaintedPlaster017` (cracked cool grey) after individual visual inspection; replaced cleanly with verified CC0 Poly Haven **`rough_linen`** (warm oatmeal weave) and **`beige_wall_001`** (warm mineral plaster lifted `1.52×` to match `Warm Ivory #F5F3EE`).
- Set matte architectural roughness (`0.92–0.95`, `metalness: 0.0`) on travertine flooring and feature slabs and removed point light hotspots facing stone panels to prevent artificial plastic glossiness.
