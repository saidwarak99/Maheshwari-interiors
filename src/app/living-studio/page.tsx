import { contentRepo } from "@content/repositories";
import { ActionLink, EditorialHeading, ResponsiveFrame, Section } from "@design-system/index";

export const metadata = {
  title: "Living Studio",
};

export default async function LivingStudioPage() {
  const scenes = await contentRepo.scenes.listScenes();
  const primaryScene = scenes[0];

  return (
    <Section surface="charcoal" spacing="spacious">
      <div className="max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-3 border border-[var(--surface-border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em]">
          <span>Phase 5</span>
          <span aria-hidden="true">/</span>
          <code>/living-studio</code>
        </div>
        <EditorialHeading as="h1" scale="h1" eyebrow="Conceptual 3D Walkthrough">
          {primaryScene ? primaryScene.title : "Living Studio"}
        </EditorialHeading>
        <p className="miw-measure text-base text-[var(--miw-mineral)]">
          {primaryScene?.summary}
        </p>
        <ResponsiveFrame
          ratio="16/9"
          statusLabel="Static Fallback Slot"
          caption="Three.js / R3F is intentionally NOT loaded in Phase 1. Phase 5 will lazy-load a single licensed GLB scene with camera stops, hotspots, and static fallback."
        />
        <ActionLink href="/" variant="secondary">
          Return to Phase 1 Overview
        </ActionLink>
      </div>
    </Section>
  );
}
