# Phase 2B Implementation Brief — Animation Engine & Architectural Threshold Hero

**Project:** Maheshwari Interior Works  
**Philosophy:** *Minimal when still. Cinematic when moving.*  
**Status:** Preparation Brief Only (GSAP, ScrollTrigger, and Lenis are **not** installed in Phase 2A)

---

## 1. Recommended Hero Selection & Why

**Recommended Primary Hero:** **Candidate A — Architectural Threshold**  
- Desktop: `/images/editorial/hero-candidate-a-threshold-1344w.webp` (`1344 × 756`, 16:9)  
- Mobile: `/images/editorial/hero-candidate-a-mobile-567w.webp` (`567 × 756`, 3:4)  
- **Suitability:** The symmetrical honed travertine archways echo the architectural `M` doorway monogram directly, establishing a natural central focal corridor (`50% 50%`) that holds clarity both inside an initial framed inset and after full-bleed viewport expansion.  
- **Alternatives Prepared:** Candidate B (`Spatial Perspective`, layered limestone hearth & fluted oak) and Candidate C (`Light and Material`, grazing light across plaster & travertine bench).

---

## 2. Desktop Architectural Threshold Choreography

1. **Initial Dark Architectural Composition (`#151513` Architectural Ink):**
   - Full-viewport opening canvas in Architectural Ink (`data-surface="ink"`) with the site header initially restrained over dark ground.
   - Essential content (headline, tagline, primary frame) renders immediately in SSR HTML — **never** hidden at `opacity: 0` before JS initializes.
2. **Masked Typography Entrance:**
   - Split display lines (*"Beyond spaces."* / *"Into living."*) inside overflow-hidden line masks.
   - On mount (subtle `650–800ms` cubic/power3-out ease, `80ms` line stagger), text translates `100% -> 0%` cleanly inside each mask while keeping LCP unblocked.
3. **Framed Architectural Image:**
   - Below/behind the split headline sits the centered framed threshold image (`aspect-video` / inset `clip-path` or scale `~0.72` with hairline `#A49B8C`/`#35332F` framing).
   - **Overlay Legibility:** During overlap states, apply a subtle dark architectural gradient scrim (`rgba(21, 21, 19, 0.42)` to `transparent`) so `#F5F3EE` Warm Ivory headline text maintains WCAG AA contrast (`>= 4.5:1`) regardless of stone highlights.
4. **Scroll-Linked Image Expansion (`~100vh` scrubbed pin):**
   - Using GSAP `ScrollTrigger` (`scrub: true`, `pin: true` on desktop `(min-width: 1024px)` with `gsap.context()` cleanup on unmount):
   - The framed threshold expands toward full-bleed viewport coverage via GPU-composited `clip-path: inset(...)` / `transform: scale(...)` (avoiding layout thrash).
5. **Controlled Typography Movement & Subtle Image Depth:**
   - As the frame opens, upper/lower split headline lines separate gently outward (`translateY`), opacity eases softly, and the inner image applies subtle depth (`scale(1.06 -> 1.0)`), drawing the viewer *through* the travertine archway.
6. **Transition into Warm Editorial Philosophy (`#F5F3EE` Warm Ivory):**
   - At the end of the `~100vh` threshold scrub, the lower edge settles into Warm Ivory (`data-surface="ivory"`), introducing *"Spaces designed around life."* and the two-paragraph brand introduction via line-mask reveals (`80ms` stagger).

---

## 3. Independent Mobile & Reduced-Motion Choreography

- **Mobile (`< 1024px`, touch devices):**
  - **No scroll pinning or scroll-jacking** (`ScrollTrigger.matchMedia` / `gsap.matchMedia()`).
  - Loads the dedicated `3:4` portrait crop (`567 × 756`, `hero-candidate-a-mobile-567w.webp`) framing the archway corridor without side-clipping.
  - Uses a lightweight, non-pinned entrance + short `250–400ms` scroll reveal into the Warm Ivory Philosophy chapter.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Static framed composition, instant visibility, zero scroll-linked transforms/pins, and native smoothless navigation.

---

## 4. Lifecycle & Performance Guardrails for Phase 2B

- **Cleanup & Refresh:** Scope all timelines inside `gsap.context()` inside `src/features/motion/`; revert on route change/unmount and call `ScrollTrigger.refresh()` after `document.fonts.ready`.
- **Optional Lenis:** Enable desktop fine-pointer (`pointer: fine`) only if native scrollbar/keyboard scrolling (`PageDown`, `Space`, anchor `#` jumps) remains 100% reliable.
- **LCP & Image Budget:** Hero image uses `priority` preload, `sizes="100vw"`, target `<= 350 KB` mobile / `<= 700 KB` desktop (`hero-candidate-a-threshold-1344w.webp` is well under budget — verify exact byte size in manifest). Note: replace `1344w` conceptual hero with `>= 1920w` client photography when supplied.
