import { STUDIO_PERFORMANCE_BUDGET } from "../config/sceneConfig";

export interface StudioCapabilityReport {
  webglSupported: boolean;
  webgl2Supported: boolean;
  isSoftwareRenderer: boolean;
  rendererName: string | null;
  prefersReducedMotion: boolean;
  isMobileViewport: boolean;
  recommendedDpr: number;
  shouldPreferFallback: boolean;
  fallbackReason: string | null;
}

/**
 * Probes WebGL support, reduced motion preference, and viewport class safely in the browser.
 * Disposes temporary test canvas cleanly so zero GPU handles leak before user opt-in.
 */
export function detectStudioCapability(): StudioCapabilityReport {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {
      webglSupported: false,
      webgl2Supported: false,
      isSoftwareRenderer: false,
      rendererName: null,
      prefersReducedMotion: false,
      isMobileViewport: false,
      recommendedDpr: 1,
      shouldPreferFallback: true,
      fallbackReason: "Server environment",
    };
  }

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isMobileViewport = window.innerWidth < 1024;
  const deviceDpr = window.devicePixelRatio || 1;
  const dprCap = isMobileViewport
    ? STUDIO_PERFORMANCE_BUDGET.mobileDprCap
    : STUDIO_PERFORMANCE_BUDGET.desktopDprCap;
  const recommendedDpr = Math.min(deviceDpr, dprCap);

  let webglSupported = false;
  let webgl2Supported = false;
  let isSoftwareRenderer = false;
  let rendererName: string | null = null;

  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false });
    const gl =
      gl2 ||
      (canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (gl) {
      webglSupported = true;
      webgl2Supported = Boolean(gl2);
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      if (dbg) {
        const raw = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
        rendererName = typeof raw === "string" ? raw : null;
        if (rendererName && /swiftshader|llvmpipe|software adapter|microsoft basic render/i.test(rendererName)) {
          isSoftwareRenderer = true;
        }
      }
      const loseExt = gl.getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
  } catch {
    webglSupported = false;
  }

  if (!webglSupported) {
    return {
      webglSupported: false,
      webgl2Supported: false,
      isSoftwareRenderer: false,
      rendererName: null,
      prefersReducedMotion,
      isMobileViewport,
      recommendedDpr: 1,
      shouldPreferFallback: true,
      fallbackReason: "WebGL is unavailable on this browser or device.",
    };
  }

  const hardwareCores =
    typeof navigator !== "undefined" && typeof navigator.hardwareConcurrency === "number"
      ? navigator.hardwareConcurrency
      : 4;

  const lowConcurrencyMobile = isMobileViewport && hardwareCores <= 2;

  return {
    webglSupported,
    webgl2Supported,
    isSoftwareRenderer,
    rendererName,
    prefersReducedMotion,
    isMobileViewport,
    recommendedDpr,
    shouldPreferFallback: prefersReducedMotion || lowConcurrencyMobile,
    fallbackReason: prefersReducedMotion
      ? "Reduced-motion preference detected; static architectural viewpoints are recommended."
      : lowConcurrencyMobile
        ? "Constrained device processor count detected; photographic tour ensures faster response."
        : null,
  };
}
