import Image from "next/image";
import { cn } from "@lib/cn";
import type { EditorialPhotoSpec } from "./serviceDetailContent";

export interface EditorialImageProps {
  photo: EditorialPhotoSpec;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
  borderClass?: string;
  bgClass?: string;
  captionClass?: string;
  imageClassName?: string;
  showCaption?: boolean;
  className?: string;
}

/**
 * Shared aspect-locked architectural photography frame with responsive portrait swap
 * support, configurable focal point, and optional editorial caption.
 */
export function EditorialImage({
  photo,
  aspectClass = "aspect-[4/3]",
  sizes = "(max-width: 1023px) 92vw, 55vw",
  priority = false,
  borderClass = "border-[var(--surface-border)]",
  bgClass = "bg-[var(--surface-elevated)]",
  captionClass = "text-[var(--surface-fg-muted)]",
  imageClassName,
  showCaption = true,
  className,
}: EditorialImageProps) {
  const hasMobileCrop = Boolean(photo.mobileSrc);

  return (
    <figure className={cn("space-y-2.5", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden border",
          aspectClass,
          borderClass,
          bgClass
        )}
      >
        {hasMobileCrop ? (
          <>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={sizes}
              priority={priority}
              className={cn("hidden h-full w-full object-cover lg:block", imageClassName)}
              style={{ objectPosition: photo.focalPoint }}
            />
            <Image
              src={photo.mobileSrc!}
              alt={photo.alt}
              width={576}
              height={720}
              sizes="(max-width: 1023px) 92vw, 600px"
              priority={priority}
              className={cn("block h-full w-full object-cover lg:hidden", imageClassName)}
              style={{ objectPosition: photo.focalPoint }}
            />
          </>
        ) : (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            priority={priority}
            className={cn("h-full w-full object-cover", imageClassName)}
            style={{ objectPosition: photo.focalPoint }}
          />
        )}
      </div>

      {showCaption && (photo.caption || photo.disclosure) ? (
        <figcaption className={cn("flex flex-wrap items-baseline justify-between gap-2 text-xs", captionClass)}>
          <span>{photo.caption ?? photo.disclosure}</span>
          {photo.caption && photo.disclosure ? (
            <span className="opacity-80">{photo.disclosure}</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
