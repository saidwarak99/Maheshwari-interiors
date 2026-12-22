"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Idempotent GSAP plugin registration safe for React Strict Mode and Next.js navigation.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || registered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  registered = true;
}

export { gsap, ScrollTrigger, useGSAP };
