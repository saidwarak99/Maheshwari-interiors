import { contentRepo } from "@content/repositories";
import { ArchitecturalThresholdHero } from "@features/home/ArchitecturalThresholdHero";
import { PhilosophyBoundary } from "@features/home/PhilosophyBoundary";

export default async function HomePage() {
  const [business, selectedHero] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.media.getSelectedHeroAsset(),
  ]);

  if (!selectedHero) {
    throw new Error("No selected hero asset configured in HOMEPAGE_ASSET_CONFIG.");
  }

  return (
    <>
      <ArchitecturalThresholdHero
        heroAsset={selectedHero}
        supportingHeadline={business.supportingHeadline}
        serviceRegion={business.serviceRegion}
      />
      <PhilosophyBoundary primaryTagline={business.primaryTagline} />
    </>
  );
}
