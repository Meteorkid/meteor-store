import { describe, expect, it } from 'vitest';
import { tvFilms } from '@/data/tv-films';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';
import { getTvLibraryKind, getTvLibraryTags, matchesTvLibraryFilters, tvLibraryTagKey } from '../library-filters';

const metropolis = tvFilms.find(film => film.id === 'metropolis')!;
const horror = tvFilms.find(film => film.id === 'night-of-the-living-dead')!;
const feature: DirectPlayFilm = {
  id: 'feature',
  title: { zh: '测试电影', en: 'Test film' },
  posterUrl: '/tv/film.webp',
  year: 2024,
  genres: [{ zh: '科幻', en: 'Sci-Fi' }],
  tags: [{ zh: '冒险', en: 'Adventure' }],
  previewType: 'hls',
  previewUrl: '/stream.m3u8',
  direct: true,
};
const show: DirectSeries = {
  id: 'show',
  title: { zh: '测试电视剧', en: 'Test series' },
  posterUrl: '/tv/show.webp',
  year: 2024,
  tags: [{ zh: '冒险', en: 'Adventure' }],
  episodes: [],
};
const noFilters = { kind: 'all', decade: null, releaseYear: null, tags: [] } as const;

describe('TV library filters', () => {
  it('groups archive and on-demand movies apart from series and silent films', () => {
    expect([horror, feature, show, metropolis].map(getTvLibraryKind))
      .toEqual(['movie', 'movie', 'series', 'silent']);
    expect(getTvLibraryKind({ ...feature, tags: [{ zh: '默片', en: 'Silent film' }] })).toBe('silent');
  });

  it('combines genres and themes without repeating the silent-film format as a tag', () => {
    expect(getTvLibraryTags(feature).map(tvLibraryTagKey)).toEqual(['科幻', '冒险']);
    expect(getTvLibraryTags(metropolis).map(tvLibraryTagKey)).toEqual(['科幻']);
  });

  it('combines format, years, and all selected tags while supporting tags across formats', () => {
    const filters = { kind: 'movie', decade: 2020, releaseYear: '2024', tags: ['科幻', '冒险'] } as const;
    expect(matchesTvLibraryFilters(feature, filters)).toBe(true);
    expect(matchesTvLibraryFilters(show, filters)).toBe(false);
    expect(matchesTvLibraryFilters(feature, { ...filters, releaseYear: '2023' })).toBe(false);
    expect(matchesTvLibraryFilters(feature, { ...filters, tags: ['科幻', '恐怖'] })).toBe(false);
    expect(matchesTvLibraryFilters(metropolis, { ...noFilters, tags: ['科幻'] })).toBe(true);
    expect(matchesTvLibraryFilters(metropolis, { ...noFilters, kind: 'movie', tags: ['科幻'] })).toBe(false);
  });
});
