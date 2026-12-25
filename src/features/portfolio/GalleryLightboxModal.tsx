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
    setScrollLocked(false, "gallery-lightbox");
    onClose();
  }, [onClose, setScrollLocked]);

  const keyStateRef = useRef({ safeIndex, total: items.length, handleClose, onChangeIndex });
  useEffect(() => {
    keyStateRef.current = { safeIndex, total: items.length, handleClose, onChangeIndex };
  }, [safeIndex, items.length, handleClose, onChangeIndex]);

  const wasOpenRef = useRef(false);

  // Capture opener strictly on false->true transition and restore on true->false
  // (React Strict Mode double-effect safe)
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      triggerElementRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      wasOpenRef.current = true;
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const opener = triggerElementRef.current;
      triggerElementRef.current = null;
      if (opener && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    }
  }, [isOpen]);

  // Synchronize background scroll lock while lightbox dialog is open
  useEffect(() => {
    if (!isOpen) return undefined;
    setScrollLocked(true, "gallery-lightbox");
    return () => {
      setScrollLocked(false, "gallery-lightbox");
    };
  }, [isOpen, setScrollLocked]);

  // Bind keyboard controls while open without resetting opener ref on index changes
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      const { safeIndex: currentIdx, total, handleClose: closeFn, onChangeIndex: changeFn } =
        keyStateRef.current;
      if (event.key === "Escape") {
        event.preventDefault();
        closeFn();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        changeFn(stepLightboxIndex(currentIdx, 1, total));
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeFn(stepLightboxIndex(currentIdx, -1, total));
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
    };
  }, [isOpen]);

  if (!isOpen || !activeItem || !activeItem.media.src) {
    return null;
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} photographic gallery — image ${safeIndex + 1} of ${items.length}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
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
