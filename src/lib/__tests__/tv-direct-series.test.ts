import { describe, expect, it } from 'vitest';
import type { DirectSeriesDefinition } from '@/data/tv-direct-series';
import { parseDirectSeriesSources } from '../tv-direct-series';

const primary = 'https://media.example.test';
const alternate = 'https://alternate.example.test';
const series: DirectSeriesDefinition = {
  id: 'series-example',
  title: { zh: '片库剧集', en: 'Library series' },
  posterUrl: '/tv/posters/series-example.webp',
  year: 2025,
  genres: [{ zh: '剧情', en: 'Drama' }],
  episodes: [
    { number: 7, sourceOrigin: primary },
    { number: 2, sourceOrigin: primary },
    { number: 3, sourceOrigin: primary },
    { number: 2, sourceOrigin: primary },
    { number: 0, sourceOrigin: primary },
    { number: 4.5, sourceOrigin: primary },
  ],
};

describe('direct series sources', () => {
  it('keeps every valid episode number in a summary, with only the first playable episode expanded', () => {
    const sources = {
      'series-example-ep-2': alternate + '/invalid.m3u8',
      'series-example-ep-3': [
        { label: { zh: '主线', en: 'Main' }, url: primary + '/three.m3u8' },
        { label: { zh: '备用', en: 'Backup' }, url: alternate + '/alt.m3u8' },
      ],
      'series-example-ep-7': primary + '/seven.m3u8',
      'series-example-ep-8': [{ label: { zh: '孤立' }, url: primary + '/eight.m3u8' }],
    };
    const definition = { ...series, episodes: [...series.episodes, { number: 8, sourceOrigin: primary }] };
    const full = parseDirectSeriesSources(sources, [definition], [primary, alternate]);
    const summaries = parseDirectSeriesSources(sources, [definition], [primary, alternate], 'summary');
    expect(summaries[0].episodeNumbers).toEqual([3, 7]);
    expect(summaries[0].episodes).toHaveLength(1);
    expect(summaries[0].episodes[0]).toMatchObject({ episodeNumber: 3, previewUrl: primary + '/three.m3u8' });
    expect(summaries[0].episodes[0].sources).toBeUndefined();
    expect(full[0].episodes[0].sources).toHaveLength(2);
    expect(JSON.stringify(summaries)).not.toContain('/seven.m3u8');
    expect(full[0].episodes.map(episode => episode.episodeNumber)).toEqual([3, 7]);
  });

  it('groups validated episodes by real episode number and keeps their stable playback IDs', () => {
    const series2 = { ...series, id: 'series-independent' };
    const result = parseDirectSeriesSources({
      ['series-example-ep-2']: [
        { label: { zh: '主线路', en: 'Main' }, url: primary + '/two.m3u8' },
        { label: { zh: '备用线路', en: 'Backup' }, url: alternate + '/two.m3u8' },
      ],
      ['series-example-ep-3']: alternate + '/wrong-primary.m3u8',
      ['series-example-ep-7']: primary + '/seven.m3u8',
      ['series-example-ep-0']: primary + '/zero.m3u8',
      ['series-example-ep-4.5']: primary + '/fraction.m3u8',
      ['series-independent-ep-2']: primary + '/separate-series.m3u8',
    }, [series, series2], [primary, alternate]);

    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({ id: series.id, posterUrl: series.posterUrl, year: series.year });
    expect(result[0].episodes.map(episode => [episode.id, episode.episodeNumber, episode.seriesId])).toEqual([
      ['series-example-ep-2', 2, series.id],
      ['series-example-ep-7', 7, series.id],
    ]);
    expect(result[0].episodes[0]).toMatchObject({
      title: { zh: '片库剧集 · 第 2 集', en: 'Library series · Episode 2' },
      genres: series.genres,
      posterUrl: series.posterUrl,
      sources: [{ url: primary + '/two.m3u8' }, { url: alternate + '/two.m3u8' }],
    });
    expect(result[1].episodes.map(episode => episode.id)).toEqual(['series-independent-ep-2']);
  });

  it('does not present a series with no available episodes', () => {
    expect(parseDirectSeriesSources({ 'series-example-ep-2': 'http://media.example.test/not-https' }, [series], [primary]))
      .toEqual([]);
    expect(parseDirectSeriesSources(null, [series], [primary])).toEqual([]);
  });
});
