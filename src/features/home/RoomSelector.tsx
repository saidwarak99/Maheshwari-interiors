"use client";

import { useCallback, useRef, type KeyboardEvent } from "react";
import { cn } from "@lib/cn";
import { getNextTabIndex, type ResolvedExplorerRoom } from "./roomSelection";

export interface RoomSelectorProps {
  rooms: ResolvedExplorerRoom[];
  activeSlug: string;
  onSelect: (slug: string) => void;
  onPrefetchRoom?: (slug: string) => void;
  isReducedMotion: boolean;
}

/**
 * Accessible architectural room typology tablist.
 * Renders as a compact horizontal touch index on mobile/tablet and a
 * numbered vertical editorial index on desktop (>= 1024px).
 */
export function RoomSelector({
  rooms,
  activeSlug,
  onSelect,
  onPrefetchRoom,
  isReducedMotion,
}: RoomSelectorProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabSelect = useCallback(
    (index: number, slug: string, shouldScrollChip: boolean) => {
      onSelect(slug);
      if (shouldScrollChip) {
        tabRefs.current[index]?.scrollIntoView({
          block: "nearest",
          inline: "center",
          behavior: isReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [isReducedMotion, onSelect]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
      const nextIndex = getNextTabIndex(currentIndex, rooms.length, event.key);
      if (nextIndex === null) return;

      event.preventDefault();
      const targetRoom = rooms[nextIndex];
      if (!targetRoom) return;

      tabRefs.current[nextIndex]?.focus();
      handleTabSelect(nextIndex, targetRoom.slug, true);
    },
    [handleTabSelect, rooms]
  );

  return (
    <div
      role="tablist"
      aria-label="Architectural room categories"
      className="miw-no-scrollbar -mx-[var(--gutter-x)] flex items-stretch gap-2 overflow-x-auto border-y border-[#CFC8BC] px-[var(--gutter-x)] py-3 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-y-0 lg:border-t lg:px-0 lg:py-0"
    >
      {rooms.map((room, index) => {
        const isSelected = room.slug === activeSlug;
        return (
          <button
            key={room.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            id={`room-tab-${room.slug}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="room-explorer-panel"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => handleTabSelect(index, room.slug, window.innerWidth < 1024)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPointerDown={() => onPrefetchRoom?.(room.slug)}
            onMouseEnter={() => onPrefetchRoom?.(room.slug)}
            onFocus={() => onPrefetchRoom?.(room.slug)}
            className={cn(
              "group flex min-h-[44px] shrink-0 items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-colors duration-200 lg:w-full lg:border-0 lg:border-b lg:border-[#CFC8BC] lg:px-0 lg:py-5",
              isSelected
                ? "border-[#151513] bg-[#151513] text-[#F5F3EE] lg:bg-transparent lg:text-[#151513]"
                : "border-[#CFC8BC] bg-transparent text-[#57554E] hover:border-[#35332F] hover:text-[#151513]"
            )}
          >
            <span className="flex items-baseline gap-2.5 lg:gap-5">
              <span
                className={cn(
                  "font-sans text-[11px] font-medium tracking-[0.16em] tabular-nums transition-colors",
                  isSelected
                    ? "text-[#DDD8CF] lg:text-[#151513]"
                    : "text-[#57554E] group-hover:text-[#151513]"
                )}
              >
                {room.displayNumber}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap font-serif text-lg leading-tight transition-colors lg:whitespace-normal lg:text-[clamp(1.4rem,1.9vw,1.85rem)]",
                  isSelected
                    ? "text-[#F5F3EE] lg:italic lg:text-[#151513]"
                    : "text-[#35332F] group-hover:text-[#151513]"
                )}
              >
                {room.name}
              </span>
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "hidden text-sm transition-all duration-200 lg:inline-block",
                isSelected
                  ? "translate-x-0 text-[#151513] opacity-100"
                  : "-translate-x-1.5 text-[#57554E] opacity-0 group-hover:translate-x-0 group-hover:opacity-75"
              )}
            >
              &rarr;
            </span>
          </button>
        );
      })}
    </div>
  );
}
