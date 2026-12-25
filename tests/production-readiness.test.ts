import { afterEach, describe, expect, it, vi } from "vitest";
import { validatePublicSiteOrigin } from "@lib/env";
import robots from "../src/app/robots";

describe("Batch C — Production Readiness & SEO Safety", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("disallows indexing when NEXT_PUBLIC_INDEXABLE is false or site origin is missing/localhost", () => {
    vi.stubEnv("NEXT_PUBLIC_INDEXABLE", "false");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });

    vi.stubEnv("NEXT_PUBLIC_INDEXABLE", "true");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(robots().sitemap).toBeUndefined();

    vi.stubEnv("NEXT_PUBLIC_INDEXABLE", "true");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("allows indexing and emits sitemap only when explicitly enabled with a valid public origin", () => {
    vi.stubEnv("NEXT_PUBLIC_INDEXABLE", "true");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://maheshwari-example.in");
    const result = robots();
    expect(result.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/design-system"],
    });
    expect(result.sitemap).toBe("https://maheshwari-example.in/sitemap.xml");
  });

  it("rejects non-http protocols and loopback hosts in validatePublicSiteOrigin", () => {
    expect(validatePublicSiteOrigin("http://127.0.0.1:3000")).toBeNull();
    expect(validatePublicSiteOrigin("http://0.0.0.0:3000")).toBeNull();
    expect(validatePublicSiteOrigin("javascript:alert(1)")).toBeNull();
    expect(validatePublicSiteOrigin("https://maheshwari-example.in/path")).toBe(
      "https://maheshwari-example.in"
    );
  });
});
