import type { MetadataRoute } from "next";
import { getPublicEnv } from "@lib/env";

export default function robots(): MetadataRoute.Robots {
  const { indexable, publicSiteOrigin } = getPublicEnv();
  // Require both explicit indexable flag and a non-localhost public origin
  if (!indexable || !publicSiteOrigin) {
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
    sitemap: `${publicSiteOrigin}/sitemap.xml`,
  };
}
