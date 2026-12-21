import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import { RouteStub } from "@components/layout/RouteStub";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await contentRepo.portfolio.getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <RouteStub
      routePath={`/projects/${project.slug}`}
      phase="Phase 3"
      eyebrow="Project Story"
      title={project.title}
      summary={project.summary}
      requirementsNote="Room-by-room exhibition, accessible image viewer, and related work will be built in Phase 3."
    />
  );
}
