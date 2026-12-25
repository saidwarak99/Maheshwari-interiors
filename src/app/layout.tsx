import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { contentRepo } from "@content/repositories";
import { SiteFooter } from "@components/layout/SiteFooter";
import { SiteHeader } from "@components/layout/SiteHeader";
import { MotionProvider, RouteTransition } from "@features/motion";
import { getPublicEnv } from "@lib/env";
import "./globals.css";

const manrope = localFont({
  src: [
    {
      path: "../fonts/manrope-latin.woff2",
      weight: "400 500",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-regular-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const publicEnv = getPublicEnv();

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: "Maheshwari Interiors",
    template: "%s | Maheshwari Interiors",
  },
  description:
    "Maheshwari Interiors (formerly known as OM Creative Works) — Hyderabad architectural interior design & execution. Spaces designed around life.",
  openGraph: {
    title: "Maheshwari Interiors",
    description:
      "Hyderabad-based residential, commercial, and office interior design & execution practice. Spaces designed around life.",
    siteName: "Maheshwari Interiors",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: publicEnv.indexable,
    follow: publicEnv.indexable,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [business, navigation] = await Promise.all([
    contentRepo.business.getBusinessInfo(),
    contentRepo.business.getNavigation(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignService",
    name: business.brandName,
    alternateName: business.formerBrandName,
    description: business.missionStatement,
    areaServed: business.locationScope,
    ...(business.verifiedContacts.email.value
      ? { email: business.verifiedContacts.email.value }
      : {}),
    telephone: [
      business.verifiedContacts.phone.value,
      business.verifiedContacts.secondaryPhone.value,
    ].filter(Boolean),
    ...(business.verifiedContacts.officeAddress.value
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "LIG-153, Street No. 20, HUDA Colony, Hyderguda, Attapur, Rajendranagar",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            postalCode: "500048",
            addressCountry: "IN",
          },
        }
      : {}),
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${instrumentSerif.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader navigation={navigation} />
          <main id="main-content" className="flex-1">
            <RouteTransition>{children}</RouteTransition>
          </main>
          <SiteFooter business={business} navigation={navigation} />
        </MotionProvider>
      </body>
    </html>
  );
}
