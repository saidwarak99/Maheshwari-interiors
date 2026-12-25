# PHASE 06A CREATIVE PLAN — THE ART OF SPACE: INTERACTIVE SERVICES EXPERIENCE

**Project:** Maheshwari Interiors  
**Phase:** 6A — Services Experience (`/services`)  
**Creative Direction:** Option E — Hybrid cinematic architectural exhibition, interactive editorial catalogue, architectural blueprint storytelling, and carefully controlled experimental luxury interactions.  
**Baseline Checkpoint:** `bdb8949` (`feat: finalize living studio experience and production verification`)  
**Date:** 2026-12-25  

---

## 1. Pre-Implementation Audit Findings

### 1.1 Existing `/services` & `/services/[slug]` Routes
- `src/app/services/page.tsx` currently renders a placeholder 3-column bordered card grid on a single `Section surface="ivory"` block with basic metadata (`title: "Services"`).
- `src/app/services/[slug]/page.tsx` implements dynamic detail pages for `"residential"`, `"commercial"`, and `"office"` using `contentRepo.services.getServiceBySlug(slug)` and `generateMetadata`. Phase 6A must preserve full route compatibility with `/services/[slug]` without implementing Phase 6B deep detail layouts.
- `src/app/sitemap.ts` includes `/services`.

### 1.2 Verified Service Definitions & Consultation Contract
From `src/content/data/services.ts` (`SERVICES_DATA`):
1. `srv-residential` (`slug: "residential"`, title: `"Residential Interior Design"`):
   - Subcategories: `Apartments`, `2BHK and 3BHK homes`, `Villas`, `Independent houses`.
   - Verified copy: *"Thoughtfully designed homes that reflect individual lifestyles, preferences and everyday routines."*
   - Consultation link: `/consultation?service=residential`.
2. `srv-commercial` (`slug: "commercial"`, title: `"Commercial Interior Design"`):
   - Subcategories: `Hotels`, `Restaurants`, `Retail stores`, `Convention centres`.
   - Verified copy: *"Commercial environments designed around functionality, brand identity and the experiences of customers and employees."*
   - Consultation link: `/consultation?service=commercial`.
3. `srv-office` (`slug: "office"`, title: `"Office Interior Design"`):
   - Subcategories: `Conference halls`, `Working spaces`, `Office desk spaces`.
   - Verified copy: *"Workspaces that balance productivity, collaboration and employee comfort through thoughtful planning."*
   - Consultation link: `/consultation?service=office`.

**Audit Gap Identified:** `src/app/consultation/page.tsx` and `src/features/consultation/index.ts` currently resolve `project`, `design`, `designs`, `collection`, `scene`, `stop`, and `hotspot` query params, but do **not** yet resolve `?service=residential|commercial|office`. Phase 6A will add clean `service` context resolution to `/consultation` so every consultation CTA from `/services` and `/services/[slug]` preserves its discipline context.

### 1.3 Available Verified Assets & Material Inventory
- **Editorial Imagery (`public/images/editorial/`):** `hero-candidate-c-light-material-1344w.webp` (+ `mobile-567w.webp`), `your-space-twilight-sanctuary-1344w.webp` (+ `mobile-512w.webp`), `philosophy-01-dining-threshold-1152w.webp`.
- **Catalogue / Spatial Imagery (`public/images/catalogue/`):** `gallery-01-living-pavilion-1152w.webp` (Residential), `gallery-05-hospitality-lounge-1152w.webp` (Commercial hospitality lounge with arched stone and bronze fluted glass), `gallery-04-workspace-1152w.webp` (+ `mobile-576w.webp`, Workplace / Office).
- **Materials & Details (`public/images/materials/`):**
  - `material-01-natural-stone-1152w.webp` (`480w`, `768w`, `1152w`) — Natural Stone & Travertine.
  - `material-02-timber-joinery-864w.webp` (`480w`, `768w`, `864w`) & `detail-smoked-fluted-oak.webp` (`520x520`) — Natural Wood.
  - `material-03-tactile-fabrics-1152w.webp` (`480w`, `768w`, `1152w`) — Fabric & Upholstery.
  - `detail-fluted-bronze-glass.webp` (`380x506`) paired with `gallery-05-hospitality-lounge-1152w.webp` — Glass.
  - `material-04-architectural-finishes-1152w.webp` (`480w`, `768w`, `1152w`) & `detail-recessed-plinth-lighting.webp` (`640x480`) — Metal Finishes.
  - `detail-honed-travertine-plaster.webp` (`680x510`) paired with `hero-candidate-c-light-material-1344w.webp` — Architectural Surfaces.
- **Studio Imagery (`public/images/studio/`):** `studio-practice-worktable-1152w.webp` (`480w`, `768w`, `1152w`) — architectural drafting table with rolled plans, material samples, linen swatches, and brass scale ruler.
- **3D Engine & Living Studio Isolation:** To guarantee zero premature Living Studio network requests on `/services`, no file under `public/living-studio/` or `src/features/living-studio/` will be imported or requested by `/services`.

### 1.4 Shared Design System, Typography & Motion Architecture
- **Palette Tokens (`src/design-system/tokens.ts`, `src/app/globals.css`):** Warm Ivory `#F5F3EE`, Mineral `#DDD8CF`, Taupe `#A49B8C`, Muted Sage `#77796B`, Charcoal `#35332F`, Architectural Ink `#151513`, with accessible muted ink tokens (`--miw-muted-light: #57554E`, `--miw-muted-mineral: #4A4841`) preserving WCAG 2.2 AA (`>= 4.5:1`).
- **Typography:** `Instrument Serif` (regular & expressive italic) via `--font-instrument-serif`, `Manrope` (400/500) via `--font-manrope`.
- **Header & Footer (`SiteHeader.tsx`, `SiteFooter.tsx`):** On `/services`, `SiteHeader` runs in `sticky` `solid-ivory` mode (`64px` mobile / `80px` desktop), ensuring clean in-flow clearance above Section 01.
- **Motion (`src/features/motion/`):** `MotionProvider` manages global Lenis (desktop fine-pointer only) and `ScrollTrigger.refresh()` across route transitions. All route sections must use `gsap.context()` / `useGSAP()` with `gsap.matchMedia()` for responsive variants and `prefers-reduced-motion: reduce`, avoiding duplicate Lenis instances or global tickers.

---

## 2. Page Surface Cadence & Information Architecture

The `/services` page is composed as a five-chapter architectural publication:

1. **Section 01 — The Architectural Entrance** (`surface="ivory"`, `#F5F3EE`)
2. **Section 02 — Spatial Experiences** (`surface="ink"`, `#151513`)
3. **Section 03 — The Material Atelier** (`surface="mineral"`, `#DDD8CF`)
4. **Section 04 — Beyond Aesthetics** (`surface="ivory"`, `#F5F3EE`)
5. **Section 05 — Your Space, Your Story** (`surface="ink"`, `#151513`)

---

## 3. Section-by-Section Specification

### Section 01 — The Architectural Entrance
- **Purpose:** Establish an immediate architectural exhibition tone and introduce Maheshwari Interiors' design and execution scope without repeating the homepage threshold hero.
- **Content Hierarchy:**
  - Eyebrow: `01 / OUR SERVICES` + secondary studio marker `Maheshwari Interiors · Hyderabad`.
  - Primary `<h1>`: `Spaces for every` / *`way of living.`*
  - Supporting copy: *"Thoughtfully imagined interiors for the places we live, work and connect."*
  - Anchor CTA: `Explore services` (`#spatial-experiences`) + architectural discipline count (`03 Disciplines`).
- **Desktop Composition (`>= 1024px`):** Asymmetric 12-column editorial spread. Top metadata bar with `1px` hairline; vertical architectural axis line at column 6; oversized H1 spanning `col-span-7` (`z-20`) with intentional overlap across the left feathered ivory edge of the offset architectural frame (`col-span-7 col-start-6`, `16/10` aspect). Supporting copy and Explore anchor sit cleanly in the lower-left architectural bay (`col-span-4`).
- **Mobile Composition (`< 1024px`):** Independent vertical reading sequence — eyebrow & hairline, clean full-width H1 (no risky text-over-image collision), `4/5` or `4/3` portrait-cropped image (`hero-candidate-c-mobile-567w.webp`), supporting copy, and `>= 44px` Explore anchor CTA. Sticky header stays above content without clipping.
- **Visual Assets:** Desktop `hero-candidate-c-light-material-1344w.webp` (`priority`), Mobile `hero-candidate-c-mobile-567w.webp` (`priority`), labeled as a conceptual architectural light & material study.
- **Animation Choreography:**
  - `0–250ms`: Eyebrow and horizontal/vertical architectural hairlines scale in (`scaleX` / `scaleY`).
  - `150–850ms`: Headline lines rise through overflow masks (`yPercent: 45 -> 0`, `stagger: 0.08`).
  - `300–1100ms`: Offset architectural frame opens through a rectangular `clipPath` mask (`inset(8% 0% 8% 0%) -> inset(0%)`).
  - `650–1250ms`: Supporting copy and Explore link settle (`y: 14 -> 0`).
  - Scroll scrub: Subtle parallax drift (`y: 0 -> -18`, `scale: 1 -> 1.03`) on the entrance image.
  - Content stays rendered in SSR HTML (`opacity: 1` fallback) and `fromTo` / safe `useGSAP` ensures reduced-motion or no-JS renders cleanly.
- **Interactive Behaviour:** Smooth anchor jump to `#spatial-experiences` respecting `scroll-padding-top`.
- **Accessibility:** Single `<h1>`, logical landmarks, decorative hairlines `aria-hidden="true"`, `>= 4.5:1` ink-on-ivory contrast behind overlapped typography, `>= 44px` anchor touch target.
- **Performance Considerations:** `priority` on hero image, GPU-composited `transform`/`clipPath`/`opacity` only, zero layout-thrashing animations.
- **Completion Criteria:** Distinct asymmetric composition, crisp LCP image, zero header obstruction, instant reduced-motion fallback.

### Section 02 — Spatial Experiences
- **Purpose:** Signature interactive explorer enabling visitors to inspect the three verified service disciplines (`Residential`, `Commercial`, `Workplace`).
- **Content Hierarchy:**
  - Header bar: `02 / SPATIAL EXPERIENCES` + live selection readout (`01 / 03` .. `03 / 03`).
  - Section H2: `Disciplines shaped` / *`around purpose.`*
  - Service entries (`SERVICES_DATA`):
    - `01` **Residential Interiors** (`slug: "residential"`) — Headline: `Spaces to call home.`
    - `02` **Commercial Interiors** (`slug: "commercial"`) — Headline: `Spaces that define brands.`
    - `03` **Workplace Interiors** (`slug: "office"`) — Headline: `Spaces that inspire work.`
  - Selected service detail panel: Headline, verified `detailedDescription`, project typologies list (`subcategories`), primary link to `/services/[slug]` (`Explore discipline`), and contextual link to `/consultation?service=[slug]` (`Book a free consultation`).
- **Desktop Composition (`>= 1024px`):** Ink `#151513` exhibition canvas. Left `col-span-5` vertical WAI-ARIA `tablist` with numbered index (`01`..`03`), title, concise scope summary, and `1px` active indicator bar. Right `col-span-7` cinematic `16/10` architectural frame (`tabpanel`) + typographic headline, description, typologies, and dual action links beneath.
- **Mobile Composition (`< 1024px`):** Compact vertical 3-row numbered selector (`min-h-[52px]` full-width interactive rows with active indicator) directly paired above the shared visual frame and detail readout — zero horizontal overflow, zero nested scroll containers, zero hover dependency.
- **Visual Assets:** `gallery-01-living-pavilion-1152w.webp` (Residential), `gallery-05-hospitality-lounge-1152w.webp` (Commercial), `gallery-04-workspace-1152w.webp` (Workplace). Conceptual imagery labeled accurately.
- **Animation Choreography:** On explicit selection change, outgoing image remains mounted beneath incoming image while incoming frame wipes smoothly (`clipPath: inset(0% 0% 0% 100%) -> inset(0%)`, `580ms`, `power2.inOut`) with gentle `1.035 -> 1` scale settle, masked headline swap, and active index counter update. Hover adds only subtle hairline contrast without switching selection. Rapid repeated clicks safely cancel prior timelines (`tl.kill()` inside `useGSAP`) without blank flashes.
- **Interactive Behaviour:** Click, touch, ArrowUp/ArrowDown/Home/End keyboard navigation (roving `tabIndex`), Enter/Space selection, selective adjacent-image preloading.
- **Accessibility:** Full WAI-ARIA `tablist`/`tab`/`tabpanel` semantics (`aria-selected`, `aria-controls`, `aria-labelledby`), single keyboard focus stop in `tablist` (`tabIndex={isSelected ? 0 : -1}`), `aria-live="polite"` status announcement for screen readers, visible focus rings on dark surface (`--focus-ring: #F5F3EE`).
- **Performance Considerations:** Only active image rendered eagerly/priority-free; inactive states do not mount duplicate offscreen tabpanels; CSS/GSAP transforms only.
- **Completion Criteria:** Smooth transitions under rapid clicking, keyboard navigation works cleanly, `/services/[slug]` and `/consultation?service=[slug]` routes verified.

### Section 03 — The Material Atelier
- **Purpose:** Communicate tactile craftsmanship and surface sensibility across six architectural material categories without implying stock or supplier product guarantees.
- **Content Hierarchy:**
  - Header bar: `03 / THE MATERIAL ATELIER` + `Material Inspiration · Conceptual Exploration`.
  - H2: `Every detail` / *`has a purpose.`*
  - Supporting copy: *"Materials shape how a space feels, functions and evolves."*
  - Six material categories:
    1. `01` **Natural Wood** (Smoked walnut & quarter-sawn oak joinery)
    2. `02` **Stone & Travertine** (Honed open-pore travertine & limestone)
    3. `03` **Fabric & Upholstery** (Heavyweight woven linen & wool bouclé)
    4. `04` **Glass** (Fluted bronze-framed architectural glazing)
    5. `05` **Metal Finishes** (Brushed bronze recessed hardware & trim)
    6. `06` **Architectural Surfaces** (Troweled mineral limewash & matte plaster)
- **Desktop Composition (`>= 1024px`):** Mineral `#DDD8CF` canvas. Left `col-span-7`: Asymmetric architectural material moodboard with staggered overlapping sample plates (`4/3`, `3/4`, `1/1`), fine `1px` drafting annotation lines, and numbered material callouts (`01`..`06`). Right `col-span-5`: Sticky tactile inspection desk displaying the selected large texture preview (`4/3`), CSS grain-magnification toggle & fine-pointer `transform-origin` surface zoom, material name, tactile character, architectural application, and conceptual inspiration notice.
- **Mobile Composition (`< 1024px`):** Touch-friendly 2-column compact material index (`>= 44px` tactile plate buttons) paired directly with the large selected material preview, `Inspect surface` zoom toggle button, and full material description below. Zero auto-cycling, zero hover dependency.
- **Visual Assets:** Verified `public/images/materials/*` (`material-01..04`, `detail-fluted-bronze-glass.webp`, `detail-honed-travertine-plaster.webp`, `detail-smoked-fluted-oak.webp`, `detail-recessed-plinth-lighting.webp`), `gallery-05-hospitality-lounge-1152w.webp`, and `hero-candidate-c-light-material-1344w.webp`. Zero `/living-studio/` runtime requests.
- **Animation Choreography:** Staggered moodboard sample reveals (`y: 22 -> 0`, `stagger: 0.07`), subtle scroll depth offset between foreground/background moodboard tiles, animated `1px` annotation hairlines (`scaleX: 0 -> 1`), smooth crossfade on selected material change, and lightweight CSS `scale(1.65)` surface magnification driven by `transform-origin` (pointer coordinates on desktop hover/move when inspection is active, or centered toggle on keyboard/touch).
- **Interactive Behaviour:** Explicit click/tap/keyboard selection across the 6 moodboard plates; toggleable surface detail magnification (`aria-pressed`).
- **Accessibility:** Semantic radio/tab selection (`aria-pressed` or `tablist`), descriptive alt text, clear active state indicator, `>= 4.5:1` contrast (`#151513` and `#4A4841` on `#DDD8CF`), keyboard-accessible zoom toggle.
- **Performance Considerations:** Lightweight CSS transform zoom (`will-change: transform`), lazy-loaded non-critical plates, zero WebGL or custom cursor DOM loops.
- **Completion Criteria:** Non-uniform asymmetric moodboard, tactile selection updates preview + details + active marker cleanly, CSS surface magnification works without layout shift.

### Section 04 — Beyond Aesthetics
- **Purpose:** Articulate Maheshwari Interiors' design philosophy ("From line to life") through architectural linework storytelling and verified practice pillars without generic icon cards or fabricated guarantees.
- **Content Hierarchy:**
  - Header bar: `04 / BEYOND AESTHETICS` + `Design Philosophy`.
  - H2: `Beautiful is only` / *`the beginning.`*
  - Four approved narrative principles:
    - `01` **Personalization** — Spaces shaped around individual routines, light, and daily living.
    - `02` **Functionality** — Spatial flow, concealed storage discipline, and ergonomic or acoustic comfort.
    - `03` **Craftsmanship & Transparency** — Honest materials, joinery detailing, and clear material communication.
    - `04` **Coordinated Execution & Support** — Structured site coordination from concept to handover and ongoing guidance.
  - Primary CTA: `Explore our design process` -> `/process`.
- **Desktop Composition (`>= 1024px`):** Warm Ivory `#F5F3EE` canvas. Left `col-span-6` sticky architectural drawing composition (`lg:sticky lg:top-28`): layered SVG architectural elevation & room plan (`viewBox="0 0 640 480"`) paired cleanly with the conceptual studio worktable photograph (`studio-practice-worktable-1152w.webp`) and explicit conceptual storytelling caption. Right `col-span-5 col-start-8`: Editorial sequence of the four numbered principles separated by `1px` hairlines (`#CFC8BC`), concluding with the `/process` CTA.
- **Mobile Composition (`< 1024px`):** Zero pinning; clean vertical progression with completed architectural linework + studio study plate followed sequentially by the four numbered principles and `/process` CTA.
- **Visual Assets:** Original inline decorative SVG (`aria-hidden="true"`) architectural plan & elevation drawing + `studio-practice-worktable-1152w.webp` (`480w`, `768w`, `1152w`).
- **Animation Choreography ("From line to life"):** Scroll-driven SVG `strokeDashoffset` linework progression across the natural scroll height of the four principles (no scroll hijacking, no pinned scroll traps):
  1. Guide axes & architectural perimeter grid draw in.
  2. Room walls, doorway swing, and elevation datum lines resolve.
  3. Built-in joinery & furniture outlines appear.
  4. Focal detail nodes illuminate alongside the studio table conceptual study, while principle items gently emphasize in view.
  Reduced-motion and mobile render crisp completed linework immediately with restrained fade/offset reveals.
- **Interactive Behaviour:** Optional step focus/click on principles highlights the corresponding architectural zone callout in the SVG blueprint (`01`..`04`) without blocking normal scroll.
- **Accessibility:** Decorative SVG marked `aria-hidden="true"`, all four principle texts visible without scroll gating, logical `<h3>` headings under `<h2>`, keyboard-focusable principle controls/links, `/process` CTA `>= 44px`.
- **Performance Considerations:** Lightweight vector SVG paths (`< 30` path primitives), `strokeDashoffset` animated via GSAP without DOM layout reads per frame.
- **Completion Criteria:** Crisp blueprint-to-studio storytelling narrative, clear disclaimer that linework and studio photography are conceptual storytelling, `/process` CTA functional.

### Section 05 — Your Space, Your Story
- **Purpose:** Conclude the Services exhibition with a calm, high-craft invitation to begin a conversation.
- **Content Hierarchy:**
  - Eyebrow: `05 / YOUR SPACE, YOUR STORY` + `Free Consultation · Hyderabad`.
  - Headline (`<h2>`): `Every great space` / *`begins with a conversation.`*
  - Supporting copy: *"Tell us how you imagine living, working or experiencing your space."*
  - Primary CTA: `Start a project` -> `/consultation`.
  - Secondary CTA: `Explore our designs` -> `/designs`.
- **Desktop Composition (`>= 1024px`):** Architectural Ink `#151513` full-bleed closing stage (`min-h-[82svh]`) using `your-space-twilight-sanctuary-1344w.webp` with directional dark scrim (`>= 4.5:1` contrast), oversized `Instrument Serif` headline (`col-span-7`), supporting copy and CTA hierarchy (`col-span-4 col-start-9`), and discreet conceptual caption.
- **Mobile Composition (`< 1024px`):** Independent stacked dark composition — metadata row, headline, `4/3` / `4/5` twilight photograph (`your-space-twilight-sanctuary-mobile-512w.webp`), supporting copy, full-width primary `Start a project` button, and underlined `Explore our designs` link.
- **Visual Assets:** `your-space-twilight-sanctuary-1344w.webp` (desktop) and `your-space-twilight-sanctuary-mobile-512w.webp` (mobile).
- **Animation Choreography:** Controlled image settle (`scale: 1.06 -> 1`, `opacity: 0.78 -> 0.94` on scroll), staggered masked headline lines, supporting copy reveal, and subtle arrow nudge on CTA hover (with optional pointer-fine CSS inner-label micro-shift that keeps the `<a>` hit box completely stationary).
- **Interactive Behaviour:** Direct links to `/consultation` and `/designs`.
- **Accessibility:** Guaranteed `>= 4.5:1` contrast over dark scrim, stationary button hit targets, reduced-motion static state.
- **Performance Considerations:** Lazy-loaded closing image, zero autoplay video, zero heavy filters.
- **Completion Criteria:** Distinct closing composition, verified links to `/consultation` and `/designs`, clean visual balance on desktop and mobile.

---

## 4. Component & File Architecture

- `src/features/services/servicesContent.ts` — Structured typed content contracts (future CMS compatible) combining verified `SERVICES_DATA` with Phase 6A copy, material atelier entries, and philosophy principles.
- `src/features/services/servicesMotion.ts` — Shared GSAP choreography helpers and responsive `matchMedia` cleanup patterns.
- `src/features/services/ServicesEntrance.tsx` — Section 01 (`"use client"` for GSAP entrance & parallax).
- `src/features/services/SpatialExperienceExplorer.tsx` — Section 02 (`"use client"` WAI-ARIA tabbed discipline explorer).
- `src/features/services/MaterialAtelier.tsx` — Section 03 (`"use client"` asymmetric moodboard & CSS surface magnification).
- `src/features/services/BeyondAesthetics.tsx` — Section 04 (`"use client"` SVG blueprint drawing & principle narrative).
- `src/features/services/ServicesClosing.tsx` — Section 05 (`"use client"` closing invitation).
- `src/features/services/index.ts` — Clean feature barrel exports.
- `src/app/services/page.tsx` — Server Component fetching `contentRepo.services.listServices()` and `contentRepo.media.listMedia()`, exporting SEO `metadata` (with canonical URL), and composing the five sections.
- `src/features/consultation/index.ts` & `src/app/consultation/page.tsx` — Support `?service=residential|commercial|office` consultation context cleanly.
