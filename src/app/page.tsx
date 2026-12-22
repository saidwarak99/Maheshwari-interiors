import { contentRepo } from "@content/repositories";
import { ArchitecturalThresholdHero } from "@features/home/ArchitecturalThresholdHero";
import { GalleryBoundary } from "@features/home/GalleryBoundary";
import { PhilosophySection } from "@features/home/PhilosophySection";

export default async function HomePage() {
  const [business, selectedHero, philosophyAssets] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.media.getSelectedHeroAsset(),
    contentRepo.media.listHomepageAssets("philosophy"),
  ]);

  const philosophyPrimary = philosophyAssets[0];

  if (!selectedHero || !philosophyPrimary) {
    throw new Error("Required Phase 2C homepage assets are missing from HOMEPAGE_ASSET_CONFIG.");
  }

  return (
    <>
      <ArchitecturalThresholdHero
        heroAsset={selectedHero}
        supportingHeadline={business.supportingHeadline}
        serviceRegion={business.serviceRegion}
      />
      <PhilosophySection content={business.philosophyChapter} asset={philosophyPrimary} />
      <GalleryBoundary />
    </>
  );
}
