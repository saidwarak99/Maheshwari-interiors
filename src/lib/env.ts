/**
 * Public runtime environment configuration.
 * Keep strictly public (NEXT_PUBLIC_*) and database-free.
 */
export interface PublicEnvConfig {
  siteUrl: string;
  publicSiteOrigin: string | null;
  indexable: boolean;
  whatsappNumber: string | null;
  studioEmail: string | null;
}

function cleanOptional(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

/**
 * Validates that a configured site origin is an actual public http(s) domain
 * and never exposes localhost or loopback addresses in customer-facing messages.
 */
export function validatePublicSiteOrigin(rawUrl: string | undefined | null): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host === "[::1]" ||
      host.endsWith(".local")
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getPublicEnv(): PublicEnvConfig {
  const publicOrigin = validatePublicSiteOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  return {
    siteUrl: cleanOptional(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
    publicSiteOrigin: publicOrigin,
    indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
    whatsappNumber: cleanOptional(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    studioEmail: cleanOptional(process.env.NEXT_PUBLIC_STUDIO_EMAIL),
  };
}
