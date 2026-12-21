import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import { RouteStub } from "@components/layout/RouteStub";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await contentRepo.services.getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <RouteStub
      routePath={`/services/${service.slug}`}
      phase="Phase 6"
      eyebrow="Provisional Service"
      title={service.title}
      summary={service.summary}
      requirementsNote={service.deliverablesNote}
    />
  );
}
