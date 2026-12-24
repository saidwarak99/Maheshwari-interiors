# Living Studio Asset Quality & Licensing Audit — Phase 5D

**Audit Date:** 2026-12-24  
**Baseline:** `d5a2335` (Phase 5C)  
**Scope:** Real-time architectural asset evaluation across geometry realism, material honesty, licensing, and strict 4.5 MB / 45-call / 85k-triangle runtime constraints.

---

## 1. Visual Limitations Diagnosed in Phase 5C

1. **Courtyard Trees & Shrubs:** Phase 5C procedural spheres/icosahedrons & box border strips looked unmistakably stylized/low-poly.
2. **Flooring Texture Grain:** `Travertine009` tiled across the open 11.5m slab with warm amber sunlight created a yellowish plank appearance easily mistaken for oak flooring.
3. **Seated Silhouette & Grounding:** Rectangular sofa backrest proportions looked somewhat extruded; chairs/plinths lacked dedicated static floor contact occlusion shadows.
4. **Hard Shadow Edges:** Sharp directional cutout shadows contrasted artificially at wall-floor junctions.

---

## 2. Live CC0 Asset Investigation & Acquisition Results

| Candidate Investigated | Source & License | Measured Size / Poly Cost | Decision & Rationale |
| --- | --- | --- | --- |
| **`tree_small_02` (Poly Haven)** | CC0 1.0 Public Domain | `95.1 MB` `.bin` (`2M+` raw verts) | **Rejected.** Far exceeds `4.5 MB` total transfer cap. |
| **`pachira_aquatica_01` (Poly Haven)** | CC0 1.0 Public Domain (`courtyard-pachira-01.glb`) | **`144,488 B` · `11,860` tris** *(Draco + 256px WebP, simplify `0.16`)* | **Adopted (Instanced `2×`).** Authentic curved multi-stem trunks & alpha-tested botanical foliage fits comfortably in budget. |
| **`shrub_02` (Poly Haven)** | CC0 1.0 Public Domain (`courtyard-shrub-02.glb`) | **`62,476 B` · `3,636` tris** *(Draco + 256px WebP, simplify `0.14`)* | **Adopted (Instanced `4×`, 1 draw call).** Organic olive-sage leaf sprays populate limestone beds naturally. |
| **`mid_century_lounge_chair` (Poly Haven)** | CC0 1.0 Public Domain (`mid-century-lounge-chair.glb`) | **`88,124 B` · `3,996` tris** | **Adopted (Replaced `modern_arm_chair_01`).** Saves `4,920` triangles and `20.9 KB` while upgrading visual craft with molded walnut plywood + cognac leather. |
| **`sofa_02`, `sofa_03`, `Sofa_01`, `painted_wooden_sofa` (Poly Haven)** | CC0 1.0 Public Domain | Antique tufted leather / ornate curved wood | **Rejected.** Incompatible with Maheshwari Interiors calm minimalist aesthetic. Documented explicitly; resolved by vertex-sculpting `SculptedSofa.tsx`. |
| **`Travertine001` & `Travertine003` (ambientCG)** | CC0 1.0 Public Domain (`Lennart Demes`) | Extracted `1K` Color/Normal/Roughness | **Adopted `Travertine001`.** Split cleanly into desaturated **ashlar pale honed travertine pavers** (`travertine-honed-*`) for floors and **monolithic vein-cut travertine** (`travertine-wall-*`) for Zone 04 feature slab & jambs. |

---

## 3. Known Remaining Limitations (Honest Assessment)

- **Bespoke Sofa Asset:** Because no clean contemporary linen modular sofa exists on verified unauthenticated CC0 repositories, the sofa remains a vertex-sculpted procedural asset (`SculptedSofa.tsx` with cushioned crowns, pinched corners, seam piping, and walnut legs). It achieves a refined architectural form inside the `45`-call ceiling, though a bespoke designer-supplied commercial GLB sofa can replace it drop-in cleanly later.
- **Software vs. Physical GPU Profiling:** Headless verification uses Chrome SwiftShader CPU WebGL (`~1.5–4 FPS`); actual mobile/desktop hardware GPU frame timings remain to be captured on physical devices.
