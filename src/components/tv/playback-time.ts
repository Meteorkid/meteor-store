export const SEEK_SECONDS = 15;
export const SEEK_HOLD_DELAY_MS = 400;
export const SEEK_REPEAT_MS = 240;

export function seekStepForHold(elapsedMs: number): number {
  if (elapsedMs >= 2200) return SEEK_SECONDS * 4;
  if (elapsedMs >= 1000) return SEEK_SECONDS * 2;
  return SEEK_SECONDS;
}

export function seekTarget(duration: number, time: number): number | null {
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(time)) return null;
  return Math.max(0, Math.min(duration, time));
}

export function stepVolume(volume: number, direction: 1 | -1): number {
  return Math.max(0, Math.min(100, Math.round(volume * 100) + direction * 5)) / 100;
}
