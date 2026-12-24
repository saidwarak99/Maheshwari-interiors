import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import {
  DesignDetailClient,
  recommendRelatedDesigns,
  resolveCatalogueDesign,
} from "@features/catalogue";
import { getPublicEnv } from "@lib/env";

interface DesignDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: DesignDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const design = await contentRepo.catalogue.getDesignBySlug(slug);

  if (!design) {
    return {
      title: "Design Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = design.seo.title ?? design.title;
  const description = design.seo.description ?? (design.shortDescription || design.summary);
  const cover = design.coverMediaId
    ? await contentRepo.media.getMediaById(design.coverMediaId)
    : null;

  return {
    title,
    description,
    alternates: {
      canonical: `/designs/${design.slug}`,
    },
    openGraph: {
      title: `${title} | Maheshwari Interiors Showroom`,
      description,
      url: `/designs/${design.slug}`,
      type: "article",
      ...(cover?.src
        ? {
            images: [
              {
                url: cover.src,
                width: cover.width,
                height: cover.height,
                alt: cover.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function DesignDetailPage({ params }: DesignDetailPageProps) {
  const { slug } = await params;
  const design = await contentRepo.catalogue.getDesignBySlug(slug);

  if (!design) {
    notFound();
  }

  const [allDesigns, collections, stylesPool, materialsPool, mediaPool, business] =
    await Promise.all([
      contentRepo.catalogue.listDesigns(),
      contentRepo.catalogue.listRoomCategories(),
      contentRepo.catalogue.listDesignStyles(),
      contentRepo.catalogue.listMaterials(),
      contentRepo.media.listMedia(),
      contentRepo.business.getBusinessInfo(),
    ]);

  const resolved = resolveCatalogueDesign(
    design,
    collections,
    stylesPool,
    materialsPool,
    mediaPool
  );
  const related = recommendRelatedDesigns(design, allDesigns, 3).map((item) =>
    resolveCatalogueDesign(item, collections, stylesPool, materialsPool, mediaPool)
  );
  const { publicSiteOrigin } = getPublicEnv();

  return (
    <DesignDetailClient
      resolved={resolved}
      allPublishedIds={allDesigns.map((d) => d.id)}
      related={related}
      whatsappDigits={business.verifiedContacts.whatsapp.value}
      siteUrl={publicSiteOrigin ?? ""}
    />
  );
}
