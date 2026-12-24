import type { Metadata } from "next";
import { PORTFOLIO_TEST_FIXTURE_PROJECTS } from "@content/data/portfolioTestFixture";
import { contentRepo } from "@content/repositories";
import {
  ProjectsExhibitionClient,
  resolveExhibitionProject,
  type ResolvedConceptualStudy,
} from "@features/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore the Maheshwari Interiors architectural portfolio framework and conceptual interior design studies across Hyderabad residential, commercial, and office spaces.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Portfolio | Maheshwari Interiors",
    description:
      "Spaces with character — architectural interior design portfolio and conceptual studies by Maheshwari Interiors, Hyderabad.",
    url: "/projects",
    type: "website",
  },
};

interface ProjectsPageProps {
  searchParams?: Promise<{ __dev_fixture?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const allowDevFixture =
    process.env.NODE_ENV === "development" &&
    resolvedSearchParams.__dev_fixture === "phase3b";

  const [publishedProjects, galleryChapter, galleryAssets, mediaPool, materialPool] =
    await Promise.all([
      contentRepo.portfolio.listPublishedProjects(),
      contentRepo.gallery.getGalleryChapter(),
      contentRepo.media.listHomepageAssets("gallery"),
      contentRepo.media.listMedia(),
      contentRepo.catalogue.listMaterials(),
    ]);

  const activeProjects = allowDevFixture ? PORTFOLIO_TEST_FIXTURE_PROJECTS : publishedProjects;

  const resolvedProjects = activeProjects.map((project) =>
    resolveExhibitionProject(project, mediaPool, materialPool)
  );

  const assetById = new Map(galleryAssets.map((item) => [item.id, item]));
  const conceptualStudies: ResolvedConceptualStudy[] = galleryChapter.studies
    .filter((study) => study.published)
    .map((study) => {
      const asset = assetById.get(study.homepageAssetId);
      return asset ? { study, asset } : null;
    })
    .filter((item): item is ResolvedConceptualStudy => Boolean(item));

  return (
    <ProjectsExhibitionClient
      projects={resolvedProjects}
      conceptualStudies={conceptualStudies}
      collectionDisclosure={galleryChapter.collectionDisclosure}
      isFixturePreview={allowDevFixture}
    />
  );
}
