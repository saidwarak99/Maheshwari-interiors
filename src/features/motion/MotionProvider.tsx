"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "./gsapSetup";
import { MOTION_MEDIA_QUERIES } from "./tokens";
import { useReducedMotion } from "./useReducedMotion";

export interface MotionContextValue {
  isReducedMotion: boolean;
  isSmoothScrollActive: boolean;
  setScrollLocked: (locked: boolean) => void;
}

const MotionContext = createContext<MotionContextValue>({
  isReducedMotion: false,
  isSmoothScrollActive: false,
  setScrollLocked: () => {},
});

export function useMotionContext(): MotionContextValue {
  return useContext(MotionContext);
}

/**
 * Provides synchronized GSAP ScrollTrigger lifecycle and optional desktop
 * fine-pointer Lenis smooth scrolling while preserving native mobile scrolling,
 * reduced-motion accessibility, keyboard scrolling, and anchor links.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isReducedMotion = useReducedMotion();
  const [isSmoothScrollActive, setIsSmoothScrollActive] = useState(false);
  const [scrollLocked, setScrollLockedState] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const setScrollLocked = useCallback((locked: boolean) => {
    setScrollLockedState(locked);
  }, []);

  // Sync native DOM + Lenis scroll lock when dialogs/drawers/lightboxes open
  useEffect(() => {
    if (typeof document !== "undefined") {
      const htmlEl = document.documentElement;
      const bodyEl = document.body;
      const prevHtmlOverflow = htmlEl.style.overflow;
      const prevBodyOverflow = bodyEl.style.overflow;

      if (scrollLocked) {
        htmlEl.style.overflow = "hidden";
        bodyEl.style.overflow = "hidden";
      }

      const lenis = lenisRef.current;
      if (lenis) {
        if (scrollLocked) lenis.stop();
        else lenis.start();
      }

      return () => {
        if (scrollLocked) {
          htmlEl.style.overflow = prevHtmlOverflow;
          bodyEl.style.overflow = prevBodyOverflow;
          lenisRef.current?.start();
        }
      };
    }
    return undefined;
  }, [scrollLocked]);

  // Initialize Lenis strictly on desktop fine-pointer devices when reduced motion is off
  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    if (isReducedMotion || typeof window.matchMedia !== "function") {
      return;
    }

    const desktopFineQuery = window.matchMedia(MOTION_MEDIA_QUERIES.desktopFinePointer);
    let tickerCallback: ((time: number) => void) | null = null;

    const teardown = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      setIsSmoothScrollActive(false);
    };

    const setup = () => {
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (!desktopFineQuery.matches) {
        setIsSmoothScrollActive(false);
        return;
      }

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        anchors: true,
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent], [role='dialog']")),
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
      setIsSmoothScrollActive(true);
    };

    const rafId = requestAnimationFrame(setup);
    desktopFineQuery.addEventListener("change", setup);

    return () => {
      cancelAnimationFrame(rafId);
      desktopFineQuery.removeEventListener("change", setup);
      teardown();
    };
  }, [isReducedMotion]);

  // Refresh ScrollTrigger cleanly after fonts settle, orientation changes, and route navigation
  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    const rafId = requestAnimationFrame(refresh);
    void document.fonts?.ready.then(refresh);

    const onOrientationChange = () => {
      setTimeout(refresh, 150);
    };
    window.addEventListener("orientationchange", onOrientationChange);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("orientationchange", onOrientationChange);
    };
  }, [pathname]);

  const value = useMemo<MotionContextValue>(
    () => ({
      isReducedMotion,
      isSmoothScrollActive,
      setScrollLocked,
    }),
    [isReducedMotion, isSmoothScrollActive, setScrollLocked]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
