import { describe, expect, it } from 'vitest';
import { officialTitles } from '@/data/tv-official-titles';
import { buildTvSearchPhonetics } from '@/lib/tv/search-phonetics';
import { matchesOfficialTitle, normalizeTvQuery } from '../film-search';
import { getTvLibraryKind, matchesTvLibraryFilters } from '../library-filters';

const searchIndex = buildTvSearchPhonetics(officialTitles);
const find = (query: string) => officialTitles
  .filter(item => matchesOfficialTitle(item, normalizeTvQuery(query), searchIndex))
  .map(item => item.code);

describe('TV official pages', () => {
  it('lists the 29 films in release order and distinguishes the film website from viewing platforms', () => {
    const films = officialTitles.filter(item => item.kind !== 'episode');
    expect(films.map(item => item.code)).toEqual(
      Array.from({ length: 29 }, (_, i) => 'M' + String(i + 1).padStart(2, '0')),
    );
    expect(films.map(item => item.year)).toEqual(
      Array.from({ length: 29 }, (_, i) => 1997 + i + Number(i >= 23)),
    );
    expect(films.filter(item => item.kind === 'movie')).toHaveLength(28);
    expect(films.filter(item => item.kind === 'site').map(item => item.code)).toEqual(['M29']);
    expect(films[28].href).toBe('https://www.conan-movie.jp/2026/');
    expect(new Set(officialTitles.map(item => item.id)).size).toBe(officialTitles.length);
    expect(new Set(officialTitles.map(item => item.href)).size).toBe(officialTitles.length);
  });

  it('only links to named HTTPS pages, never to direct streams or previews', () => {
    const policies: Record<string, RegExp> = {
      'www.bilibili.com': /^\/bangumi\/(?:media\/md|play\/(?:ss|ep))\d+\/?$/,
      'www.iqiyi.com': /^\/v_[a-z0-9]+\.html$/,
      'www.myvideo.net.tw': /^\/details\/0\/\d+$/,
      'www.conan-movie.jp': /^\/2026\/$/,
    };
    for (const item of officialTitles) {
      const url = new URL(item.href);
      expect(item.platform.zh).toBeTruthy();
      expect(url.protocol).toBe('https:');
      expect(url.port + url.username + url.password + url.hash).toBe('');
      expect(url.pathname).toMatch(policies[url.hostname]);
      expect(['', '?theme=movie']).toContain(url.search);
      expect(item).not.toHaveProperty('previewUrl');
      expect(item).not.toHaveProperty('sources');
      expect(item).not.toHaveProperty('sourceOrigin');
    }
  });

  it('matches exact film codes, bilingual names, alternate names and pinyin', () => {
    expect(find('柯南剧场版')).toHaveLength(29);
    expect(find('名侦探柯南')).toHaveLength(30);
    expect(find('Conan Movies')).toHaveLength(29);
    expect(find('名侦探柯南电影')).toHaveLength(29);
    expect(find('柯南剧场版 2026')).toEqual(['M29']);
    expect(find('Detective Conan: The Phantom of Baker Street')).toEqual(['M06']);
    expect(find('Ｍ０１')).toEqual(['M01']);
    expect(find('M1')).toEqual(['M01']);
    expect(find('M30')).toEqual([]);
    expect(find('柯南：贝克街')).toEqual(['M06']);
    expect(find('贝克街的亡灵')).toEqual(['M06']);
    expect(find('Baker Street')).toEqual(['M06']);
    expect(find('bkj')).toEqual(['M06']);
    expect(find('远海的侦探')).toEqual(['M17']);
    expect(find('第11个前锋')).toEqual(['M16']);
    expect(find('柯南剧场版 M29')).toEqual(['M29']);
    expect(find('第1283集')).toEqual(['TV']);
    expect(find('第649集')).toEqual([]);
  });

  it('honors the same year, tag and type filters as other titles', () => {
    const filters = { kind: 'movie', decade: 2020, releaseYear: '2025', tags: ['动画'] } as const;
    expect(officialTitles.filter(item => matchesTvLibraryFilters(item, filters)).map(item => item.code)).toEqual(['M28']);
    expect(officialTitles.some(item => matchesTvLibraryFilters(item, { ...filters, tags: ['恐怖'] }))).toBe(false);
    expect(getTvLibraryKind(officialTitles.at(-1)!)).toBe('series');
    expect(officialTitles.filter(item => matchesTvLibraryFilters(item, {
      ...filters, kind: 'series', releaseYear: '2026',
    })).map(item => item.code)).toEqual(['TV']);
  });
});
