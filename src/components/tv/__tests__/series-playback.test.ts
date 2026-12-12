import { describe, expect, it } from 'vitest';
import type { DirectSeries, DirectSeriesEpisode } from '@/lib/tv-direct-series';
import { episodeCount, indexWatchedEpisodes, resolveEpisode } from '../series-playback';

const seriesId = 'demo-ep-story';
const title = { zh: '剧目', en: 'Show' };
const makeEpisode = (number: number): DirectSeriesEpisode => ({
  id: `${seriesId}-ep-${number}`,
  title: { zh: `剧目 · 第 ${number} 集`, en: `Show · Episode ${number}` },
  episodeNumber: number,
  episode: String(number),
  seriesId,
  direct: true,
  posterUrl: '/poster.jpg',
  previewType: 'hls',
  previewUrl: `https://media.example.test/${number}.m3u8`,
});

const numbers = [4, 7, 20, 21];
const full: DirectSeries = {
  id: seriesId, title, posterUrl: '/poster.jpg', episodes: numbers.map(makeEpisode),
};
const summary: DirectSeries = { ...full, episodes: [full.episodes[0]], episodeNumbers: numbers };
const catalog = new Map([[seriesId, summary]]);
const [, seven, twenty, last] = full.episodes;

describe('TV series summary playback', () => {
  it('counts all available episodes and indexes only history and progress hits', () => {
    expect(episodeCount(summary)).toBe(4);
    expect(episodeCount(full)).toBe(4);
    const { byEpisode, bySeries } = indexWatchedEpisodes(catalog, {
      [seven.id]: { lastWatchedAt: 9, finished: false },
      [makeEpisode(8).id]: { lastWatchedAt: 55, finished: true },
      'removed-ep-7': { lastWatchedAt: 60, finished: true },
    }, { [twenty.id]: { current: 35, duration: 120, updatedAt: 41 } });
    expect([...byEpisode.keys()]).toEqual([seven.id, twenty.id]);
    expect(byEpisode.get(twenty.id)?.title).toEqual(twenty.title);
    expect(byEpisode.get(twenty.id)).not.toHaveProperty('previewUrl');
    expect(bySeries.get(seriesId)).toMatchObject({ lastId: twenty.id, resumeId: twenty.id });
  });

  it('ignores an accidental short start for series resume but keeps its history card', () => {
    const { byEpisode, bySeries } = indexWatchedEpisodes(catalog, {}, {
      [seven.id]: { current: 24, duration: 120, updatedAt: 100 },
      [twenty.id]: { current: 8, duration: 120, updatedAt: 111 },
    });
    expect(byEpisode.has(twenty.id)).toBe(true);
    expect(bySeries.get(seriesId)?.resumeId).toBe(seven.id);
  });

  it('advances across gaps, but keeps an explicit history selection on that episode', () => {
    const { bySeries } = indexWatchedEpisodes(catalog, { [seven.id]: { lastWatchedAt: 9, finished: true } }, {});
    const resumeId = bySeries.get(seriesId)?.resumeId;
    expect(resumeId).toBe(twenty.id);
    expect(resolveEpisode(full, seriesId, resumeId)).toBe(twenty);
    expect(resolveEpisode(full, seriesId, seven.id)).toBe(seven);
  });

  it('supports older complete catalogs and preserves a newer replay position', () => {
    const byId = new Map([[full.id, full]]);
    const { bySeries } = indexWatchedEpisodes(byId, {
      [seven.id]: { lastWatchedAt: 11, finished: true },
    }, { [seven.id]: { current: 23, duration: 120, updatedAt: 12 } });
    expect(bySeries.get(seriesId)?.resumeId).toBe(seven.id);
    expect(indexWatchedEpisodes(byId, { [last.id]: { lastWatchedAt: 10, finished: true } }, {})
      .bySeries.get(seriesId)?.resumeId).toBe(last.id);
  });

  it('uses the first available episode for a new viewer and rejects mismatched or removed episodes', () => {
    expect(resolveEpisode(full, seriesId)).toBe(full.episodes[0]);
    expect(resolveEpisode(full, 'another-series', seven.id)).toBeUndefined();
    expect(resolveEpisode(undefined, seriesId)).toBeUndefined();
    expect(resolveEpisode({ ...full, episodes: [{ ...seven, previewUrl: '' }] }, seriesId)).toBeUndefined();
    expect(resolveEpisode(full, seriesId, makeEpisode(8).id)).toBeUndefined();
    expect(resolveEpisode({ ...full, episodes: [{ ...seven, seriesId: 'other' }] }, seriesId)).toBeUndefined();
  });
});
