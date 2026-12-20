import { directMovieOrigins, type DirectMovie } from '@/data/tv-direct-movies';

type Label = DirectMovie['title'];
type ManagedHeader = Omit<DirectMovie, 'sourceOrigin' | 'year'> & { year: number };

const managedWorkId = /^auto-[a-z0-9][a-z0-9-]{0,114}$/;
const managedPoster = /^\/tv\/posters\/automated\/[a-f0-9]{64}\.webp$/;
const allowedOrigins = new Set(directMovieOrigins);

export function isManagedWorkId(id: string): boolean {
  return managedWorkId.test(id);
}

export function isManagedPoster(poster: string): boolean {
  return managedPoster.test(poster);
}

export function isManagedRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isManagedOrigin(origin: unknown): origin is string {
  return typeof origin === 'string' && allowedOrigins.has(origin);
}

function readLabel(raw: unknown): Label | undefined {
  if (!isManagedRecord(raw) || typeof raw.zh !== 'string' || typeof raw.en !== 'string' ||
      !raw.zh.trim() || !raw.en.trim()) return undefined;
  return { zh: raw.zh, en: raw.en };
}

function readLabels(raw: unknown): Label[] | undefined {
  return Array.isArray(raw) ? raw.flatMap(value => {
    const label = readLabel(value);
    return label ? [label] : [];
  }) : undefined;
}

export function readManagedHeader(raw: Record<string, unknown>, id: string): ManagedHeader | undefined {
  const title = readLabel(raw.title);
  if (raw.id !== id || !title || typeof raw.posterUrl !== 'string' ||
      typeof raw.year !== 'number' || !Number.isSafeInteger(raw.year) || raw.year <= 0) return undefined;
  return {
    id, title, posterUrl: raw.posterUrl, year: raw.year,
    genres: readLabels(raw.genres), tags: readLabels(raw.tags),
  };
}
