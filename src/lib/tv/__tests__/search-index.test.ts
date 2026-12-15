import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/tv-direct-movies', () => ({ loadDirectMovies: () => [] }));
vi.mock('@/lib/tv-direct-series', () => ({
  loadDirectSeries: () => [{
    id: 'series-example',
    title: { zh: '示例剧集', en: 'Example Series' },
    year: '2026',
    genres: [{ zh: '剧情', en: 'Drama' }],
    tags: [],
    episodeNumbers: [1, 3, 12],
    episodes: [{ title: { zh: '第一集', en: 'Episode 1' } }],
  }],
}));

import { getTvSearchEntries, resolveTvSearchToken, tvSearchToken } from '../search-index';

describe('TV search index', () => {
  const entries = getTvSearchEntries('zh');

  it('uses private, opaque links for official titles and never embeds provider URLs in the index', () => {
    const official = entries.filter(entry => entry.id.startsWith('tv-official-'));
    expect(official).toHaveLength(30);
    for (const item of official) {
      expect(item.href).toMatch(/^\/tv\?tab=search&film=[A-Za-z0-9_-]+$/);
      expect(JSON.stringify(item)).not.toContain('https://');
    }
    expect(resolveTvSearchToken('zh', tvSearchToken('tv-official-conan-m06'))).toBe('贝克街的亡灵');
    expect(resolveTvSearchToken('en', tvSearchToken('tv-official-conan-m06'))).toBe('The Phantom of Baker Street');
  });

  it('片名深链使用不透明 token，不把标题写进 URL', () => {
    const film = entries.find(entry => entry.id === 'tv-film-metropolis');
    expect(film).toBeDefined();
    expect(film?.href).toMatch(/^\/tv\?tab=search&film=[A-Za-z0-9_-]+$/);
    expect(film?.href).not.toContain('q=');
    expect(film?.href).not.toContain(encodeURIComponent(film!.title));
  });

  it('token 可以还原成标题，且非法 token 返回 null', () => {
    const film = entries.find(entry => entry.id === 'tv-film-metropolis');
    expect(resolveTvSearchToken('zh', tvSearchToken(film!.id))).toBe(film!.title);
    expect(resolveTvSearchToken('zh', 'not-a-valid-token')).toBeNull();
    expect(resolveTvSearchToken('zh', '../../etc/passwd')).toBeNull();
  });

  it('英文剧集副标题不再硬编码中文“集”', () => {
    const english = getTvSearchEntries('en');
    const series = english.find(entry => entry.id.startsWith('tv-direct-series-'));
    expect(series).toBeDefined();
    expect(series?.subtitle).not.toContain('集');
    expect(series?.subtitle).toContain('3 episodes');
    expect(series?.keywords).toContain('episode 12');
    expect(series?.keywords).not.toContain('episode 2');
    expect(resolveTvSearchToken('zh', tvSearchToken('tv-direct-series-series-example'))).toBe('示例剧集');
  });

  it('所有影视条目都不把标题塞进 query string', () => {
    for (const entry of entries) {
      if (entry.id === 'tv-page') continue;
      expect(entry.href).toMatch(/^\/tv\?tab=search&film=/);
    }
  });
});
