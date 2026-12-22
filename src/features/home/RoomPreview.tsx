"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@features/motion/gsapSetup";
import { MOTION_EASING } from "@features/motion/tokens";
import type { ResolvedExplorerRoom } from "./roomSelection";

export interface RoomPreviewProps {
  room: ResolvedExplorerRoom;
  ctaLabel: string;
  isReducedMotion: boolean;
}

/**
 * Right-column architectural room showcase panel paired with an accessible tablist.
 * Executes a deterministic rectangular mask + subtle scale reveal on selection changes
 * while keeping the frame stable (zero layout shifts) and safely handling rapid clicks.
 */
export function RoomPreview({ room, ctaLabel, isReducedMotion }: RoomPreviewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const maskWrapRef = useRef<HTMLDivElement>(null);
  const incomingImgRef = useRef<HTMLImageElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);

  const lastRoomRef = useRef<ResolvedExplorerRoom>(room);
  const [outgoingRoom, setOutgoingRoom] = useState<ResolvedExplorerRoom | null>(null);
  const hasInteractedRef = useRef(false);

  // Track previous room cleanly so the outgoing frame stays visible beneath the reveal curtain
  useEffect(() => {
    if (lastRoomRef.current.slug !== room.slug) {
      hasInteractedRef.current = true;
      setOutgoingRoom(lastRoomRef.current);
      lastRoomRef.current = room;
    }
  }, [room]);

  useGSAP(
    () => {
      if (!hasInteractedRef.current) return;

      ensureGsapRegistered();
      const maskEl = maskWrapRef.current;
      const imgEl = incomingImgRef.current;
      const copyEl = copyWrapRef.current;

      if (isReducedMotion) {
        if (maskEl) gsap.set(maskEl, { clearProps: "clipPath,opacity" });
        if (imgEl) gsap.set(imgEl, { clearProps: "transform" });
        if (copyEl) gsap.set(copyEl.children, { clearProps: "transform,opacity" });
        setOutgoingRoom(null);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setOutgoingRoom(null);
        },
      });

      if (maskEl) {
        tl.fromTo(
          maskEl,
          { clipPath: "inset(0% 0% 0% 100%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.65,
            ease: MOTION_EASING.architecturalInOut,
            clearProps: "clipPath",
          },
          0
        );
      }

      if (imgEl) {
        tl.fromTo(
          imgEl,
          { scale: 1.035 },
          {
            scale: 1,
            duration: 0.72,
            ease: MOTION_EASING.gentleOut,
            clearProps: "transform",
          },
          0
        );
      }

      if (copyEl) {
        tl.fromTo(
          Array.from(copyEl.children),
          { y: 12, opacity: 0.12 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.05,
            ease: MOTION_EASING.editorialOut,
            clearProps: "transform,opacity",
          },
          0.08
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: panelRef, dependencies: [room.slug, isReducedMotion] }
  );

  return (
    <div
      ref={panelRef}
      id="room-explorer-panel"
      role="tabpanel"
      aria-labelledby={`room-tab-${room.slug}`}
      className="space-y-6"
    >
      {/* Stable-Ratio Rectangular Architectural Frame */}
      <figure className="space-y-3">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#CFC8BC] bg-[#DDD8CF] lg:aspect-[16/11]">
          {/* Underlying Outgoing Room Frame (prevents blank flash during rapid selection) */}
          {outgoingRoom ? (
            <div aria-hidden="true" className="absolute inset-0 z-0">
              <picture className="block h-full w-full">
                {outgoingRoom.asset.mobileSrc ? (
                  <source
                    media="(max-width: 1023px)"
                    srcSet={outgoingRoom.asset.mobileSrc}
                  />
                ) : null}
                <img
                  src={outgoingRoom.asset.src}
                  alt=""
                  width={outgoingRoom.asset.width}
                  height={outgoingRoom.asset.height}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: outgoingRoom.asset.desktopFocalPoint }}
                />
              </picture>
            </div>
          ) : null}

          {/* Active Incoming Room Frame */}
          <div
            key={room.slug}
            ref={maskWrapRef}
            data-room-mask="true"
            className="relative z-10 h-full w-full overflow-hidden"
          >
            <picture className="block h-full w-full">
              {room.asset.mobileSrc ? (
                <source media="(max-width: 1023px)" srcSet={room.asset.mobileSrc} />
              ) : null}
              <img
                ref={incomingImgRef}
                src={room.asset.src}
                alt={room.asset.alt}
                width={room.asset.width}
                height={room.asset.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover will-change-transform"
                style={{ objectPosition: room.asset.desktopFocalPoint }}
              />
            </picture>
          </div>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57554E]">
          <span className="font-medium uppercase tracking-[0.14em] tabular-nums">
            {room.displayNumber} &middot; {room.name}
          </span>
          <span>{room.disclosure}</span>
        </figcaption>
      </figure>

      {/* Editorial Copy & Catalogue Link */}
      <div
        key={`copy-${room.slug}`}
        ref={copyWrapRef}
        className="space-y-4 border-t border-[#CFC8BC] pt-5"
      >
        <h3 className="font-serif text-[clamp(1.65rem,2.4vw,2.35rem)] font-normal leading-tight text-[#151513]">
          {room.headline}
        </h3>
        <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F] md:text-base">
          {room.description}
        </p>
        <div className="pt-1">
          <Link
            href={room.catalogueHref}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#151513] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151513] transition-colors hover:bg-[#151513] hover:text-[#F5F3EE]"
          >
            {ctaLabel} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
