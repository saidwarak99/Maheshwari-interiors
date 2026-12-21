import type { ReactNode } from "react";
import { cn } from "@lib/cn";

type HeadingTag = "h1" | "h2" | "h3" | "p";
type HeadingScale = "display" | "h1" | "h2" | "h3";

export interface EditorialHeadingProps {
  as?: HeadingTag;
  scale?: HeadingScale;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}

const scaleClasses: Record<HeadingScale, string> = {
  display: "miw-display",
  h1: "miw-h1",
  h2: "miw-h2",
  h3: "miw-h3",
};

/**
 * Editorial heading primitive pairing Manrope eyebrow labels with
 * Instrument Serif (regular 400) architectural headings.
 */
export function EditorialHeading({
  as: Tag = "h2",
  scale = "h2",
  eyebrow,
  children,
  className,
  id,
}: EditorialHeadingProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {eyebrow ? <p className="miw-eyebrow">{eyebrow}</p> : null}
      <Tag id={id} className={scaleClasses[scale]}>
        {children}
      </Tag>
    </div>
  );
}
