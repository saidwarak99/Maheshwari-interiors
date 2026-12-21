import type { ReactNode } from "react";
import { cn } from "@lib/cn";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}

/**
 * Editorial container enforcing the 1600px max width and fluid gutters.
 */
export function Container({ children, className, bleed = false }: ContainerProps) {
  return (
    <div className={cn(bleed ? "w-full" : "miw-container", className)}>
      {children}
    </div>
  );
}
