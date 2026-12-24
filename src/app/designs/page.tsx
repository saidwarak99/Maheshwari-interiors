import type { Metadata } from "next";
import { contentRepo } from "@content/repositories";
import {
  ShowroomClient,
  parseCatalogueFiltersFromSearchParams,
} from "@features/catalogue";

export const metadata: Metadata = {
  title: "Design Showroom",
  description:
    "Discover your possibilities — explore curated interior concepts, architectural details, and material expressions across eight Maheshwari Interiors collections.",
  alternates: {
    canonical: "/designs",
  },
  openGraph: {
    title: "Design Showroom | Maheshwari Interiors",
    description:
      "Curated interior design concepts across Living spaces, Main doors, Profile lighting, Glass profiles, Modular kitchens, Home theatres, TV cabinets, and Wardrobe designs.",
    url: "/designs",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

interface DesignsPageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export default async function DesignsPage({ searchParams }: DesignsPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};

  const [collections, designs, stylesPool, materialsPool, mediaPool, entranceAsset] =
    await Promise.all([
      contentRepo.catalogue.listRoomCategories(),
      contentRepo.catalogue.listDesigns(),
      contentRepo.catalogue.listDesignStyles(),
      contentRepo.catalogue.listMaterials(),
      contentRepo.media.listMedia(),
      contentRepo.media.getMediaById("media-hero-c-light-material"),
    ]);

  const initialFilters = parseCatalogueFiltersFromSearchParams(resolvedParams, collections);
  const fallbackEntrance =
    entranceAsset ?? mediaPool.find((m) => m.id === "media-room-living-rooms") ?? mediaPool[0]!;

  return (
    <ShowroomClient
      collections={collections}
      designs={designs}
      stylesPool={stylesPool}
      materialsPool={materialsPool}
      mediaPool={mediaPool}
      entranceAsset={fallbackEntrance}
      initialFilters={initialFilters}
    />
  );
}
