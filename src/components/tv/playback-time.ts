export const SEEK_SECONDS = 15;

export function seekTarget(duration: number, time: number): number | null {
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(time)) return null;
  return Math.max(0, Math.min(duration, time));
}
