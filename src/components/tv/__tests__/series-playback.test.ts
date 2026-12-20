import { describe, expect, it, vi } from 'vitest';
import type { DirectSeries, DirectSeriesEpisode } from '@/lib/tv-direct-series';
import { episodeCount, episodeReference, fetchDirectPlayback, getEpisodeNumbers, indexWatchedEpisodes, selectedEpisodeNumber } from '../series-playback';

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
    expect(selectedEpisodeNumber(summary, resumeId)).toBe(20);
    expect(selectedEpisodeNumber(summary, seven.id)).toBe(7);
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
    expect(getEpisodeNumbers(summary)).toEqual(numbers);
    expect(getEpisodeNumbers(full)).toEqual(numbers);
    expect(selectedEpisodeNumber(summary)).toBe(4);
    expect(selectedEpisodeNumber(summary, 'another-series-ep-7')).toBeUndefined();
    expect(selectedEpisodeNumber(summary, makeEpisode(8).id)).toBeUndefined();
    expect(episodeReference(summary, 7)).toMatchObject({ id: seven.id, seriesId, episode: '7' });
    expect(episodeReference(summary, 7)).not.toHaveProperty('previewUrl');
  });

  it('requests only the selected episode and preserves the server-provided alternate lines', async () => {
    const controller = new AbortController();
    const episode = { ...twenty, sources: [{ url: twenty.previewUrl + '?backup=1', label: { zh: '备用', en: 'Backup' } }] };
    const request = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ episode }));

    await expect(fetchDirectPlayback(seriesId, 20, controller.signal, request)).resolves.toEqual(episode);
    expect(request).toHaveBeenCalledExactlyOnceWith(`/api/tv/episodes?id=${seriesId}&episode=20`, {
      cache: 'no-store',
      signal: controller.signal,
    });
  });

  it('requests a movie by ID and rejects a reply for the wrong work or episode', async () => {
    const { signal } = new AbortController();
    const request = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ movie: { ...seven, id: 'chosen-film' } }))
      .mockResolvedValueOnce(Response.json({ episode: seven }))
      .mockResolvedValueOnce(Response.json({ error: 'not-found' }, { status: 404 }));

    await expect(fetchDirectPlayback('chosen-film', undefined, signal, request)).resolves.toMatchObject({ id: 'chosen-film' });
    expect(request).toHaveBeenNthCalledWith(1, '/api/tv/episodes?id=chosen-film&movie=1', { cache: 'no-store', signal });
    await expect(fetchDirectPlayback(seriesId, 20, signal, request)).rejects.toThrow('Unexpected playback metadata');
    await expect(fetchDirectPlayback(seriesId, 20, signal, request)).rejects.toThrow('Playback metadata unavailable');
  });
});
