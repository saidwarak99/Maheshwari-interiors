import type { MetadataRoute } from "next";
import { getPublicEnv } from "@lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getPublicEnv();
  const routes = [
    "/",
    "/projects",
    "/designs",
    "/saved",
    "/living-studio",
    "/services",
    "/studio",
    "/process",
    "/consultation",
    "/contact",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
