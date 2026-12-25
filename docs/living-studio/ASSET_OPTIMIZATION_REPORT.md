# Living Studio Asset Optimization Report — Phase 5E

**Audit Date:** 2026-12-25  
**Scope:** CC0 3D furniture & courtyard flora models, honed/vein-cut travertine & architectural PBR textures, HDRI IBL lighting map, Draco decoder hosting, `InstancedMesh` + `BufferGeometryUtils.mergeGeometries` draw-call reduction, static contact shadow baking, and rendered Atelier stills  
**Manifest:** [LIVING_STUDIO_ASSET_MANIFEST.json](file:///C:/Users/sravy/OneDrive/Desktop/Interiors/docs/living-studio/LIVING_STUDIO_ASSET_MANIFEST.json)

---

## 1. Payload Reduction Summary

| Category | Raw Source Size | Runtime Format | Optimized Disk Size | Budget Compliance |
| --- | --- | --- | --- | --- |
| **9 CC0 3D Models (`2` instanced flora + `7` interior)** | `18,121,093` B (`~17.28 MB` across glTF+bin+JPGs) | Binary `.glb` (`Draco` + `WebP <=512px`) | **`795,868` B** (`~777.2 KB`) | **-95.6% reduction** |
| **6 PBR Texture Sets (`18` Maps from `5` CC0 sources)** | `15,159,571` B (`~14.46 MB` raw JPG/ZIPs) | `WebP` (`1024px` wood/stone albedo; `512px` normal/roughness/plaster/linen/stone) | **`377,028` B** (`~368.2 KB`) | **-97.5% reduction** |
| **1 Interior Daylight HDRI** | `1,636,636` B (`~1.56 MB`) | `1K` RGBE Radiance `.hdr` | **`1,636,636` B** (`~1.56 MB`) | Verified on disk |
| **Total Scene Assets** | `34,917,300` B (`~33.30 MB`) | Runtime disk sum | **`2,809,532` B** (`~2.68 MB`) | **Well inside `< 3.8 MB` target** |

---

## 2. Phase 5D Geometry & Asset Replacements

1. **Courtyard Botanical Flora (`CourtyardExterior.tsx` — Poly Haven CC0):**
   - `courtyard-pachira-01.glb` (`pachira_aquatica_01`, `5,138,831` B raw -> **`144,488` B**, **`11,860` tris** via Draco + `256px` WebP + `simplify 0.16`): Rendered as **2 instanced instances via `THREE.InstancedMesh`** (`alphaTest: 0.42`, `DoubleSide`).
   - `courtyard-shrub-02.glb` (`shrub_02`, `1,966,425` B raw -> **`62,476` B**, **`3,636` tris** via Draco + `256px` WebP + `simplify 0.14`): Rendered as **4 instanced border clusters in 1 GPU draw call** via `THREE.InstancedMesh`.
   - Rejected `tree_small_02` (`95.1 MB` `.bin` / `2M+` vertices) due to budget overflow.
2. **Lounge Chair Upgrade (`HeroAssets.tsx` — Poly Haven CC0):**
   - Replaced `modern_arm_chair_01` (`109,020` B · `8,916` tris) with **`mid-century-lounge-chair.glb`** (`2,087,019` B raw -> **`88,124` B** · **`3,996` tris**), reducing asset weight by `20,896` B and triangle load by `4,920` triangles while adding walnut shell & cognac leather realism.
3. **Retained Interior Models (`HeroAssets.tsx` — Poly Haven CC0):**
   - `modern-wooden-cabinet.glb` (`118,048` B · `12,008` tris)
   - `dining-chair-02.glb` (`66,032` B · `2,421` tris; **4 instanced via `InstancedMesh`** = `1` draw call)
   - `modern-ceiling-lamp-01.glb` (`56,016` B · `3,450` tris)
   - `ceramic-vase-02.glb` (`62,692` B · `2,782` tris)
   - `modern-coffee-table-01.glb` (`46,424` B · `4,504` tris)
   - `potted-plant-02.glb` (`151,568` B · `5,570` tris)

---

## 3. Texture & Procedural Architecture Refinements

- **Travertine Separation (`ambientCG Travertine001` — `3,515,593` B raw ZIP):**
  - `travertine-honed-{color,normal,roughness}.webp` (**`12,850` B** combined): Warmer alabaster staggered ashlar pavers (`4.2 × 3.1` repeat, `roughness: 0.95`) with subdued natural mineral veining.
  - `travertine-wall-{color,normal,roughness}.webp` (**`31,850` B** combined): Warm mineral vein-cut monolithic slabs (`1.5 × 1.5` repeat, `roughness: 0.91`) on Zone 04 feature wall and entrance jambs.
- **Architectural Draw-Call Merging & Zero-Leak Grounding (`ArchitecturalShell.tsx`, `SculptedSofa.tsx`, `LivingStudioSceneGraph.tsx`):**
  - `SculptedSofa.tsx`: Crowned vertex-sculpted cushion geometry (`smoothPositionNormals` welding split corner seam normals, `uvScale = 2.85`, linen normal relief `1.24`) merged cleanly into **3 draw calls**.
  - `ArchitecturalShell.tsx`: Merged wall/floor `1.8cm` recessed shadow-gap skirting into `mergedNorthSillsGeo` and consolidated fluted walnut slats (`1` `InstancedMesh`) + curtain-wall mullions (`1` `InstancedMesh`) + linen artwork backing.
  - `DynamicContactShadows`: Single persistent `512px` RenderTarget pair (`rt` / `rtBlur`, disposed cleanly on unmount) with debounced `180ms` post-placement re-baking (`0` FBO/texture accumulation across edits) + `ShadowMapStabilizer` (bakes `2048px` directional shadow map for frames 1–4 then freezes `shadowMap.autoUpdate = false`).
- **Homepage & Walkthrough Renders (`public/images/studio/atelier-studio-*.webp`):**
  - Regenerated all 4 UI-free WebGL frames (`480w`, `768w`, `1080w`, `1344w`, **`509,958` B** across all 16 files; `30.9–69.5 KB` per `1344w` frame) so Homepage Chapter 05 showcases Phase 5E visuals with zero homepage WebGL/GLB requests.
