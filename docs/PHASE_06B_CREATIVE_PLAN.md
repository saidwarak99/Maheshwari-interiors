# PHASE 06B CREATIVE PLAN — CINEMATIC EDITORIAL SERVICE EXPERIENCES

**Project:** Maheshwari Interiors  
**Phase:** 6B — Individual Service Detail Routes (`/services/residential`, `/services/commercial`, `/services/office`)  
**Creative Direction:** Option A — Cinematic Editorial  
**Baseline Checkpoint:** `4c684ba` (`feat: create cinematic interactive architectural services experience`)  
**Date:** 2026-12-25  

---

## 1. Pre-Implementation Audit Summary

### 1.1 Existing Route & Repository Contracts
- **Verified Service Definitions (`src/content/data/services.ts`):**
  - `srv-residential` (`slug: "residential"`, title: `"Residential Interior Design"`, consultation: `/consultation?service=residential`)
  - `srv-commercial` (`slug: "commercial"`, title: `"Commercial Interior Design"`, consultation: `/consultation?service=commercial`)
  - `srv-office` (`slug: "office"`, title: `"Office Interior Design"`, displayed name `"Workplace Interiors"`, consultation: `/consultation?service=office`) — **`office` slug strictly preserved.**
- **Existing Route (`src/app/services/[slug]/page.tsx`):** Currently renders a simple single-column `max-w-3xl` stub. Will be elevated into distinct, art-directed editorial compositions per slug while retaining `generateMetadata`, `notFound()` for invalid slugs, and adding `generateStaticParams` for static generation of the three verified slugs.
- **Sitemap (`src/app/sitemap.ts`):** Currently lists `/services` but omits `/services/[slug]`. Phase 6B will include published service routes (`/services/residential`, `/services/commercial`, `/services/office`) in `sitemap.ts`.
- **Related Verified Routes:**
  - `/consultation?service=residential|commercial|office` (already resolves service discipline context cleanly).
  - `/designs?room=...` (valid showroom room queries: `living-rooms`, `bedrooms`, `modular-kitchens`, `dining`, `wardrobes`, `entrance-doors`, `architectural-lighting`, `glass-profiles`, `home-theatres`, `tv-units`). Wait: check `src/content/data/taxonomy.ts` and `src/features/catalogue/discovery.ts` for exact `?room=` slug support before linking!
  - `/projects` (conceptual studies & future verified portfolio).
  - `/process` (4-stage verified process: Connect, Design & Quote, Execute, Handover).
  - `/services` (Phase 6A interactive Services exhibition — preserved intact).

### 1.2 Shared Motion & 3D Isolation Audit
- Global Lenis + `ScrollTrigger.refresh()` runs via `MotionProvider` (`src/features/motion/`). Zero duplicate smooth-scroll instances will be created.
- Zero `three`, `@react-three/*`, or `/living-studio/` runtime imports or asset requests will occur on any `/services/[slug]` route.

### 1.3 Asset & Photography Audit
- **Residential:** Existing verified conceptual assets (`hero-candidate-b-perspective`, `gallery-03-courtyard-villa`, `philosophy-01-dining-threshold`, `gallery-01-living-pavilion`, `gallery-03-sage-bedroom`, `gallery-02-monolith-kitchen`, `gallery-05-dining`, `room-06-walkin-wardrobe`, `hero-candidate-a-threshold`, `material-01..04`, `detail-recessed-plinth-lighting`) cover every residential space and detail cleanly.
- **Commercial:** Existing `gallery-05-hospitality-lounge` and `showroom-home-theatres-*` provide hospitality lounge and dark acoustic framing, but dedicated **hospitality lobby**, **restaurant/dining**, and **luxury retail showroom** visuals are missing. Phase 6B will generate 3 targeted conceptual commercial architectural studies (or fallback cleanly if blocked) and convert them to responsive WebP variants (`480w`, `768w`, `1152w`/`1344w`, plus mobile crops).
- **Workplace (`office`):** Existing `gallery-04-workspace` depicts a private study/home office. To satisfy Section 22 & Section 31 ("Avoid relying solely on a private home-office image"), Phase 6B will generate 3 targeted conceptual workplace studies representing an **open-plan architectural studio**, **conference/boardroom**, and **collaborative lounge/reception**, converted to responsive WebP variants.

---

## 2. Distinct Creative & Motion Identities

| Route | Title & Identity | Surface Rhythm | Typography Exploration | Signature Motion Identity |
| --- | --- | --- | --- | --- |
| `/services/residential` | **The Art of Living** (Warm, intimate, daylight-driven) | `ivory` → `mineral` → `ivory` → `mineral` → `ivory` → `ink` | Oversized single-line entrance title + editorial drop-quote + stacked upright/italic contrast + numbered residential chapters | Soft masked reveals, gentle organic parallax (`y: ±18`), alternating edge clip-path gallery openings, calm horizontal process rhythm |
| `/services/commercial` | **Spaces with Identity** (Bold, atmospheric, high-contrast) | `ink` → `ivory` → `charcoal` → `ink` → `ivory` → `ink` | Full-bleed image-integrated display headline, centered manifesto statement, asymmetric vertical label rail, bold architectural numerals | Architectural curtain panel reveal (`scale 1.06 -> 1`), dramatic directional wipes, high-contrast divider-line draws |
| `/services/office` | **Designed Around People** (Structured, rational, light-filled) | `ivory` → `mineral` → `ivory` → `charcoal` → `ivory` → `ink` | Asymmetric architectural grid title, vertical coordinate labels, structured multi-column index, crisp geometric hierarchy | Sequential architectural grid cell reveals, fine horizontal/vertical guide-line drawing, lightweight original workplace spatial diagram animation |

---

## 3. Section-by-Section Architecture

### Part A — Residential Interiors (`/services/residential`)
1. **01 · The Cinematic Entrance (`surface="ivory"`):** Headline `The art of living.` (single-line expressive serif with italic *living.*), supporting copy *"Thoughtfully considered spaces shaped around the way you live."*, `hero-candidate-b-perspective` (`priority`) with `mobile-567w` portrait crop, architectural caption, and `#residential-manifesto` anchor. Signature soft clip expansion + gentle scroll parallax.
2. **02 · A Home That Feels Like You (`surface="mineral"`):** Heading `More than a place to live.` Asymmetric magazine spread pairing two differently scaled images (`gallery-03-courtyard-villa` large + `philosophy-01-dining-threshold` inset) with concise narrative on daily routines, preferences, functionality, and atmosphere, animated via sequential mask reveals and differential parallax.
3. **03 · Spaces Within Spaces (`surface="ivory"`):** Curated asymmetric gallery (`1 large feature + 2 complementary + 1 wide panoramic + supporting room plates`) covering Living spaces, Bedrooms, Kitchens, Dining spaces, Storage & wardrobes, and Complete residential environments, linking to verified `/designs?room=...` collections with alternating-edge clip-path reveals.
4. **04 · The Details of Home (`surface="mineral"`):** Heading `Comfort is in the details.` Editorial photographic contact sheet pairing timber joinery (`material-02`), tactile upholstery (`material-03`), natural stone (`material-01`), architectural lighting (`detail-recessed-plinth-lighting`), and hardware (`material-04`), with restrained hover/focus framing (distinct from Phase 6A's inspection desk).
5. **05 · From Imagination to Home (`surface="ivory"`):** Approved 4-stage process (`01 Connect`, `02 Design & Quote`, `03 Execute`, `04 Handover`) presented in a calm horizontal 4-column architectural sequence on desktop and vertical numbered timeline on mobile, linking to `/process`.
6. **06 · Your Next Chapter (`surface="ink"`):** Headline `Make room for the life you imagine.` Warm twilight residential study (`your-space-twilight-sanctuary`) with primary CTA `Discuss your home` → `/consultation?service=residential`, secondary CTA `Explore residential inspiration` → `/designs?room=living-rooms`, plus restrained bottom service-to-service switch (`Commercial Interiors →` / `Back to all services`).

### Part B — Commercial Interiors (`/services/commercial`)
1. **01 · Spaces That Speak (`surface="ink"`):** Dramatic full-bleed entrance with headline `Spaces with identity.`, supporting statement *"Distinctive environments that bring a brand's character into physical space."*, hospitality lobby photograph (`service-commercial-hero`), minimal architectural metadata, and signature curtain panel reveal (`scale 1.06 -> 1`).
2. **02 · The Experience of a Brand (`surface="ivory"`):** Centered-to-asymmetric editorial narrative `Identity becomes atmosphere.` examining spatial identity, customer experience, materials, lighting, and functional movement alongside a large hospitality spread (`gallery-05-hospitality-lounge`), animated via divider-line draws and clean photographic transitions.
3. **03 · Environments With Purpose (`surface="charcoal"`):** Asymmetric varied-ratio gallery showcasing verified commercial categories (`Hotels & Hospitality`, `Restaurants`, `Retail Stores`, `Convention & Lounges`) using `service-commercial-restaurant`, `service-commercial-retail`, `gallery-05-hospitality-lounge`, and `showroom-home-theatres-02-charcoal-lounge`, avoiding equal card grids.
4. **04 · Material, Light and Character (`surface="ink"`):** Dark editorial showcase `Character is constructed.` spotlighting architectural lighting, stone/metal finishes, sculptural seating, and fluted glass/joinery with directional reveals.
5. **05 · Design With Intention (`surface="ivory"`):** Approved commercial process sequence tailored to brand briefing, spatial concept, material durability coordination, and execution, linking to `/process` without outcome or schedule guarantees.
6. **06 · Build Something Distinctive (`surface="ink"`):** Headline `Give your brand a space of its own.` Primary CTA `Discuss your commercial project` → `/consultation?service=commercial`, secondary CTA `Explore our work` → `/projects`, plus next-service editorial link (`Workplace Interiors →`).

### Part C — Workplace Interiors (`/services/office`)
1. **01 · Designed Around People (`surface="ivory"`):** Structured architectural grid entrance with headline `Designed around people.`, supporting statement *"Considered workplaces that balance focus, collaboration and everyday comfort."*, open-plan office studio photography (`service-workplace-hero`), fine coordinate grid lines, and sequential panel reveals.
2. **02 · A Better Way to Work (`surface="mineral"`):** Split editorial manifesto `Space shapes the working day.` pairing contemporary office photography (`service-workplace-collaborative`) with five numbered architectural observations (`Focus`, `Collaboration`, `Comfort`, `Movement`, `Adaptability`) without productivity/wellbeing guarantees.
3. **03 · Different Spaces, Different Purposes (`surface="ivory"`):** Staggered varied-size architectural grid covering `Open Working Spaces`, `Conference Halls`, `Private & Focus Desk Zones`, `Collaborative Lounges`, and `Reception Thresholds` (`service-workplace-conference`, `gallery-04-workspace`, `service-workplace-collaborative`, `service-workplace-hero`), animated with sequential grid cell reveals and architectural numerals.
4. **04 · The Architecture of Everyday Work (`surface="charcoal"`):** Editorial detail study pairing workplace detail photography with an original conceptual workplace zoning SVG diagram (distinct from Phase 6A's residential blueprint; clearly labeled conceptual, zero fabricated scale/measurements) exploring spatial organization, lighting, furniture, and durability.
5. **05 · From Concept to Workplace (`surface="ivory"`):** Structured 4-stage process narrative aligned with verified stages (`Connect` → `Handover`), linking to `/process`.
6. **06 · The Next Working Environment (`surface="ink"`):** Headline `Make space for better ways of working.` Primary CTA `Discuss your workplace` → `/consultation?service=office`, secondary CTA `Explore our designs` → `/designs`, plus editorial navigation back to `Residential Interiors →` and `/services`.

---

## 4. Shared Architecture, Accessibility & Acceptance Criteria

- **Module Layout (`src/features/services/detail/`):**
  - `serviceDetailContent.ts` — Strongly typed content & asset registry per service slug.
  - `serviceDetailMotion.ts` — Distinct motion choreography helpers (`residential`, `commercial`, `office`) using scoped `useGSAP()` and `gsap.matchMedia()`.
  - `EditorialImage.tsx` — Responsive aspect-locked image frame with focal point, caption, and conceptual badge support.
  - `ServiceProcessPreview.tsx` — Variant-aware 4-stage process block (`horizontal`, `indexed-columns`, `structured-grid`).
  - `ServiceClosing.tsx` — Closing editorial CTA + restrained service-to-service & back-to-services navigation.
  - `ResidentialExperience.tsx`, `CommercialExperience.tsx`, `WorkplaceExperience.tsx` — Three genuinely distinct architectural page compositions.
  - `ServiceDetailExperience.tsx` — Clean dispatcher resolving by `service.slug`.
- **Accessibility & Performance Targets:** WCAG 2.2 AA contrast across all overlays (`>= 4.5:1`), single `<h1>` per page, decorative SVGs `aria-hidden="true"`, instant `prefers-reduced-motion: reduce` parity, `0` horizontal overflow (`360px`–`1920px` + `844×390`), `0` premature `/living-studio/` or WebGL requests, laboratory LCP target `<= 2.5s` and CLS `<= 0.1`.
