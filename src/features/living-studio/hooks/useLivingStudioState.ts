"use client";

import { useCallback, useEffect, useState } from "react";
import { detectStudioCapability, type StudioCapabilityReport } from "../utils/capability";

export type LivingStudioViewMode = "threshold" | "webgl" | "photographic" | "error";

export function useLivingStudioState() {
  const [mode, setMode] = useState<LivingStudioViewMode>("threshold");
  const [capability, setCapability] = useState<StudioCapabilityReport | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [allowDevInspector, setAllowDevInspector] = useState(false);
  const [isCleanCapture, setIsCleanCapture] = useState(false);

  useEffect(() => {
    const updateCapability = () => {
      setCapability(detectStudioCapability());
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        // Never expose dev-only controls on public production builds
        setAllowDevInspector(process.env.NODE_ENV !== "production");
        setIsCleanCapture(params.get("capture") === "1");
      }
    };

    const raf = requestAnimationFrame(updateCapability);
    window.addEventListener("resize", updateCapability);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateCapability);
    };
  }, []);

  const enterWebglStudio = useCallback(() => {
    const cap = capability ?? detectStudioCapability();
    setCapability(cap);
    if (!cap.webglSupported) {
      setErrorMessage(cap.fallbackReason ?? "WebGL is unavailable on this browser.");
      setMode("error");
      return;
    }
    setErrorMessage(null);
    setMode("webgl");
  }, [capability]);

  const enterPhotographicTour = useCallback(() => {
    setErrorMessage(null);
    setMode("photographic");
  }, []);

  const exitToThreshold = useCallback(() => {
    setMode("threshold");
  }, []);

  const handleFatalStudioError = useCallback((message: string) => {
    setErrorMessage(message);
    setMode("error");
  }, []);

  return {
    mode,
    capability,
    errorMessage,
    allowDevInspector,
    isCleanCapture,
    enterWebglStudio,
    enterPhotographicTour,
    exitToThreshold,
    handleFatalStudioError,
  };
}
