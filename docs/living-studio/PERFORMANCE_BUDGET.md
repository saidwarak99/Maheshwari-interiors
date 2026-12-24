# Performance Budget & GPU Resource Governance

**Document:** `docs/living-studio/PERFORMANCE_BUDGET.md`  
**Note on Verification:** Targets below are enforceable engineering budgets calibrated against `docs/TESTING_CHECKLIST.md` (`<= 5 MB` initial studio payload aim, zero homepage 3D requests); actual FPS and memory readings will be profiled directly on hardware/headless GPU in Phase 5B/5C without guessing unmeasured numbers.

---

## 1. Zero-Impact Policy on Unrelated Routes

1. **Homepage (`/`), Showroom (`/designs`), Portfolio (`/projects`), Consultation (`/consultation`):**
   - **0 bytes** of `three`, `@react-three/fiber`, `@react-three/drei`, `.glb`, `.hdr`, `.ktx2`, or Draco WASM requested on initial load or navigation.
   - Confirmed via production bundle inspection (`next build` chunk analyzer) and Playwright network interceptor checks (`verify-phase-*`).
2. **Living Studio Route (`/living-studio`) Initial Paint:**
   - **0 bytes** of 3D assets downloaded until the visitor clicks **Enter the Studio**.
   - Initial route renders SSR threshold UI + responsive `atelier-living-studio-teaser` WebP poster (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`).

---

## 2. Opt-In 3D Payload & Scene Complexity Budgets

| Resource Category | Strict Budget Target | Optimization Technique |
| --- | --- | --- |
| **Total Initial Scene Download** (GLB + HDRI + Draco WASM + textures) | **`<= 4.5 MB`** compressed transfer (`<= 3.8 MB` preferred ceiling; stays well under `5 MB` doc budget) | Draco / Meshopt geometry, KTX2/WebP embedded textures, `1K` HDRI |
| **Architectural Shell + Props Triangles** | **`<= 85,000` triangles total** (`<= 6,500` shell, `<= 78,500` furniture/props) | Blender decimation + instanced dining chairs (`InstancedMesh`) |
| **Draw Calls** | **`<= 45` draw calls** (ideally `<= 30` with material merging) | Single lightmapped shell mesh; merged wood/stone/plaster sub-materials; `InstancedMesh` for repeated seating |
| **Texture Resolution Cap** | **Desktop: `<= 1024×1024`**, **Mobile / Low Tier: `<= 512×512`** | Eliminates `4K` VRAM spikes (`> 64 MB` per map); keep total GPU texture VRAM `< 120 MB` |
| **Environment IBL (HDRI)** | **`<= 450 KB`** (`512×256` or compressed `1K` `.hdr`) | Converted once via `PMREMGenerator` to cube map and immediately source-disposed |
| **Separate 3D JS Chunk** | Lazy chunk loaded on click (`~160–240 KB` gzipped target) | Strict dynamic import of `@features/living-studio/LivingStudioViewport`; `lucide` / extra runtime bloat prohibited |

---

## 3. Adaptive Rendering, DPR & Context-Loss Controls

1. **Responsive Device Pixel Ratio (`dpr`) Caps:**
   - Desktop high-DPI: `dpr={[1, 1.75]}` (capped below `2.0` to protect Retina/4K MacBook Pro & Windows laptops from unnecessary fragment shading).
   - Mobile / Tablet WebGL: `dpr={[1, 1.35]}` (prevents `3×` Retina phone overdraw).
2. **Dynamic Performance Monitor & Shadow Discipline:**
   - Prefer **baked lightmaps / contact shadows** + **one directional sun light** (`1024×1024` `PCFSoftShadowMap` updated cleanly or frozen after load) instead of expensive multi-light shadow casters on every frame.
   - Use R3F `PerformanceMonitor` (or frame-time moving average) so sustained frame drops `< 28fps` gracefully step DPR down toward `1.0` and disable optional real-time shadow map updates (`shadowMap.autoUpdate = false`) before stutter becomes noticeable.
3. **Frameloop Mode:**
   - Evaluate `frameloop="demand"` (`invalidate()` during camera transitions, pointer orbit, or hotspot updates) vs continuous `always` when ambient motion is absent—`demand` rendering dramatically lowers laptop fan noise and mobile battery drain when still (*"Minimal when still. Cinematic when moving."*).
4. **Explicit Memory Disposal & WebGL Context Loss:**
   - On `Exit Studio` unmount or route change: traverse every `THREE.Mesh`, call `.geometry.dispose()`, dispose material maps (`map`, `normalMap`, `roughnessMap`, `aoMap`, `lightMap`, `envMap`), dispose PMREM render target, and invoke `gl.dispose()`.
   - Bind `webglcontextlost` listener (`event.preventDefault()`) to swap immediately into a clean notification offering **Retry Studio** or **Switch to Photographic Tour**—never leaving a blank black rectangle.
