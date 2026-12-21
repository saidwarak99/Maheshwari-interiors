import { describe, expect, it } from "vitest";
import { PALETTE, SEMANTIC_TEXT_ACCESSIBILITY } from "@design-system/tokens";
import { contrastRatio } from "@lib/contrast";

describe("Design System Colour & WCAG 2.2 Contrast", () => {
  it("defines all six core architectural palette colours", () => {
    expect(PALETTE.warmIvory.hex).toBe("#F5F3EE");
    expect(PALETTE.mineral.hex).toBe("#DDD8CF");
    expect(PALETTE.taupe.hex).toBe("#A49B8C");
    expect(PALETTE.mutedSage.hex).toBe("#77796B");
    expect(PALETTE.charcoal.hex).toBe("#35332F");
    expect(PALETTE.architecturalInk.hex).toBe("#151513");
  });

  it("ensures every semantic text/background pair satisfies WCAG 2.2 AA (>= 4.5:1)", () => {
    for (const [key, pair] of Object.entries(SEMANTIC_TEXT_ACCESSIBILITY)) {
      const ratio = contrastRatio(pair.fg, pair.bg);
      expect(ratio, `${key} (${pair.fg} on ${pair.bg})`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("confirms muted decorative colours fail AA on Warm Ivory and are excluded from body text", () => {
    expect(contrastRatio(PALETTE.taupe.hex, PALETTE.warmIvory.hex)).toBeLessThan(4.5);
    expect(contrastRatio(PALETTE.mutedSage.hex, PALETTE.warmIvory.hex)).toBeLessThan(4.5);
  });
});
