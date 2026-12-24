# Motion specification
GSAP + ScrollTrigger; Lenis optional desktop fine pointer only if native scrolling remains reliable. No scroll hijack or artificial loader. CSS for simple states. All animations scoped, cleaned on unmount, refreshed after layout/font/image changes. Never hide essential content before JS loads. Reduced-motion mode uses static content and instant navigation.

## Mobile Motion Parity (Permanent Project Requirement)
Both mobile and desktop viewports (`360px` through `1920px`) must preserve equivalent creative intent through responsive motion variants rather than disabling animation below desktop breakpoints:
- Native touch vertical scrolling remains the default on touch devices; desktop pin locks and horizontal scroll-jacking must never block mobile scrolling.
- Mobile viewports implement dedicated GSAP/ScrollTrigger variants (native sticky hero convergence, Philosophy image depth/masked reveal, Gallery subtle image reveals preserving native horizontal swipe, Room Explorer rectangular wipe transition, and Atelier portal expansion) with shorter distances, `svh`-safe viewport math, `transform`/`opacity`/`clip-path` composition, zero horizontal page overflow, and full `prefers-reduced-motion: reduce` fallbacks.

## Homepage choreography
- **Entrance (`01 / The Entrance`):** Dark `#151513` canvas with flanked `"Beyond spaces."` (left) and `"Into living."` (right) around the architectural portal (`0–15%`). On scroll (`15–75%`), the portal expands to full-bleed immersion while `"Beyond spaces."` and `"Into living."` converge smoothly inward into a balanced centered editorial composition over the image (`75–88%` composed hold), handing off continuously (`88–100%`) into Philosophy with zero opaque full-screen white veil and zero blank viewport gap. Mobile runs an independent touch-driven sticky expansion & convergence variant (`142svh` container).
- **Philosophy (`02 / The Philosophy`):** Early masked line reveals (`start: top 94%`), subtle clip-path reveal and responsive depth on both desktop and mobile so typography is visibly entering as the chapter rises into view.
- **Gallery (`03 / The Gallery`):** Desktop pinned horizontal exhibition (`pin: true`, travel measured dynamically from actual width, Prev/Next + progress bar, zero keyboard trap); mobile/tablet native horizontal swipe track (`scroll-snap-type`) with subtle card depth reveals; reduced-motion static/manually scrollable layout.
- **Rooms (`04 / The Rooms`):** Calm interactive showroom with WAI-ARIA tablist navigation and synchronized directional mask transition (`550–650ms`) on both desktop and mobile, keeping outgoing frames beneath incoming layers until ready.
- **Atelier (`05 / The Atelier`):** Asymmetric editorial portal expanding across scroll on Mineral `#DDD8CF` to reveal genuine Living Studio 3D rendered camera keyframe stills (`"Don't just imagine it. Step inside."`) before settling cleanly on `/living-studio` CTA—with zero homepage 3D downloads, dedicated mobile pacing, and static reduced-motion framing.
- **Details / Studio / Your Space (`06–08`):** Restrained boundary (`06 / The Details` ivory handoff) ahead of material closeups, expertise reveals, and calm closing consultation CTA.

## Navigation
Adaptive header tracks sequential surfaces (`ink` → `ivory` Philosophy → `charcoal` Gallery → `ivory` Rooms → `mineral` Atelier → `ivory` Details), fullscreen menu with keyboard Escape & focus restoration, direct URLs/back/forward cleanly supported, and GSAP/Lenis cleanup verified across navigation and resizes.
