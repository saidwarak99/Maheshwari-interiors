/**
 * Pure deterministic calculations for Chapter 03 — The Gallery navigation,
 * progress indicator synchronization, and responsive target offsets.
 */

export function clampStudyIndex(index: number, totalStudies: number): number {
  if (totalStudies <= 0) return 0;
  return Math.max(0, Math.min(totalStudies - 1, Math.trunc(index)));
}

export function computeGalleryProgress(offset: number, maxOffset: number): number {
  if (maxOffset <= 0 || !Number.isFinite(offset) || !Number.isFinite(maxOffset)) {
    return 0;
  }
  return Math.max(0, Math.min(1, offset / maxOffset));
}

export function buildUniformStudyStops(totalStudies: number): number[] {
  if (totalStudies <= 1) return [0];
  return Array.from({ length: totalStudies }, (_, index) => index / (totalStudies - 1));
}

/**
 * Determines which study index [0..totalStudies-1] is currently dominant for a
 * normalized gallery progress in [0, 1], switching at the midpoint between adjacent stops.
 */
export function computeActiveStudyIndex(
  progress: number,
  totalStudies: number,
  stops?: number[]
): number {
  if (totalStudies <= 1) return 0;
  const clampedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const normalizedStops =
    stops && stops.length === totalStudies ? stops : buildUniformStudyStops(totalStudies);

  let activeIndex = 0;
  for (let i = 1; i < totalStudies; i++) {
    const prevStop = normalizedStops[i - 1] ?? 0;
    const currentStop = normalizedStops[i] ?? 1;
    const midpoint = (prevStop + currentStop) * 0.5;
    if (clampedProgress >= midpoint) {
      activeIndex = i;
    }
  }
  return activeIndex;
}

/**
 * Computes each card's normalized [0, 1] stop along a horizontal exhibition track
 * from measured card offsets relative to card 0 and max horizontal travel.
 */
export function computeStudyStopsFromOffsets(
  cardRelativeOffsets: number[],
  maxTravel: number
): number[] {
  if (cardRelativeOffsets.length <= 1 || maxTravel <= 0) {
    return cardRelativeOffsets.map((_, idx) => (idx === 0 ? 0 : 1));
  }

  return cardRelativeOffsets.map((offset, idx) => {
    if (idx === 0) return 0;
    if (idx === cardRelativeOffsets.length - 1) return 1;
    return computeGalleryProgress(offset, maxTravel);
  });
}

export function computePinnedScrollTargetY(
  scrollTriggerStart: number,
  scrollTriggerEnd: number,
  studyStop: number
): number {
  const span = Math.max(0, scrollTriggerEnd - scrollTriggerStart);
  const clampedStop = Math.max(0, Math.min(1, studyStop));
  return Math.round(scrollTriggerStart + clampedStop * span);
}
