"use client";

import { useCallback, useEffect, useState } from "react";
import {
  SAVED_DESIGNS_STORAGE_KEY,
  parseSavedDesignIds,
  serializeSavedDesignIds,
  toggleSavedDesignId,
} from "./index";

const SHORTLIST_CHANGE_EVENT = "miw:saved-shortlist-changed";

function readShortlistSafe(validIds?: Set<string>): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SAVED_DESIGNS_STORAGE_KEY);
    const parsed = parseSavedDesignIds(raw);
    if (!validIds) return parsed;
    const filtered = parsed.filter((id) => validIds.has(id));
    if (filtered.length !== parsed.length) {
      window.localStorage.setItem(SAVED_DESIGNS_STORAGE_KEY, serializeSavedDesignIds(filtered));
    }
    return filtered;
  } catch {
    return [];
  }
}

function writeShortlistSafe(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SAVED_DESIGNS_STORAGE_KEY, serializeSavedDesignIds(ids));
    window.dispatchEvent(new CustomEvent(SHORTLIST_CHANGE_EVENT));
  } catch {
    // Gracefully ignore when storage is unavailable or restricted
  }
}

/**
 * Synchronized localStorage shortlist hook backed by `miw:saved:v1`.
 * Handles SSR hydration safely without layout shifts, ignores corrupted JSON,
 * and cleanses stale/unpublished design IDs when `validDesignIds` is supplied.
 */
export function useSavedDesigns(validDesignIds?: string[]) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const validKey = validDesignIds ? validDesignIds.join("|") : "";

  const syncFromStorage = useCallback(() => {
    const allowedSet = validDesignIds ? new Set(validDesignIds) : undefined;
    setSavedIds(readShortlistSafe(allowedSet));
    setIsHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [validKey]);

  useEffect(() => {
    const rafId = requestAnimationFrame(syncFromStorage);

    const onCustomSync = () => syncFromStorage();
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === SAVED_DESIGNS_STORAGE_KEY) {
        syncFromStorage();
      }
    };

    window.addEventListener(SHORTLIST_CHANGE_EVENT, onCustomSync);
    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener(SHORTLIST_CHANGE_EVENT, onCustomSync);
      window.removeEventListener("storage", onStorage);
    };
  }, [syncFromStorage]);

  const toggleSaved = useCallback(
    (designId: string) => {
      const current = readShortlistSafe(validDesignIds ? new Set(validDesignIds) : undefined);
      const next = toggleSavedDesignId(current, designId);
      setSavedIds(next);
      writeShortlistSafe(next);
      return next;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [validKey]
  );

  const removeSaved = useCallback((designId: string) => {
    const current = readShortlistSafe();
    const next = current.filter((id) => id !== designId);
    setSavedIds(next);
    writeShortlistSafe(next);
  }, []);

  const clearSaved = useCallback(() => {
    setSavedIds([]);
    writeShortlistSafe([]);
  }, []);

  const restoreSaved = useCallback(
    (ids: string[]) => {
      const allowedSet = validDesignIds ? new Set(validDesignIds) : null;
      const next = allowedSet ? ids.filter((id) => allowedSet.has(id)) : ids;
      setSavedIds(next);
      writeShortlistSafe(next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [validKey]
  );

  const isSaved = useCallback(
    (designId: string) => savedIds.includes(designId),
    [savedIds]
  );

  return {
    savedIds,
    isHydrated,
    isSaved,
    toggleSaved,
    removeSaved,
    clearSaved,
    restoreSaved,
  };
}
