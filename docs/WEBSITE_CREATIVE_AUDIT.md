# Website Creative Audit — Mandatory Standards Gap & Improvement Plan

**Audit Date:** 2026-12-24  
**Baseline Commit:** `cdc23d9`  
**Audit Scope:** All 8 homepage chapters + supporting App Router pages against `docs/CREATIVE_EXPERIENCE_STANDARD.md`

---

## 1. Homepage 8-Chapter Briefness & Editorial Audit

| Chapter | Current Behavior | Assessment | Action Taken / Scheduled Phase |
| --- | --- | --- | --- |
| **01 / The Entrance** | Full-screen Architectural Threshold portal expanding & converging `"Beyond spaces. Into living."` | **Passes Creative Standard.** Iconic, minimal, high spatial drama. | Preserve cleanly. |
| **02 / The Philosophy** | Warm Ivory `"Spaces designed around life."` + sunlit dining portal + clean 2-sentence paragraph | **Passes Creative Standard.** Strong contrast & breathing room. | Minor mobile vertical tightening optional in Phase 7. |
| **03 / The Gallery** | Charcoal pinned horizontal 5-study exhibition (`01–05`) + concise exit spread | **Passes Creative Standard.** Exhibition pace & contrast strong. | Preserve cleanly. |
| **04 / The Rooms** | Ivory interactive WAI-ARIA tablist + rectangular directional mask transition | **Passes Creative Standard.** Calm tactile switcher. | Preserve cleanly. |
| **05 / The Atelier** *(Upgraded in Phase 5B.2)* | Previously used an unrelated isometric AI concept still + two multi-line copy blocks (`"Step inside."`, `"previewStatusNote"`, `"bodyCopy"`) | **Upgraded Now:** Replaced placeholder isometric still with **genuine multi-angle rendered 3D stills** scrubbed across scroll (`"Don't just imagine it. Step inside."` + single concise line `"Experience space, light and materials before they become reality."`) linking directly to `/living-studio`. | **Implemented in Phase 5B.2.** |
| **06 / The Details** | Staggered 4-plate Material Journal (`Natural Stone`, `Timber & Joinery`, `Tactile Fabrics`, `Architectural Finishes`) + closing motto | **Slightly wordy intro (`bodyParagraphs` × 2)** beside `supportingStatement`. | Keep intact now; trim `bodyParagraphs` down to 1 tighter sentence in Phase 7. |
| **07 / The Studio** | Charcoal editorial practice spread + 4 numbered Process cards/stages + CTA pair | **Dense below the Studio photograph:** `processStages` 4-item grid plus dual CTAs can feel slightly heavy compared to Chapters 01–05. | Defer layout refinement to Phase 6/7 (`Studio` + `Process` harmonization). |
| **08 / Your Space** | Twilight architectural room backdrop with overlaid editorial CTA (`"Begin your project"`) | **Strong visual closer.** Check optional removal of secondary `"Free Consultation"` tag pending owner sign-off. | Keep intact until Phase 6/7 owner copy approval. |

---

## 2. Supporting Route Audits (Deferred to Phase 6 / Phase 7)

1. **`/services` (`src/app/services/page.tsx`) — High Priority Upgrade (Phase 6):**
   - *Current Weakness:* Renders **three uniform bordered `article` cards side-by-side** (`col-span-4` × 3) with repeated eyebrow `"Interior Design & Execution"` and bullet lists — feels like a standard corporate template section rather than a luxury interior studio.
   - *Planned Fix (Phase 6):* Convert into **three sculptural full-width horizontal architectural rows (`01` Residential, `02` Commercial, `03` Office)** with alternating left/right editorial photography (`media-room-living-rooms`, `media-gallery-05-dining`, `media-gallery-04-workspace`), trim overlapping `short`/`detailed` text, and elevate detail routes (`/services/[slug]`).
2. **`/studio` & `/process` (`src/app/studio/page.tsx`, `src/app/process/page.tsx`) — Medium Priority Upgrade (Phase 6):**
   - *Current Weakness:* Pure stacked typographic prose + plain bordered `<ul>` differentiator columns without architectural studio imagery (`studio-practice-worktable` already exists on homepage!), plus `"formerly known as OM Creative Works"` appearing twice above the fold (`eyebrow` + opening paragraph) and multiple `"Book a free consultation"` labels.
   - *Planned Fix (Phase 6):* Pair studio narrative with worktable photography and tactile ruled timeline rows.
3. **`/contact` (`src/app/contact/page.tsx`) — Low-Medium Polish (Phase 6):**
   - *Current Weakness:* Three-sentence prose opening before the buttons; `"Book a free consultation"` still hardcoded.
   - *Planned Fix (Phase 6):* Streamline opening to 1 serene editorial prompt (`"Begin a conversation about your space."`) above spacious WhatsApp, phone, email, and Hyderguda address blocks.
4. **`/designs` & `/projects` — Already High Craft:**
   - Showroom `/designs` (Phase 4B/4C) and Projects empty exhibition `/projects` (Phase 4A) already honor asymmetric proportions and clear conceptual disclosures.
