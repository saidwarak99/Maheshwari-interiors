"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@lib/cn";
import { useMotionContext } from "./MotionProvider";
import { isDarkOpeningRoute } from "./scrollManager";

const TRANSITION_DURATION_MS = 380;

/**
 * Restrained architectural route transition layer.
 * - Initial SSR loads and direct URLs render instantly with zero veil or flash.
 * - Query parameter changes (e.g. showroom filters) and browser Back/Forward
 *   skip the veil so state updates and scroll restoration feel immediate.
 * - Never changes React `key` on `{children}` so page components and GSAP
 *   ScrollTriggers never remount twice during a transition.
 * - Respects prefers-reduced-motion completely.
 * - Pointer-events are always disabled on the curtain so navigation is never blocked.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isReducedMotion, lastTransitionKind } = useMotionContext();
  const prevPathRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    tone: "ivory" | "ink";
    token: number;
  }>({ active: false, tone: "ivory", token: 0 });

  useLayoutEffect(() => {
    const prevPath = prevPathRef.current;
    prevPathRef.current = pathname;

    if (prevPath === null || prevPath === pathname) {
      return;
    }

    if (
      isReducedMotion ||
      lastTransitionKind === "popstate" ||
      lastTransitionKind === "query-only" ||
      lastTransitionKind === "hash-only"
    ) {
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const tone = isDarkOpeningRoute(pathname) ? "ink" : "ivory";
    const rafId = window.requestAnimationFrame(() => {
      setTransitionState((prev) => ({ active: true, tone, token: prev.token + 1 }));
      timerRef.current = window.setTimeout(() => {
        setTransitionState((prev) => ({ ...prev, active: false }));
        timerRef.current = null;
      }, TRANSITION_DURATION_MS + 60);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion, lastTransitionKind, pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <>
      <div
        data-route-content
        className={cn(
          transitionState.active && !isReducedMotion ? "miw-route-content-enter" : undefined
        )}
      >
        {children}
      </div>

      {transitionState.active && !isReducedMotion ? (
        <div
          key={`miw-curtain-${transitionState.token}`}
          aria-hidden="true"
          data-route-curtain
          data-curtain-tone={transitionState.tone}
          className={cn(
            "miw-route-curtain pointer-events-none fixed inset-0 z-30",
            transitionState.tone === "ink"
              ? "border-b border-[#F5F3EE]/18 bg-[#151513]"
              : "border-b border-[#CFC8BC] bg-[#F5F3EE]"
          )}
        />
      ) : null}
    </>
  );
}
