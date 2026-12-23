# Architectural Portfolio Experience Specification — Phase 3B Blueprint

**Target Routes:** `/projects` (Portfolio Exhibition Index) and `/projects/[slug]` (Individual Project Case Study)
**Design Language:** Editorial Architectural Minimalism (`#F5F3EE` Warm Ivory, `#35332F` Charcoal contrast accents, `#151513` Ink, `Instrument Serif` + `Manrope`)

---

## 1. `/projects` — Portfolio Index Architecture

### 1.1 Honest Empty-State Mode (Current Verified Count: `0`)
When `contentRepo.portfolio.listPublishedProjects()` returns `[]`:
- Display an understated editorial notice ("Completed works are currently being curated for publication").
- Provide clear links to `/designs` (conceptual room inspiration), `/services`, and `/consultation` ("Begin a conversation →").
- Never display sample projects, fake thumbnails, or placeholder metrics.

### 1.2 Active Portfolio Mode (Post Client Project Sign-Off)
- **Category Filters:** `All`, `Residential`, `Commercial`, `Office`, `Kitchens`, `Wardrobes` using crisp hairline buttons (`min-h-[44px]`, URL search param sync `?category=...` cleanly supported).
- **Editorial Grid:** Asymmetric architectural layout (alternating `7-col` landscape hero card + `5-col` vertical specimen or generous 2-column exhibition grid with generous gutter `--gutter-x`).
- **Card Metadata:** Project number (`01`, `02`), typology eyebrow, serif title, verified scope/location note (e.g., `Hyderabad` when verified), zero generic drop shadows or SaaS pills.

---

## 2. `/projects/[slug]` — Individual Project Narrative Experience

1. **Architectural Opening (`#F5F3EE` Ivory or Ink Threshold):**
   - Backcrumb (`← All Projects`), typology eyebrow, large display `<h1>` in Instrument Serif, editorial summary paragraph, and wide architectural `heroMediaId` opening frame (`priority` load).
   - Verified metadata table (rendering ONLY non-null fields from `verifiedMetadata`: Completion Year, Area Sq. Ft., Scope, City/Locality — automatically omitting any `null` attribute).
2. **Spatial Storytelling Chapters (`project.spatialChapters`):**
   - Numbered chapters (`01`, `02`, `03`...) stepping room-by-room from arrival threshold to private spaces.
   - Alternating asymmetric desktop columns pairing spatial narrative paragraphs, linked material swatches (`materialIds` -> Mineral palette notes), and high-resolution room photography.
3. **Accessible Full Exhibition Viewer / Lightbox (`galleryMediaIds`):**
   - Clean keyboard-accessible gallery modal (`Escape` closes, `ArrowLeft` / `ArrowRight` cycles, visible caption & focus trap restoration to trigger image).
4. **Related Projects & Closing Consultation:**
   - Queries `contentRepo.portfolio.listRelatedProjects(slug, 2)` for max 2 complementary verified commissions.
   - Closes cleanly into a calm consultation invitation (`/consultation?project=<slug>`).

---

## 3. Motion, Mobile & Performance Guardrails

- Reveal motion uses existing `@features/motion/gsapSetup` (`once: true` masked typography, zero heavy scroll-jacking).
- Responsive `next/image` derivatives (`480w`, `768w`, `1152w`, `1344w`) with `loading="lazy"` on gallery chapters below the fold.
- No dynamic route crash when slug is absent (`notFound()` cleanly handles unverified/draft slugs).
