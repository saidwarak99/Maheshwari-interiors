import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import { RouteStub } from "@components/layout/RouteStub";

export default async function DesignDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = await contentRepo.catalogue.getDesignBySlug(slug);

  if (!design) {
    notFound();
  }

  return (
    <RouteStub
      routePath={`/designs/${design.slug}`}
      phase="Phase 4"
      eyebrow={`Conceptual Design · ${design.provenance}`}
      title={design.title}
      summary={design.summary}
      requirementsNote="Phase 4 will add palette swatches, material specs, save/shortlist toggle (miw:saved:v1), and deterministic related concepts."
    />
  );
}
