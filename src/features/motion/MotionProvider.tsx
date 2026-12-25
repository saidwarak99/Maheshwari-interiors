"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "./gsapSetup";
import {
  buildRouteScrollKey,
  classifyRouteTransition,
  HEADER_CLEARANCE_PX,
  resolveTargetScrollY,
  type RouteLocationSnapshot,
  type RouteTransitionKind,
} from "./scrollManager";
import { MOTION_MEDIA_QUERIES } from "./tokens";
import { useReducedMotion } from "./useReducedMotion";

export interface MotionContextValue {
  isReducedMotion: boolean;
  isSmoothScrollActive: boolean;
  lastTransitionKind: RouteTransitionKind;
  setScrollLocked: (locked: boolean, lockKey?: string) => void;
  scrollToTarget: (
    target: number | HTMLElement | string,
    options?: { immediate?: boolean; offset?: number }
  ) => void;
}

const MotionContext = createContext<MotionContextValue>({
  isReducedMotion: false,
  isSmoothScrollActive: false,
  lastTransitionKind: "initial",
  setScrollLocked: () => {},
  scrollToTarget: () => {},
});

export function useMotionContext(): MotionContextValue {
  return useContext(MotionContext);
}

/**
 * Provides synchronized GSAP ScrollTrigger lifecycle, reference-counted scroll
 * locking, centralized Next.js App Router scroll management (forward reset to 0,
 * Back/Forward restoration, query-filter preservation, hash offset), and optional
 * desktop fine-pointer Lenis smooth scrolling.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isReducedMotion = useReducedMotion();
  const [isSmoothScrollActive, setIsSmoothScrollActive] = useState(false);
  const [lockCount, setLockCount] = useState(0);
  const [lastTransitionKind, setLastTransitionKind] = useState<RouteTransitionKind>("initial");

  const lenisRef = useRef<Lenis | null>(null);
  const activeLocksRef = useRef<Set<string>>(new Set());
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const prevLocationRef = useRef<RouteLocationSnapshot | null>(null);
  const activeRouteKeyRef = useRef<string>("");
  const isPopStateRef = useRef<boolean>(false);
  const savedHtmlOverflowRef = useRef<string>("");
  const savedBodyOverflowRef = useRef<string>("");
  const overflowCapturedRef = useRef<boolean>(false);

  const setScrollLocked = useCallback((locked: boolean, lockKey = "default") => {
    const locks = activeLocksRef.current;
    const before = locks.size;
    if (locked) {
      locks.add(lockKey);
    } else {
      locks.delete(lockKey);
    }
    if (locks.size !== before) {
      setLockCount(locks.size);
    }
  }, []);

  const applyInstantScroll = useCallback((targetY: number) => {
    const safeY = Math.max(0, Math.round(targetY));
    const lenis = lenisRef.current;
    if (lenis) {
      const wasStopped = activeLocksRef.current.size > 0;
      lenis.stop();
      lenis.scrollTo(safeY, { immediate: true, force: true });
      lenis.resize();
      if (!wasStopped) {
        lenis.start();
      }
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: safeY, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = safeY;
      document.body.scrollTop = safeY;
    }
  }, []);

  const scrollToElementWithOffset = useCallback(
    (hash: string, immediate: boolean) => {
      if (typeof document === "undefined" || !hash) return false;
      const decodedId = decodeURIComponent(hash.replace(/^#/, ""));
      if (!decodedId) return false;
      const targetEl = document.getElementById(decodedId);
      if (!targetEl) return false;

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(targetEl, {
          offset: -HEADER_CLEARANCE_PX,
          immediate,
          force: immediate,
        });
        return true;
      }

      const top = Math.max(
        0,
        Math.round(targetEl.getBoundingClientRect().top + window.scrollY - HEADER_CLEARANCE_PX)
      );
      window.scrollTo({
        top,
        left: 0,
        behavior: (immediate || isReducedMotion ? "instant" : "smooth") as ScrollBehavior,
      });
      return true;
    },
    [isReducedMotion]
  );

  const scrollToTarget = useCallback(
    (
      target: number | HTMLElement | string,
      options: { immediate?: boolean; offset?: number } = {}
    ) => {
      if (typeof window === "undefined") return;
      const immediate = Boolean(options.immediate || isReducedMotion);
      const offset = options.offset ?? -HEADER_CLEARANCE_PX;
      const lenis = lenisRef.current;

      if (typeof target === "number") {
        const safeY = Math.max(0, Math.round(target));
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(safeY, { immediate, force: immediate });
          return;
        }
        window.scrollTo({
          top: safeY,
          left: 0,
          behavior: (immediate ? "instant" : "smooth") as ScrollBehavior,
        });
        return;
      }

      const el =
        typeof target === "string"
          ? document.getElementById(target.replace(/^#/, ""))
          : target;
      if (!el) return;

      if (lenis) {
        lenis.resize();
        lenis.scrollTo(el, { offset, immediate, force: immediate });
        return;
      }

      const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + offset));
      window.scrollTo({
        top,
        left: 0,
        behavior: (immediate ? "instant" : "smooth") as ScrollBehavior,
      });
    },
    [isReducedMotion]
  );

  // Sync reference-counted native DOM + Lenis scroll lock when dialogs/drawers/lightboxes/3D viewports open
  useEffect(() => {
    if (typeof document === "undefined") return;
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    if (lockCount > 0) {
      if (!overflowCapturedRef.current) {
        savedHtmlOverflowRef.current = htmlEl.style.overflow;
        savedBodyOverflowRef.current = bodyEl.style.overflow;
        overflowCapturedRef.current = true;
      }
      htmlEl.style.overflow = "hidden";
      bodyEl.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else if (overflowCapturedRef.current) {
      htmlEl.style.overflow = savedHtmlOverflowRef.current;
      bodyEl.style.overflow = savedBodyOverflowRef.current;
      overflowCapturedRef.current = false;
      lenisRef.current?.start();
    }
  }, [lockCount]);

  // Track popstate (Back/Forward), internal link clicks, and current route scroll offsets
  useEffect(() => {
    if (typeof window === "undefined") return;

    const recordScroll = () => {
      const key = activeRouteKeyRef.current;
      if (!key) return;
      const y = lenisRef.current ? lenisRef.current.scroll : window.scrollY;
      scrollPositionsRef.current.set(key, Math.max(0, Math.round(y)));
    };

    const onPopState = () => {
      isPopStateRef.current = true;
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target && target.target !== "_self") return;
      if (target.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(target.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      if (url.pathname !== window.location.pathname) {
        // Persist departing route scroll offset before forward navigation begins
        recordScroll();
        isPopStateRef.current = false;
      }
    };

    window.addEventListener("scroll", recordScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onDocumentClick, { capture: true });

    return () => {
      window.removeEventListener("scroll", recordScroll);
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, []);

  // Initialize Lenis strictly on desktop fine-pointer devices when reduced motion is off
  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    if (isReducedMotion || typeof window.matchMedia !== "function") {
      document.documentElement.dataset.miwLenis = "native";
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
      document.documentElement.dataset.miwLenis = "native";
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
        document.documentElement.dataset.miwLenis = "native";
        setIsSmoothScrollActive(false);
        return;
      }

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        anchors: { offset: -HEADER_CLEARANCE_PX },
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent], [role='dialog']")),
      });

      lenisRef.current = lenis;
      if (activeLocksRef.current.size > 0) {
        lenis.stop();
      }
      lenis.on("scroll", ScrollTrigger.update);
      lenis.on("scroll", () => {
        const key = activeRouteKeyRef.current;
        if (key) {
          scrollPositionsRef.current.set(key, Math.max(0, Math.round(lenis.scroll)));
        }
      });

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.dataset.miwLenis = "active";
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

  // Synchronized route scroll management: reset forward navigations before paint,
  // restore Back/Forward positions, preserve query filters, and honor #hash anchors.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    ensureGsapRegistered();

    const search = window.location.search;
    const hash = window.location.hash;
    const nextLocation: RouteLocationSnapshot = { pathname, search, hash };
    const nextKey = buildRouteScrollKey(pathname, search);
    const kind = classifyRouteTransition(prevLocationRef.current, nextLocation, isPopStateRef.current);

    const prevKey = activeRouteKeyRef.current;
    if (prevKey && prevKey !== nextKey && !isPopStateRef.current) {
      const currentY = lenisRef.current ? lenisRef.current.scroll : window.scrollY;
      scrollPositionsRef.current.set(prevKey, Math.max(0, Math.round(currentY)));
    }

    prevLocationRef.current = nextLocation;
    activeRouteKeyRef.current = nextKey;
    isPopStateRef.current = false;

    const rafState = requestAnimationFrame(() => {
      setLastTransitionKind(kind);
    });

    if (kind === "forward-route") {
      // Ensure mobile drawer lock cannot linger across route transitions
      activeLocksRef.current.delete("site-header-drawer");
      if (activeLocksRef.current.size === 0) {
        requestAnimationFrame(() => setLockCount(0));
      }
      applyInstantScroll(0);
    }

    let cancelled = false;
    const rafId1 = requestAnimationFrame(() => {
      if (cancelled) return;

      if (kind === "forward-route") {
        applyInstantScroll(0);
      } else if (kind === "forward-route-with-hash" || (kind === "initial" && hash)) {
        scrollToElementWithOffset(hash, true);
      } else if (kind === "popstate") {
        const restoreY = resolveTargetScrollY(scrollPositionsRef.current, nextKey, window.scrollY);
        applyInstantScroll(restoreY);
      }

      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });

    void document.fonts?.ready.then(() => {
      if (!cancelled) {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      }
    });

    const onOrientationChange = () => {
      window.setTimeout(() => {
        if (!cancelled) {
          lenisRef.current?.resize();
          ScrollTrigger.refresh();
        }
      }, 150);
    };
    window.addEventListener("orientationchange", onOrientationChange);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafState);
      cancelAnimationFrame(rafId1);
      window.removeEventListener("orientationchange", onOrientationChange);
    };
  }, [applyInstantScroll, pathname, scrollToElementWithOffset]);

  const value = useMemo<MotionContextValue>(
    () => ({
      isReducedMotion,
      isSmoothScrollActive,
      lastTransitionKind,
      setScrollLocked,
      scrollToTarget,
    }),
    [isReducedMotion, isSmoothScrollActive, lastTransitionKind, setScrollLocked, scrollToTarget]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
