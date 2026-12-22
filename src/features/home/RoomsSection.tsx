"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomsChapterContent } from "@content/types";
import { useMotionContext } from "@features/motion";
import { RoomPreview } from "./RoomPreview";
import { RoomSelector } from "./RoomSelector";
import {
  getAdjacentRoomSlugs,
  resolveSelectedRoomSlug,
  type ResolvedExplorerRoom,
} from "./roomSelection";

export interface RoomsSectionProps {
  content: RoomsChapterContent;
  rooms: ResolvedExplorerRoom[];
}

/**
 * Chapter 04 — The Rooms ("Find your kind of space.").
 * Calm interactive showroom pairing an asymmetric numbered category selector
 * with a stable architectural showcase panel.
 */
export function RoomsSection({ content, rooms }: RoomsSectionProps) {
  const { isReducedMotion } = useMotionContext();
  const [selectedSlug, setSelectedSlug] = useState<string>(() =>
    resolveSelectedRoomSlug(rooms, content.defaultRoomSlug, content.defaultRoomSlug)
  );
  const preloadedUrlsRef = useRef<Set<string>>(new Set());

  const prefetchRoomAsset = useCallback(
    (slug: string) => {
      if (typeof window === "undefined") return;
      const room = rooms.find((item) => item.slug === slug);
      if (!room) return;
      const src = window.innerWidth < 1024 && room.asset.mobileSrc ? room.asset.mobileSrc : room.asset.src;
      if (preloadedUrlsRef.current.has(src)) return;
      preloadedUrlsRef.current.add(src);
      const img = new window.Image();
      img.src = src;
    },
    [rooms]
  );

  const handleSelect = useCallback(
    (slug: string) => {
      const resolved = resolveSelectedRoomSlug(rooms, slug, content.defaultRoomSlug);
      setSelectedSlug(resolved);
    },
    [content.defaultRoomSlug, rooms]
  );

  // Selectively warm only adjacent room assets after user changes selection
  const [hasUserSelected, setHasUserSelected] = useState(false);
  const onSelectRoom = useCallback(
    (slug: string) => {
      setHasUserSelected(true);
      handleSelect(slug);
    },
    [handleSelect]
  );

  useEffect(() => {
    if (!hasUserSelected) return;
    for (const adjSlug of getAdjacentRoomSlugs(rooms, selectedSlug)) {
      prefetchRoomAsset(adjSlug);
    }
  }, [hasUserSelected, prefetchRoomAsset, rooms, selectedSlug]);

  const activeRoom =
    rooms.find((room) => room.slug === selectedSlug) ?? rooms[0];

  if (!activeRoom) {
    return null;
  }

  return (
    <section
      id="rooms"
      data-chapter="rooms"
      data-surface="ivory"
      aria-labelledby="rooms-heading"
      className="w-full border-t border-[#CFC8BC] bg-[#F5F3EE] py-16 text-[#151513] md:py-24 lg:py-28"
    >
      <div className="miw-container space-y-10 lg:space-y-14">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#CFC8BC] pt-4">
          <p className="miw-eyebrow text-[#57554E]">{content.chapterLabel}</p>
          <span className="text-xs tracking-[0.1em] text-[#57554E]">
            {content.secondaryLabel}
          </span>
        </div>

        {/* Asymmetric Editorial Introduction */}
        <div className="miw-grid items-end gap-y-5">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2
              id="rooms-heading"
              className="font-serif text-[clamp(2.4rem,5.2vw,5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#151513]"
            >
              <span className="block">{content.headingLine1}</span>
              <span className="block italic text-[#35332F] lg:pl-16 xl:pl-24">
                {content.headingLine2}
              </span>
            </h2>
          </div>

          <div className="col-span-4 space-y-2.5 md:col-span-7 lg:col-span-4 lg:col-start-9">
            <p className="miw-measure text-[15px] leading-[1.7] text-[#35332F] md:text-base">
              {content.supportingCopy}
            </p>
            <p className="text-xs text-[#57554E]">{content.disclosure}</p>
          </div>
        </div>

        {/* Asymmetric Two-Column Interactive Room Explorer */}
        <div className="miw-grid items-start gap-y-8 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <RoomSelector
              rooms={rooms}
              activeSlug={activeRoom.slug}
              onSelect={onSelectRoom}
              onPrefetchRoom={prefetchRoomAsset}
              isReducedMotion={isReducedMotion}
            />
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:pl-6">
            <RoomPreview
              room={activeRoom}
              ctaLabel={content.ctaLabel}
              isReducedMotion={isReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
