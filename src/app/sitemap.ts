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

  const publishedProjects = await contentRepo.portfolio.listPublishedProjects();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/projects" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/projects" ? 0.9 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.75,
  }));

  return [...staticEntries, ...projectEntries];
}
