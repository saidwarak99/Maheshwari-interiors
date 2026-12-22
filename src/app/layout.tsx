import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { contentRepo } from "@content/repositories";
import { SiteFooter } from "@components/layout/SiteFooter";
import { SiteHeader } from "@components/layout/SiteHeader";
import { MotionProvider } from "@features/motion";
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
    default: "Maheshwari Interior Works",
    template: "%s | Maheshwari Interior Works",
  },
  description:
    "Maheshwari Interior Works — Spaces designed around life. Minimal when still. Cinematic when moving.",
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

  return (
    <html lang="en" className={`${manrope.variable} ${instrumentSerif.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader navigation={navigation} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter business={business} navigation={navigation} />
        </MotionProvider>
      </body>
    </html>
  );
}
