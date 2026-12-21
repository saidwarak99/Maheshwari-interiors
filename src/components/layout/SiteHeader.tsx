"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavigationConfig } from "@content/types";
import { BrandMark } from "@components/brand/BrandMark";
import { cn } from "@lib/cn";

export interface SiteHeaderProps {
  navigation: NavigationConfig;
}

export function SiteHeader({ navigation }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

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
        data-surface="ivory"
        className="sticky top-0 z-40 border-b border-[var(--surface-border)] bg-[var(--surface-bg)]/95 backdrop-blur-sm"
      >
        <div className="miw-container flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Maheshwari Interior Works — Home"
            className="inline-flex min-h-[44px] items-center py-1"
          >
            <BrandMark
              variant="horizontal"
              tone="dark"
              priority
              className="max-h-9 w-auto sm:max-h-10"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.primary.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-[44px] items-center text-sm font-medium tracking-[0.04em] transition-colors",
                    active
                      ? "text-[var(--miw-ink)] underline underline-offset-8 decoration-1"
                      : "text-[var(--surface-fg-muted)] hover:text-[var(--miw-ink)]"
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
              className="hidden min-h-[44px] items-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-5 py-2.5 text-sm font-medium tracking-[0.02em] text-[var(--miw-ivory)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {navigation.cta.label}
            </Link>

            <button
              ref={toggleButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--surface-border)] px-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] hover:border-[var(--miw-ink)] lg:hidden"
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
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--surface-bg)] text-[var(--surface-fg)]"
        >
          <div className="miw-container flex h-20 items-center justify-between border-b border-[var(--surface-border)]">
            <Link
              href="/"
              onClick={() => closeMenu(false)}
              aria-label="Maheshwari Interior Works — Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandMark variant="horizontal" tone="light" className="max-h-9 w-auto" />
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
              {navigation.primary.map((item, idx) => (
                <li key={item.id} className="border-b border-[var(--surface-border)] pb-4">
                  <Link
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={item.href}
                    onClick={() => closeMenu(false)}
                    className="flex items-baseline justify-between gap-4 py-1 text-2xl font-serif text-[var(--miw-ivory)]"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-sans tracking-[0.16em] text-[var(--miw-taupe)]">
                      {item.number}
                    </span>
                  </Link>
                </li>
              ))}
              {navigation.secondary.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => closeMenu(false)}
                    className="inline-flex min-h-[44px] items-center text-sm tracking-[0.06em] text-[var(--miw-mineral)] hover:text-[var(--miw-ivory)]"
                  >
                    <span className="mr-3 text-xs text-[var(--miw-taupe)]">{item.number}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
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
            Maheshwari Interior Works — Phase 1 Development Shell
          </div>
        </div>
      ) : null}
    </>
  );
}
