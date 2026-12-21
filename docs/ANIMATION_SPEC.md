# Motion specification
GSAP + ScrollTrigger; Lenis optional desktop fine pointer only if native scrolling remains reliable. No scroll hijack or artificial loader. CSS for simple states. All animations scoped, cleaned on unmount, refreshed after layout/font/image changes. Never hide essential content before JS loads. Reduced-motion mode uses static content and instant navigation.
## Homepage choreography (proposed tuning)
Entrance: dark canvas, split headline and framed photo; on scroll expand frame toward full bleed using transform/clip-path; text separates gently; transition to ivory. Desktop scrub over roughly 1 viewport of scroll, mobile unpinned short reveal. No WebGL hero.
Philosophy: line-mask reveal, stagger 80ms, subtle image depth; stable reading.
Gallery: desktop pinned horizontal exhibition with progress indicator; compute travel from actual width, no trapping; mobile native swipe or stacked cards with controls. Keyboard links always reachable; reduced motion static grid.
Rooms: image-led entrances, 250–450ms reveal, touch equivalent; no hover-only information.
Atelier: architectural portal teaser; explicit enter button loads 3D only on dedicated route; static fallback.
Details: subtle parallax and material closeups; avoid layout shifts.
Studio: restrained editorial reveals. Your Space: calm closing CTA, no animation delaying contact.
## Navigation
Adaptive header, fullscreen menu with numbered links and optional image previews on focus/hover. Major route transition 300–500ms proposed, image-to-detail transition only if reliable; fallback simple fade. Restore focus and scroll; direct URLs/back work. Mobile uses short fades, no pointer effects. Test route changes and resize for duplicate triggers. Use transform/opacity where possible. Record desktop/mobile before approval.
