import type { MetadataRoute } from "next";
import { getPublicEnv } from "@lib/env";

export default function robots(): MetadataRoute.Robots {
  const { indexable, siteUrl } = getPublicEnv();
  if (!indexable) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/design-system"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
