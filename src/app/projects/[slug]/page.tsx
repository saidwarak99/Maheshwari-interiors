import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_TEST_FIXTURE_PROJECTS } from "@content/data/portfolioTestFixture";
import { contentRepo } from "@content/repositories";
import type { Project } from "@content/types";
import {
  ProjectDetailView,
  formatProjectCategoryLabel,
  resolveExhibitionProject,
} from "@features/portfolio";
import { getPublicEnv } from "@lib/env";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ __dev_fixture?: string }>;
}

async function resolveTargetProject(
  slug: string,
  allowDevFixture: boolean
): Promise<Project | null> {
  const published = await contentRepo.portfolio.getPublishedProjectBySlug(slug);
  if (published) {
    return published;
  }
  if (allowDevFixture && process.env.NODE_ENV === "development") {
    return PORTFOLIO_TEST_FIXTURE_PROJECTS.find((item) => item.slug === slug) ?? null;
  }
  return null;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedParams = searchParams ? await searchParams : {};
  const allowDevFixture =
    process.env.NODE_ENV === "development" &&
    resolvedParams.__dev_fixture === "phase3b";

  const project = await resolveTargetProject(slug, allowDevFixture);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = project.seo.title ?? project.title;
  const description = project.seo.description ?? (project.shortDescription || project.summary);

  let ogImages: Array<{ url: string; width: number; height: number; alt: string }> | undefined;
  if (project.heroMediaId && !allowDevFixture) {
    const heroMedia = await contentRepo.media.getMediaById(project.heroMediaId);
    if (heroMedia?.src) {
      ogImages = [
        {
          url: heroMedia.src,
          width: heroMedia.width,
          height: heroMedia.height,
          alt: heroMedia.alt,
        },
      ];
    }
  }

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${title} | Maheshwari Interiors`,
      description,
      url: `/projects/${project.slug}`,
      type: "article",
      ...(ogImages ? { images: ogImages } : {}),
    },
    ...(allowDevFixture ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ProjectDetailPage({
  params,
  searchParams,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const resolvedParams = searchParams ? await searchParams : {};
  const allowDevFixture =
    process.env.NODE_ENV === "development" &&
    resolvedParams.__dev_fixture === "phase3b";

  const project = await resolveTargetProject(slug, allowDevFixture);
  if (!project) {
    notFound();
  }

  const [mediaPool, materialPool, publishedRelated] = await Promise.all([
    contentRepo.media.listMedia(),
    contentRepo.catalogue.listMaterials(),
    allowDevFixture
      ? Promise.resolve<Project[]>([])
      : contentRepo.portfolio.listRelatedProjects(project.slug, 2),
  ]);

  const relatedRaw = allowDevFixture
    ? project.relatedProjectSlugs
        .map((relSlug) => PORTFOLIO_TEST_FIXTURE_PROJECTS.find((p) => p.slug === relSlug))
        .filter((item): item is Project => Boolean(item))
        .slice(0, 2)
    : publishedRelated;

  const resolvedProject = resolveExhibitionProject(project, mediaPool, materialPool);
  const resolvedRelated = relatedRaw.map((rel) =>
    resolveExhibitionProject(rel, mediaPool, materialPool)
  );

  const publicEnv = getPublicEnv();
  const creativeWorkLd = !allowDevFixture
    ? {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.shortDescription || project.summary,
        genre: formatProjectCategoryLabel(project.category),
        url: `${publicEnv.siteUrl.replace(/\/+$/, "")}/projects/${project.slug}`,
        creator: {
          "@type": "Organization",
          name: "Maheshwari Interiors",
        },
        ...(resolvedProject.coverMedia?.media.src
          ? { image: `${publicEnv.siteUrl.replace(/\/+$/, "")}${resolvedProject.coverMedia.media.src}` }
          : {}),
        ...(project.verifiedMetadata.completionYear
          ? { dateCreated: String(project.verifiedMetadata.completionYear) }
          : {}),
      }
    : null;

  return (
    <>
      {creativeWorkLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkLd) }}
        />
      ) : null}
      <ProjectDetailView
        resolvedProject={resolvedProject}
        relatedProjects={resolvedRelated}
        isFixturePreview={allowDevFixture}
      />
    </>
  );
}
