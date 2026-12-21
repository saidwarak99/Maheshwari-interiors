import Image from "next/image";
import { cn } from "@lib/cn";

export type BrandMarkVariant = "horizontal" | "stacked" | "monogram" | "original";
export type BrandMarkTone = "dark" | "light";

interface BrandAssetSpec {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const ASSET_MAP: Record<string, BrandAssetSpec> = {
  "horizontal-dark": {
    src: "/brand/miw-logo-horizontal-dark.png",
    width: 999,
    height: 180,
    alt: "Maheshwari Interior Works",
  },
  "horizontal-light": {
    src: "/brand/miw-logo-horizontal-light.png",
    width: 999,
    height: 180,
    alt: "Maheshwari Interior Works",
  },
  "stacked-dark": {
    src: "/brand/miw-logo-dark.png",
    width: 1221,
    height: 631,
    alt: "Maheshwari Interior Works",
  },
  "stacked-light": {
    src: "/brand/miw-logo-light.png",
    width: 1221,
    height: 631,
    alt: "Maheshwari Interior Works",
  },
  "monogram-dark": {
    src: "/brand/miw-monogram-dark.png",
    width: 512,
    height: 512,
    alt: "Maheshwari Interior Works M monogram",
  },
  "monogram-light": {
    src: "/brand/miw-monogram-light.png",
    width: 512,
    height: 512,
    alt: "Maheshwari Interior Works M monogram",
  },
  "original-dark": {
    src: "/brand/miw-logo-transparent.png",
    width: 1221,
    height: 631,
    alt: "Maheshwari Interior Works",
  },
  "original-light": {
    src: "/brand/miw-logo-transparent.png",
    width: 1221,
    height: 631,
    alt: "Maheshwari Interior Works",
  },
};

export interface BrandMarkProps {
  variant?: BrandMarkVariant;
  tone?: BrandMarkTone;
  className?: string;
  priority?: boolean;
}

/**
 * Renders the approved Maheshwari Interior Works brand assets without
 * distorting proportions or running Phase 2+ logo animations.
 */
export function BrandMark({
  variant = "horizontal",
  tone = "dark",
  className,
  priority = false,
}: BrandMarkProps) {
  const spec = ASSET_MAP[`${variant}-${tone}`] ?? ASSET_MAP["horizontal-dark"]!;
  return (
    <Image
      src={spec.src}
      alt={spec.alt}
      width={spec.width}
      height={spec.height}
      priority={priority}
      className={cn("h-auto w-auto select-none object-contain", className)}
    />
  );
}
