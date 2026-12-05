import { describe, expect, it } from 'vitest';
import { tvFilms } from '@/data/tv-films';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';
import { buildTvRanking, TV_RANKING_LIMIT } from '../tv-ranking';

const DAY = 24 * 60 * 60 * 1000;
const now = Date.UTC(2026, 0, 31);

function makeSeries(id: string, episodeCount = 2): DirectSeries {
  const episodes = Array.from({ length: episodeCount }, (_, index) => ({
    id: `${id}-ep-${index + 1}`,
    seriesId: id,
    episode: String(index + 1),
    episodeNumber: index + 1,
    title: { zh: `${id} 第 ${index + 1} 集`, en: `${id} episode ${index + 1}` },
    posterUrl: `/tv/posters/${id}.webp`,
    previewType: 'hls' as const,
    previewUrl: 'https://example.com/episode.m3u8',
    direct: true as const,
  }));
  return {
    id,
    title: { zh: id, en: id },
    posterUrl: `/tv/posters/${id}.webp`,
    year: 2024,
    genres: [{ zh: '剧情', en: 'Drama' }],
    episodes,
  };
}

const directFilm: DirectPlayFilm = {
  id: 'direct-film',
  title: { zh: '直连电影', en: 'Direct Film' },
  posterUrl: '/tv/posters/direct-film.webp',
  year: 2026,
  genres: [{ zh: '剧情', en: 'Drama' }],
  previewType: 'hls',
  previewUrl: 'https://example.com/film.m3u8',
  direct: true,
};

const extraFilms = Array.from({ length: 8 }, (_, index) => ({
  ...directFilm,
  id: `direct-film-${index + 1}`,
  title: { zh: `直连电影 ${index + 1}`, en: `Direct Film ${index + 1}` },
  year: 2026 - index,
}));

const series = makeSeries('series-a', 3);

describe('buildTvRanking', () => {
  it('returns unique ranks and a balanced editorial top 20', () => {
    const ranking = buildTvRanking([...tvFilms, series, directFilm, ...extraFilms], {}, 'all', now);

    expect(ranking).toHaveLength(TV_RANKING_LIMIT);
    expect(new Set(ranking.map(entry => entry.film.id)).size).toBe(TV_RANKING_LIMIT);
    expect(ranking.map(entry => entry.rank)).toEqual(
      Array.from({ length: TV_RANKING_LIMIT }, (_, index) => index + 1),
    );
    expect(ranking.some(entry => entry.film.id === series.id)).toBe(true);
    expect(ranking.some(entry => entry.film.id === directFilm.id)).toBe(true);
    expect(ranking.some(entry => 'collection' in entry.film)).toBe(true);
  });

  it('counts watched series episodes and keeps them above unwatched titles', () => {
    const history = {
      'series-a-ep-1': { lastWatchedAt: now - DAY, finished: false },
      'series-a-ep-2': { lastWatchedAt: now - 2 * DAY, finished: true },
    };
    const ranking = buildTvRanking([series, directFilm, ...tvFilms], history, 'week', now);

    expect(ranking[0].film.id).toBe('series-a');
    expect(ranking[0].watchCount).toBe(2);
  });

  it('only ranks history inside the week or month window', () => {
    const history = {
      'direct-film': { lastWatchedAt: now - 10 * DAY, finished: true },
    };

    const week = buildTvRanking([directFilm, ...tvFilms], history, 'week', now);
    const month = buildTvRanking([directFilm, ...tvFilms], history, 'month', now);

    expect(week[0].film.id).not.toBe('direct-film');
    expect(month[0].film.id).toBe('direct-film');
    expect(month[0].watchCount).toBe(1);
  });

  it('classics only contains public-domain films in editorial order', () => {
    const ranking = buildTvRanking([series, directFilm, ...tvFilms], {}, 'classics', now);

    expect(ranking).toHaveLength(tvFilms.length);
    expect(ranking.every(entry => 'collection' in entry.film)).toBe(true);
    expect(ranking[0].film.id).toBe(tvFilms.find(film => film.featuredOrder === 1)?.id);
  });
});
