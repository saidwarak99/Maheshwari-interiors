/**
 * Public runtime environment configuration.
 * Keep strictly public (NEXT_PUBLIC_*) and database-free.
 */
export interface PublicEnvConfig {
  siteUrl: string;
  indexable: boolean;
  whatsappNumber: string | null;
  studioEmail: string | null;
}

function cleanOptional(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

export function getPublicEnv(): PublicEnvConfig {
  return {
    siteUrl: cleanOptional(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
    indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
    whatsappNumber: cleanOptional(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    studioEmail: cleanOptional(process.env.NEXT_PUBLIC_STUDIO_EMAIL),
  };
}
