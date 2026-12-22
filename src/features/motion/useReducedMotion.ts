"use client";

import { useEffect, useState } from "react";
import { MOTION_MEDIA_QUERIES } from "./tokens";

/**
 * Subscribes safely to `(prefers-reduced-motion: reduce)` without SSR mismatch.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia(MOTION_MEDIA_QUERIES.reducedMotion);
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
