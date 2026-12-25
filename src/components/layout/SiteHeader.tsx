"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavigationConfig } from "@content/types";
import { BrandMark } from "@components/brand/BrandMark";
import { useMotionContext } from "@features/motion";
import { cn } from "@lib/cn";

type HeaderSurface = "ink" | "ivory" | "charcoal" | "mineral";
type HeaderMode =
  | "transparent-opening"
  | "hero-scrimmed"
  | "solid-ivory"
  | "solid-charcoal"
  | "solid-mineral"
  | "solid-ink";

export interface SiteHeaderProps {
  navigation: NavigationConfig;
}

export function SiteHeader({ navigation }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeSurface, setHomeSurface] = useState<HeaderSurface>("ink");
  const [headerMode, setHeaderMode] = useState<HeaderMode>("transparent-opening");
  const { setScrollLocked } = useMotionContext();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const activeSurface: HeaderSurface = isHome ? homeSurface : "ivory";
  const resolvedMode: HeaderMode = isHome ? headerMode : "solid-ivory";
  const isDarkSurface = activeSurface === "ink" || activeSurface === "charcoal";

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      setMenuOpen(false);
      setScrollLocked(false, "site-header-drawer");
      if (restoreFocus) {
        requestAnimationFrame(() => {
          toggleButtonRef.current?.focus();
        });
      }
    },
    [setScrollLocked]
  );

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      const next = !prev;
      setScrollLocked(next, "site-header-drawer");
      return next;
    });
  }, [setScrollLocked]);

  // Close mobile drawer cleanly on route change (e.g., browser Back/Forward)
  useEffect(() => {
    setScrollLocked(false, "site-header-drawer");
    const rafId = requestAnimationFrame(() => {
      setMenuOpen(false);
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname, setScrollLocked]);

  // Track surface transitions: Ink Entrance -> early Ivory veil -> Philosophy Ivory -> Charcoal Gallery -> Ivory Rooms
  useEffect(() => {
    if (!isHome) {
      return;
    }

    const updateSurface = () => {
      const headerSwitchY = window.innerWidth >= 1024 ? 80 : 64;
      const footerEl = document.getElementById("site-footer");
      const yourSpaceEl = document.getElementById("your-space");
      const studioEl = document.getElementById("studio");
      const detailsEl = document.getElementById("details");
      const atelierEl = document.getElementById("atelier");
      const roomsEl = document.getElementById("rooms");
      const galleryEl = document.getElementById("gallery");
      const philosophyEl = document.getElementById("philosophy");

      const applyState = (surface: HeaderSurface, mode: HeaderMode) => {
        setHomeSurface((prev) => (prev === surface ? prev : surface));
        setHeaderMode((prev) => (prev === mode ? prev : mode));
      };

      if (footerEl && footerEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("ink", "solid-ink");
        return;
      }

      if (yourSpaceEl && yourSpaceEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("ink", "solid-ink");
        return;
      }

      if (studioEl && studioEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("charcoal", "solid-charcoal");
        return;
      }

      if (detailsEl && detailsEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("ivory", "solid-ivory");
        return;
      }

      if (atelierEl && atelierEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("mineral", "solid-mineral");
        return;
      }

      if (roomsEl && roomsEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("ivory", "solid-ivory");
        return;
      }

      if (galleryEl && galleryEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("charcoal", "solid-charcoal");
        return;
      }

      if (philosophyEl && philosophyEl.getBoundingClientRect().top <= headerSwitchY) {
        applyState("ivory", "solid-ivory");
        return;
      }

      // Hero zone: transparent only at initial opening; deep protective scrim once scrolled
      applyState("ink", window.scrollY > 24 ? "hero-scrimmed" : "transparent-opening");
    };

    const rafId = requestAnimationFrame(updateSurface);
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("resize", updateSurface, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("resize", updateSurface);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    firstMenuLinkRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        data-surface={activeSurface}
        data-header-mode={resolvedMode}
        className={cn(
          "top-0 z-40 transition-colors duration-200",
          isHome ? "fixed left-0 right-0" : "sticky",
          resolvedMode === "transparent-opening"
            ? "border-b border-white/10 bg-transparent"
            : resolvedMode === "hero-scrimmed"
              ? "border-b border-white/14 bg-gradient-to-b from-[#151513]/92 via-[#151513]/78 to-[#151513]/42"
              : resolvedMode === "solid-ink"
                ? "border-b border-[#F5F3EE]/12 bg-[#151513]"
                : resolvedMode === "solid-charcoal"
                  ? "border-b border-[#F5F3EE]/16 bg-[#35332F]"
                  : resolvedMode === "solid-mineral"
                    ? "border-b border-[#BEB7A9] bg-[#DDD8CF]"
                    : "border-b border-[var(--surface-border)] bg-[#F5F3EE]"
        )}
      >
        <div className="miw-container flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link
            href="/"
            aria-label="Maheshwari Interiors — Home"
            className="relative inline-flex min-h-[44px] items-center py-1"
          >
            <BrandMark
              variant="horizontal"
              tone="dark"
              priority
              className={cn(
                "max-h-8 w-auto transition-opacity duration-200 lg:max-h-10",
                isDarkSurface ? "opacity-0" : "opacity-100"
              )}
            />
            <BrandMark
              variant="horizontal"
              tone="light"
              priority
              className={cn(
                "pointer-events-none absolute left-0 top-1/2 max-h-8 w-auto -translate-y-1/2 transition-opacity duration-200 lg:max-h-10",
                isDarkSurface ? "opacity-100" : "opacity-0"
              )}
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
            {navigation.primary.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center text-[13px] font-medium tracking-[0.06em] transition-colors after:absolute after:bottom-2.5 after:left-0 after:h-px after:w-full after:origin-left after:transition-transform after:duration-200",
                    isDarkSurface
                      ? active
                        ? "text-[#F5F3EE] after:scale-x-100 after:bg-[#F5F3EE]"
                        : "text-[#F5F3EE]/88 after:scale-x-0 after:bg-[#F5F3EE] hover:text-[#F5F3EE] hover:after:scale-x-100"
                      : active
                        ? "text-[var(--miw-ink)] after:scale-x-100 after:bg-[var(--miw-ink)]"
                        : "text-[var(--surface-fg-muted)] after:scale-x-0 after:bg-[var(--miw-ink)] hover:text-[var(--miw-ink)] hover:after:scale-x-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={navigation.cta.href}
              className={cn(
                "hidden min-h-[44px] items-center border px-5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors sm:inline-flex",
                isDarkSurface
                  ? "border-[#F5F3EE]/70 bg-transparent text-[#F5F3EE] hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513]"
                  : "border-[var(--miw-ink)] bg-transparent text-[var(--miw-ink)] hover:bg-[var(--miw-ink)] hover:text-[var(--miw-ivory)]"
              )}
            >
              {navigation.cta.label}
            </Link>

            <button
              ref={toggleButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={toggleMenu}
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] items-center justify-center border px-3.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors lg:hidden",
                resolvedMode === "solid-ink"
                  ? "border-[#F5F3EE]/40 bg-[#151513] text-[#F5F3EE] hover:border-[#F5F3EE]"
                  : resolvedMode === "solid-charcoal"
                    ? "border-[#F5F3EE]/40 bg-[#35332F] text-[#F5F3EE] hover:border-[#F5F3EE]"
                    : isDarkSurface
                      ? "border-[#F5F3EE]/40 bg-[#151513]/85 text-[#F5F3EE] hover:border-[#F5F3EE]"
                      : "border-[var(--surface-border)] bg-transparent text-[var(--miw-ink)] hover:border-[var(--miw-ink)]"
              )}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="site-navigation-drawer"
          data-surface="ink"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--surface-bg)] text-[var(--surface-fg)]"
        >
          <div className="miw-container flex h-16 items-center justify-between border-b border-[var(--surface-border)] lg:h-20">
            <Link
              href="/"
              onClick={() => closeMenu(false)}
              aria-label="Maheshwari Interiors — Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandMark variant="horizontal" tone="light" className="max-h-8 w-auto lg:max-h-10" />
            </Link>
            <button
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--surface-border)] px-4 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)]"
            >
              Close
            </button>
          </div>

          <nav aria-label="Full navigation" className="miw-container py-10">
            <ul className="space-y-4">
              {navigation.primary.map((item, idx) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.id} className="border-b border-[var(--surface-border)] pb-4">
                    <Link
                      ref={idx === 0 ? firstMenuLinkRef : undefined}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                      className={cn(
                        "flex items-baseline justify-between gap-4 py-1 text-2xl font-serif text-[var(--miw-ivory)]",
                        active ? "italic underline decoration-[#A49B8C] underline-offset-8" : ""
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-sans tracking-[0.16em] text-[var(--miw-taupe)]">
                        {item.number}
                      </span>
                    </Link>
                  </li>
                );
              })}
              {navigation.secondary.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                      className={cn(
                        "inline-flex min-h-[44px] items-center text-sm tracking-[0.06em] hover:text-[var(--miw-ivory)]",
                        active
                          ? "text-[var(--miw-ivory)] underline underline-offset-4"
                          : "text-[var(--miw-mineral)]"
                      )}
                    >
                      <span className="mr-3 text-xs text-[var(--miw-taupe)]">{item.number}</span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Link
                href={navigation.cta.href}
                onClick={() => closeMenu(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--miw-ivory)] bg-[var(--miw-ivory)] px-6 py-3 text-sm font-medium text-[var(--miw-ink)]"
              >
                {navigation.cta.label}
              </Link>
            </div>
          </nav>

          <div className="miw-container border-t border-[var(--surface-border)] py-6 text-xs text-[var(--miw-taupe)]">
            Maheshwari Interiors · Hyderabad
          </div>
        </div>
      ) : null}
    </>
  );
}
