import { contentRepo } from "@content/repositories";
import { ArchitecturalThresholdHero } from "@features/home/ArchitecturalThresholdHero";
import { GallerySection, type ResolvedGalleryStudy } from "@features/home/GallerySection";
import { PhilosophySection } from "@features/home/PhilosophySection";
import { RoomsBoundary } from "@features/home/RoomsBoundary";

export default async function HomePage() {
  const [business, selectedHero, philosophyAssets, galleryChapter, galleryAssets] =
    await Promise.all([
      contentRepo.business.getBusinessInfo(),
      contentRepo.media.getSelectedHeroAsset(),
      contentRepo.media.listHomepageAssets("philosophy"),
      contentRepo.gallery.getGalleryChapter(),
      contentRepo.media.listHomepageAssets("gallery"),
    ]);

  const philosophyPrimary = philosophyAssets[0];

  if (!selectedHero || !philosophyPrimary) {
    throw new Error("Required homepage hero or philosophy assets are missing.");
  }

  const assetById = new Map(galleryAssets.map((item) => [item.id, item]));
  const resolvedStudies: ResolvedGalleryStudy[] = galleryChapter.studies.map((study) => {
    const asset = assetById.get(study.homepageAssetId);
    if (!asset) {
      throw new Error(`Missing gallery asset "${study.homepageAssetId}" for "${study.slug}".`);
    }
    return { ...study, asset };
  });

  return (
    <>
      <ArchitecturalThresholdHero
        heroAsset={selectedHero}
        supportingHeadline={business.supportingHeadline}
        serviceRegion={business.serviceRegion}
      />
      <PhilosophySection content={business.philosophyChapter} asset={philosophyPrimary} />
      <GallerySection content={galleryChapter} studies={resolvedStudies} />
      <RoomsBoundary />
    </>
  );
}
