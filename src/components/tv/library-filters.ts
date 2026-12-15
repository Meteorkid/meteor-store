import type { TvFilm } from '@/data/tv-films';
import type { OfficialTitle } from '@/data/tv-official-titles';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';
import { normalizeTvQuery } from './film-search';

type LibraryItem = TvFilm | DirectPlayFilm | DirectSeries | OfficialTitle;
type Label = TvFilm['genres'][number];

export const tvLibraryKinds = ['movie', 'series', 'silent'] as const;
export type TvLibraryKind = (typeof tvLibraryKinds)[number];

function isSilentLabel(label: Label) {
  const english = normalizeTvQuery(label.en);
  return normalizeTvQuery(label.zh) === '默片' || english === 'silent' || english === 'silent film';
}

export function getTvLibraryKind(item: LibraryItem): TvLibraryKind {
  if ('episodes' in item || ('kind' in item && item.kind === 'episode')) return 'series';
  if (('collection' in item && item.collection === 'silent') ||
      item.genres?.some(isSilentLabel) ||
      ('tags' in item && item.tags?.some(isSilentLabel))) return 'silent';
  return 'movie';
}

export function getTvLibraryTags(item: LibraryItem) {
  const labels = [...(item.genres ?? []), ...('tags' in item ? item.tags ?? [] : [])];
  return labels.filter(label => !isSilentLabel(label));
}

export function tvLibraryTagKey(label: Label) {
  return normalizeTvQuery(label.zh || label.en);
}

export function matchesTvLibraryFilters(item: LibraryItem, filters: {
  kind: TvLibraryKind | 'all';
  decade: number | null;
  releaseYear: string | null;
  tags: readonly string[];
}) {
  const { kind, decade, releaseYear, tags } = filters;
  if (kind !== 'all' && getTvLibraryKind(item) !== kind) return false;
  if (decade !== null && (typeof item.year !== 'number' || Math.floor(item.year / 10) * 10 !== decade)) return false;
  if (releaseYear !== null && String(item.year) !== releaseYear) return false;
  if (tags.length === 0) return true;
  const itemTags = new Set(getTvLibraryTags(item).map(tvLibraryTagKey));
  return tags.every(tag => itemTags.has(tag));
}
