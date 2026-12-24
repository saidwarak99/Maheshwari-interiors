# Asset Feasibility Analysis — Strategies A, B & C

**Document:** `docs/living-studio/ASSET_FEASIBILITY.md`  
**Audit Method:** Direct workspace inspection + license/catalog verification across Poly Haven, ambientCG, and Sketchfab (zero paid APIs, zero large asset downloads during planning).

---

## 1. Current Workspace & Tooling Baseline

- **3D Assets in Repository:** None (`0` `.glb`, `.gltf`, `.hdr`, `.exr`, `.ktx2`, `.bin`, `.obj`, `.fbx` files exist anywhere in `src/` or `public/`).
- **Existing Fallback / Reference Assets:** `public/images/studio/atelier-living-studio-teaser-{480w,768w,1080w,1344w}.webp` + full suite of conceptual photographs across `public/images/editorial/`, `public/images/catalogue/`, and `public/images/materials/` (all cleanly licensed as conceptual references).
- **Local Authoring Environment:** Node.js `v24.14.0` + `sharp` are available locally; Blender (`C:\Program Files\Blender Foundation`) is **not currently installed** locally.

---

## 2. Candidate Strategy Evaluation

### Strategy A — Single Complete External GLB Environment
Source one pre-built complete interior architecture GLB (e.g., downloadable Sketchfab scene) and render it directly.

- **Verified Reality Check:**
  - **Poly Haven (`polyhaven.com`):** Verified 100% CC0 public domain, however Poly Haven supplies individual furniture props, PBR materials, and HDRIs—**not** whole multi-zone furnished luxury residential interiors in a single GLB.
  - **Sketchfab (`sketchfab.com`):** Hosts downloadable CC0 and CC-BY interior scenes, but complete furnished architectural scenes almost universally suffer one or more disqualifying issues: massive unoptimized payloads (`15–65 MB`), `300k–1.5M+` raw polygons, inconsistent UV packing, mandatory third-party CC-BY attribution that conflicts with Maheshwari Interiors' bespoke aesthetic, or off-brand styles (stark industrial lofts, heavy marble palaces, dark gaming rooms) lacking our entrance + living + dining + walnut joinery sequence.
- **Verdict:** **Rejected.** Unreliable licensing clarity for seamless brand ownership, poor mobile download efficiency, and weak alignment with the approved four-zone composition.

---

### Strategy B — Pure Modular Architectural Assembly (Bespoke Shell + CC0 Props & PBR)
Construct the architectural envelope cleanly via parametric/Blender GLB (`~30k` tris walls/floor/windows/pivot door/joinery wall) dressed with **ambientCG** CC0 PBR maps + selectively optimized **Poly Haven** CC0 furniture props (`Sofa_01/02/03`, `Modern Arm Chair 01`, `Wooden Table 02`, `Modern Ceiling Lamp 01`) + baked lightmaps / indoor **Poly Haven CC0 HDRI** IBL.

- **Strengths:** 100% CC0 license cleanliness (no third-party artist watermark/attribution obligations on client UI); tailored 4-zone dimensions and palette alignment (`Warm Ivory`, `Honed Travertine`, `Smoked Walnut`); clean geometric framing for camera stops without hidden wall clipping; compressible via Draco + KTX2/WebP into `~3.2–4.5 MB`.
- **Weakness:** In pure real-time WebGL without `4K` textures (which exceed mobile memory budgets), ultra-close material stops (`Zone 04 — Architectural Details`: micro timber grain, stone porosity, woven linen bouclé weave) look noticeably smoother/lower-resolution on mobile GPUs than photographic editorials.

---

### Strategy C — Hybrid Spatial Experience *(Recommended Strategy)*
**Combine Strategy B's lightweight modular CC0 3D pavilion with synchronized high-resolution conceptual photographic inspection views and zero-WebGL photographic mode.**

- **How Hybrid Works in Practice:**
  1. **Spatial Backbone:** Uses the lightweight custom architectural shell (`<= 3.8 MB` total transferred over Draco GLB + `512–1024px` KTX2/WebP + compact `1K` CC0 HDRI PMREM environment) so desktop and capable mobile devices experience genuine smooth 3D movement across all 4 zones (Entrance -> Living -> Dining -> Joinery Wall) and bounded **Free Exploration**.
  2. **Tactile Photographic Elevation (`Zone 04` & Hotspots):** Whenever a visitor selects a tactile material hotspot or detail viewpoint, a restrained non-blocking architectural inspection card displays an existing high-resolution photographic study (`Natural Stone`, `Timber & Joinery`, `Tactile Fabrics`, `Architectural Finishes`, `Walnut Pivot Entrance`) synced seamlessly alongside the 3D framing—delivering genuine luxury realism without loading `4K` PBR texture packs onto mobile GPUs.
  3. **Instant Photographic Fallback:** Devices with `prefers-reduced-motion: reduce`, disabled WebGL, weak GPU tier, or users choosing *"Explore Photographic Tour"* stay in a clean, fast architectural viewpoint explorer driven purely by curated WebP frames—zero wasted GPU power.

---

## 3. 11-Dimension Comparison Matrix

| Evaluation Criterion | Strategy A (Single External GLB) | Strategy B (Pure Modular CC0 3D) | Strategy C (Hybrid Spatial + Photographic) |
| --- | --- | --- | --- |
| **Visual Realism** | Variable (high in Blender screenshots, degraded after web decimation) | Good spatially; macro material textures limited by `<= 4.5 MB` budget | **High overall** (coherent 3D space + true editorial photography on material close-ups) |
| **Asset Availability** | **Poor** for 4 matching bespoke zones in one free CC0 GLB | **Good** (CC0 Poly Haven + ambientCG confirmed available) | **High** (same verified CC0 3D sources + 100% existing studio/material WebP photography) |
| **Licensing Cleanliness** | Mixed (CC-BY attribution requirements / unclear scraped sub-assets) | **Excellent (CC0)** — clean commercial freedom | **Excellent (CC0 + internal conceptual assets)** |
| **Download Size** | Heavy (`15–65 MB` typical pre-decimation; often `8–20 MB` even pruned) | Lean (`3.2–4.5 MB` after Draco + texture resize) | **Leanest adaptive** (`0 MB` 3D on fallback / `<= 3.8 MB` opted-in 3D) |
| **Development Complexity** | Medium (cleaning third-party GLTF scene bugs takes unpredictable rework) | Medium–High (lightmap/IBL tuning + modular node transforms) | **Medium** (simpler shell lighting because close-up realism pairs cleanly with detail plates) |
| **Mobile Performance** | **Poor** (high memory pressure, frequent mobile Safari WebGL crashes) | Good with strict LOD/DPR caps | **Best** (strict budgets + zero forced WebGL entry on low-power phones) |
| **GPU Requirements** | High (`>= 200k–1M` tris, multi-4K PBR maps) | Moderate (`<= 85k` tris, bounded `1K` textures) | **Low–Moderate** (tiered adaptive DPR + immediate photographic alternative) |
| **Camera Navigation** | Risky (furniture props/walls frequently block camera angles) | **Precise** (room authored directly around 6 planned camera stops) | **Precise & Resilient** |
| **Architectural Consistency** | **Low** (clashes with Maheshwari palette & Phase 4C assets) | **High** (bespoke travertine/plaster/walnut alignment) | **Highest** (3D space & material journal visuals share exact design vocabulary) |
| **Estimated Implementation Time** | `10–14h` (heavy debugging/re-topology risk) | `12–16h` (shell authoring + lighting + R3F UI) | **`10–13h` (modular React/R3F shell + reusing Showroom detail plates & fallback)** |
| **Cash / API Cost** | `$0` (if strictly free CC0/CC-BY) | **`$0`** (Blender open-source + CC0 Poly Haven/ambientCG + `@gltf-transform/cli`) | **`$0`** |

---

## 4. Recommendation

**Adopt Strategy C — Hybrid Spatial Experience** (modular CC0 architectural shell + selectively optimized Poly Haven CC0 hero furniture + ambientCG CC0 PBR materials + existing Maheshwari high-resolution architectural/material photography for tactile hotspot plates and full non-WebGL fallback).

This satisfies `docs/REQUIREMENTS.md` (*"Start with one licensed coherent environment... static photographic fallback"*), meets strict mobile performance constraints without paying licensing fees or sacrificing visual fidelity, and keeps `Phase 5B` implementation predictable inside `~10–13` engineering hours.
