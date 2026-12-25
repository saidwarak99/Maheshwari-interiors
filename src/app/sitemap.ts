import type { MetadataRoute } from "next";
import { contentRepo } from "@content/repositories";
import { getPublicEnv } from "@lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { siteUrl } = getPublicEnv();
  const baseUrl = siteUrl.replace(/\/+$/, "");

  const staticRoutes = [
    "",
    "/projects",
    "/designs",
    "/living-studio",
    "/services",
    "/studio",
    "/process",
    "/contact",
    "/consultation",
    "/privacy",
  ];

  const [publishedProjects, publishedDesigns, services] = await Promise.all([
    contentRepo.portfolio.listPublishedProjects(),
    contentRepo.catalogue.listDesigns(),
    contentRepo.services.listServices(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/projects" || route === "/designs" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/projects" || route === "/designs" ? 0.9 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.75,
  }));

  const designEntries: MetadataRoute.Sitemap = publishedDesigns.map((design) => ({
    url: `${baseUrl}/designs/${design.slug}`,
    changeFrequency: "monthly",
    priority: design.featured ? 0.8 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries, ...projectEntries, ...designEntries];
}
