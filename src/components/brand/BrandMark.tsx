import Image from "next/image";
import { cn } from "@lib/cn";

export type BrandMarkVariant = "horizontal" | "stacked" | "monogram" | "original";
export type BrandMarkTone = "dark" | "light";

const MONOGRAM_ASSETS: Record<BrandMarkTone, { src: string; width: number; height: number }> = {
  dark: {
    src: "/brand/miw-monogram-dark.png",
    width: 512,
    height: 512,
  },
  light: {
    src: "/brand/miw-monogram-light.png",
    width: 512,
    height: 512,
  },
};

export interface BrandMarkProps {
  variant?: BrandMarkVariant;
  tone?: BrandMarkTone;
  className?: string;
  priority?: boolean;
}

/**
 * Renders the approved Maheshwari Interiors architectural M monogram
 * paired with crisp typographic lockups ("MAHESHWARI / INTERIORS") across
 * light and dark surfaces without distorting legacy raster wordmarks.
 */
export function BrandMark({
  variant = "horizontal",
  tone = "dark",
  className,
  priority = false,
}: BrandMarkProps) {
  const monogram = MONOGRAM_ASSETS[tone];
  const isLight = tone === "light";

  if (variant === "monogram" || variant === "original") {
    return (
      <Image
        src={monogram.src}
        alt="Maheshwari Interiors M monogram"
        width={monogram.width}
        height={monogram.height}
        priority={priority}
        className={cn("h-auto w-auto select-none object-contain", className)}
      />
    );
  }

  if (variant === "stacked") {
    return (
      <span
        className={cn(
          "inline-flex select-none flex-col items-center text-center",
          isLight ? "text-[#F5F3EE]" : "text-[#151513]",
          className
        )}
      >
        <Image
          src={monogram.src}
          alt="Maheshwari Interiors"
          width={monogram.width}
          height={monogram.height}
          priority={priority}
          className="h-16 w-16 object-contain md:h-[70px] md:w-[70px]"
        />
        <span className="mt-2.5 block font-serif text-[1.15rem] font-normal uppercase leading-none tracking-[0.24em] md:text-[1.3rem]">
          Maheshwari
        </span>
        <span className="mt-1.5 flex w-full items-center gap-2.5">
          <span
            aria-hidden="true"
            className={cn("h-px flex-1", isLight ? "bg-[#F5F3EE]/45" : "bg-[#151513]/35")}
          />
          <span className="font-sans text-[9px] font-medium uppercase leading-none tracking-[0.34em]">
            Interiors
          </span>
          <span
            aria-hidden="true"
            className={cn("h-px flex-1", isLight ? "bg-[#F5F3EE]/45" : "bg-[#151513]/35")}
          />
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2.5 lg:gap-3",
        isLight ? "text-[#F5F3EE]" : "text-[#151513]",
        className
      )}
    >
      <Image
        src={monogram.src}
        alt="Maheshwari Interiors"
        width={monogram.width}
        height={monogram.height}
        priority={priority}
        className="h-8 w-8 shrink-0 object-contain lg:h-10 lg:w-10"
      />
      <span className="flex flex-col items-stretch">
        <span className="block font-serif text-[15px] font-normal uppercase leading-none tracking-[0.22em] lg:text-[18px]">
          Maheshwari
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn("h-px flex-1", isLight ? "bg-[#F5F3EE]/45" : "bg-[#151513]/35")}
          />
          <span className="font-sans text-[8.5px] font-medium uppercase leading-none tracking-[0.32em] lg:text-[9.5px]">
            Interiors
          </span>
          <span
            aria-hidden="true"
            className={cn("h-px flex-1", isLight ? "bg-[#F5F3EE]/45" : "bg-[#151513]/35")}
          />
        </span>
      </span>
    </span>
  );
}
