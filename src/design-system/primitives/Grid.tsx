import type { ReactNode } from "react";
import { cn } from "@lib/cn";

export interface GridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Responsive architectural grid (4 cols mobile, 8 cols tablet, 12 cols desktop).
 */
export function Grid({ children, className }: GridProps) {
  return <div className={cn("miw-grid", className)}>{children}</div>;
}
