import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import { LivingStudioFoundationClient } from "@features/living-studio";

export const metadata: Metadata = {
  title: "The Living Studio",
  description:
    "Explore the conceptual four-zone residential Living Studio spatial exhibition by Maheshwari Interiors — opt-in 3D architecture with full photographic fallback.",
};

export default async function LivingStudioPage() {
  const scenes = await contentRepo.scenes.listScenes();
  const primaryScene = scenes[0] ?? {
    id: "scene-atelier-threshold",
    slug: "atelier-residence-concept",
    title: "Atelier Residence — Conceptual 3D Environment",
    summary:
      "Conceptual architectural visualization introducing our interactive Living Studio walkthrough.",
    assetIds: [],
    cameraStops: [],
    hotspots: [],
    fallbackMediaId: "media-atelier-concept",
    status: "placeholder-dev" as const,
  };

  return <LivingStudioFoundationClient scene={primaryScene} />;
}
