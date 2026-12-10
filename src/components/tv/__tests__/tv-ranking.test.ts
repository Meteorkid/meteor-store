import { describe, expect, it } from 'vitest';
import { tvFilms } from '@/data/tv-films';
import { tvRankings } from '@/data/tv-rankings';
import type { TvRankingData, TvRankingExternalItem } from '@/data/tv-rankings';
import { buildTvRanking, TV_RANKING_LIMIT } from '../tv-ranking';

const source = {
  name: { zh: '来源', en: 'Source' },
  url: 'https://example.com',
  updatedAt: '2026-12-05',
  updatedLabel: { zh: '12月5日更新', en: 'Updated 12/5' },
};

const external = (overrides: Partial<TvRankingExternalItem> = {}): TvRankingExternalItem => ({
  id: 'douban-1',
  title: '活死人之夜',
  originalTitle: 'Night of the Living Dead',
  year: 1968,
  poster: 'https://img.example.test/poster.jpg',
  score: 8.8,
  scoreCount: 1200,
  meta: '1968 / 美国 / 恐怖',
  summary: '一部经典。',
  url: 'https://movie.douban.com/subject/1/',
  kind: 'movie',
  ...overrides,
});

function fixture(overrides: Partial<TvRankingData> = {}): TvRankingData {
  return {
    generatedAt: '2026-12-05T12:00:00+08:00',
    sources: { week: source, month: source, classics: source, all: source },
    week: [],
    month: [],
    classics: [],
    all: [],
    ...overrides,
  };
}

describe('buildTvRanking', () => {
  it('uses the Douban weekly order and keeps its scores', () => {
    const data = fixture({
      week: [
        external({ id: 'douban-a', title: '第一部', score: 9.1 }),
        external({ id: 'douban-b', title: '第二部', score: 8.9 }),
      ],
    });
    const ranking = buildTvRanking(data, tvFilms, 'week');

    expect(ranking.map(entry => entry.id)).toEqual(['douban-a', 'douban-b']);
    expect(ranking.map(entry => entry.rank)).toEqual([1, 2]);
    expect(ranking.map(entry => entry.score)).toEqual([9.1, 8.9]);
  });

  it('matches a Douban title to a playable library film by title and year', () => {
    const data = fixture({ week: [external()] });
    const ranking = buildTvRanking(data, tvFilms, 'week');

    expect(ranking[0].film?.id).toBe('night-of-the-living-dead');
    expect(ranking[0].title.zh).toBe('活死人之夜');
  });

  it('marks titles outside the library as display-only entries', () => {
    const data = fixture({ week: [external({ title: '片库没有的电影', originalTitle: 'Not In Library', year: 2026 })] });
    const ranking = buildTvRanking(data, tvFilms, 'week');

    expect(ranking[0].film).toBeNull();
    expect(ranking[0].title.en).toBe('Not In Library');
  });

  it('does not use local watch history to reorder the chart', () => {
    const data = fixture({
      month: [
        external({ id: 'douban-hot', title: '热门新片', year: 2026 }),
        external({ id: 'douban-old', title: '冷门老片', year: 1968 }),
      ],
    });
    const ranking = buildTvRanking(data, tvFilms, 'month');

    expect(ranking.map(entry => entry.id)).toEqual(['douban-hot', 'douban-old']);
  });

  it('returns the 50 curated classics with only library matches playable', () => {
    const ranking = buildTvRanking(tvRankings, tvFilms, 'classics');

    expect(ranking).toHaveLength(50);
    expect(new Set(ranking.map(entry => entry.id)).size).toBe(50);
    expect(ranking[0].id).toBe('douban-1292052');
    expect(ranking.filter(entry => entry.film !== null).map(entry => entry.film?.id)).toEqual([
      'passion-of-joan-of-arc-1928',
      'the-general',
      'metropolis',
      'nosferatu',
      'sunrise-1927',
    ]);
    expect(ranking.every(entry => entry.reason && entry.poster.startsWith('/tv/rankings/'))).toBe(true);
    expect(ranking.every(entry => typeof entry.score === 'number')).toBe(true);
  });

  it('caps the general chart at the ranking limit', () => {
    const data = fixture({
      all: Array.from({ length: TV_RANKING_LIMIT + 4 }, (_, index) => external({ id: `douban-${index}` })),
    });

    expect(buildTvRanking(data, tvFilms, 'all')).toHaveLength(TV_RANKING_LIMIT);
  });
});
