"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useMotionContext } from "@features/motion";
import { stepLightboxIndex, type ResolvedPortfolioMedia } from "./galleryHelpers";

export interface GalleryLightboxModalProps {
  items: ResolvedPortfolioMedia[];
  activeIndex: number | null;
  projectTitle: string;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

/**
 * Accessible fullscreen lightbox viewer for project photographic sequences.
 * Supports keyboard navigation (Escape, ArrowLeft, ArrowRight), Tab focus trapping,
 * focus restoration, body scroll locking via MotionProvider, and instant reduced-motion swaps.
 */
export function GalleryLightboxModal({
  items,
  activeIndex,
  projectTitle,
  onChangeIndex,
  onClose,
}: GalleryLightboxModalProps) {
  const isOpen = activeIndex !== null && items.length > 0 && Boolean(items[activeIndex]);
  const { setScrollLocked, isReducedMotion } = useMotionContext();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const safeIndex =
    activeIndex !== null && items.length > 0
      ? ((activeIndex % items.length) + items.length) % items.length
      : 0;
  const activeItem = isOpen ? items[safeIndex] : null;

  const handleClose = useCallback(() => {
    setScrollLocked(false);
    onClose();
    const opener = triggerElementRef.current;
    triggerElementRef.current = null;
    if (opener) {
      requestAnimationFrame(() => opener.focus());
    }
  }, [onClose, setScrollLocked]);

  useEffect(() => {
    if (!isOpen) return;
    triggerElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setScrollLocked(true);

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onChangeIndex(stepLightboxIndex(safeIndex, 1, items.length));
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onChangeIndex(stepLightboxIndex(safeIndex, -1, items.length));
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      setScrollLocked(false);
    };
  }, [handleClose, isOpen, items.length, onChangeIndex, safeIndex, setScrollLocked]);

  if (!isOpen || !activeItem || !activeItem.media.src) {
    return null;
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} photographic gallery — image ${safeIndex + 1} of ${items.length}`}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#151513] p-4 text-[#F5F3EE] sm:p-6 lg:p-10"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F5F3EE]/16 pb-4">
        <div className="space-y-0.5">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#DDD8CF]">
            {projectTitle}
          </p>
          <p className="font-sans text-xs tracking-[0.12em] text-[#C7C0B3] tabular-nums">
            {String(safeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label="Close gallery lightbox"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F5F3EE]/30 px-4 text-xs uppercase tracking-[0.16em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F3EE]"
        >
          Close &times;
        </button>
      </div>

      {/* Main Centered Photograph */}
      <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
        <div className="relative h-full max-h-[72svh] w-full max-w-5xl">
          <Image
            key={activeItem.media.id}
            src={activeItem.media.src}
            alt={activeItem.media.alt}
            fill
            sizes="(max-width: 767px) 94vw, 80vw"
            style={{ objectPosition: activeItem.media.focalPoint }}
            className={`object-contain ${isReducedMotion ? "" : "transition-opacity duration-200"}`}
            priority
          />
        </div>
      </div>

      {/* Bottom Caption & Controls */}
      <div className="flex flex-col justify-between gap-4 border-t border-[#F5F3EE]/16 pt-4 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-xs leading-relaxed text-[#DDD8CF]">
          {activeItem.caption ?? activeItem.media.alt}
        </p>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(safeIndex, -1, items.length))}
            aria-label="Previous gallery image"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F5F3EE]/30 px-4 text-xs uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F3EE]"
          >
            &larr; Prev
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex(stepLightboxIndex(safeIndex, 1, items.length))}
            aria-label="Next gallery image"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F5F3EE]/30 px-4 text-xs uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#151513] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F3EE]"
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
