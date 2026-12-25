import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentRepo } from "@content/repositories";
import {
  getServiceDetailExperienceMeta,
  ServiceDetailExperience,
} from "@features/services/detail";

export async function generateStaticParams() {
  const services = await contentRepo.services.listServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await contentRepo.services.getServiceBySlug(slug);
  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  const meta = getServiceDetailExperienceMeta(service.slug);
  const title =
    service.slug === "office"
      ? "Workplace Interiors — Office Interior Design"
      : service.seo.title;

  return {
    title,
    description: service.seo.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${title} | Maheshwari Interiors`,
      description: service.seo.description,
      url: `/services/${service.slug}`,
      type: "website",
      ...(meta?.heroImage ? { images: [{ url: meta.heroImage }] } : {}),
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, business] = await Promise.all([
    contentRepo.services.getServiceBySlug(slug),
    contentRepo.business.getBusinessInfo(),
  ]);

  if (!service) {
    notFound();
  }

  return (
    <ServiceDetailExperience
      service={service}
      processStages={business.processStages}
    />
  );
}
