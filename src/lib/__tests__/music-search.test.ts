import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getPublishedMusicScores, musicScores } from '@/data/music-scores';
import { searchMusicScores } from '../music-search';
import { buildIndex, parseSearchQuery, searchEntries } from '../search-index';

describe('音乐专区曲谱完整性', () => {
  it('ep01–ep45 全部 45 首开放下载且静态文件齐全', () => {
    const published = getPublishedMusicScores();
    expect(published.length).toBe(45);
    const episodes = new Set(published.map((s) => s.episode));
    for (let i = 1; i <= 45; i++) {
      expect(episodes.has(`ep${String(i).padStart(2, '0')}`), `missing ep${i}`).toBe(true);
    }
    const pubDir = path.join(process.cwd(), 'public', 'music-scores');
    for (const score of published) {
      expect(existsSync(path.join(pubDir, `${score.slug}-score.pdf`)), `${score.slug} pdf`).toBe(true);
      expect(existsSync(path.join(pubDir, `${score.slug}.musicxml`)), `${score.slug} musicxml`).toBe(true);
      expect(existsSync(path.join(pubDir, `${score.slug}.mid`)), `${score.slug} mid`).toBe(true);
      for (let p = 1; p <= score.pages; p++) {
        expect(existsSync(path.join(pubDir, `${score.slug}-page${p}.png`)), `${score.slug} page${p}`).toBe(true);
      }
    }
  });
});

describe('音乐专区模糊搜索', () => {
  it('支持精确、别名、作曲家与期号直达', () => {
    expect(searchMusicScores(musicScores, 'ep04').scores[0]?.slug).toBe('ep04-merry-christmas-mr-lawrence');
    expect(searchMusicScores(musicScores, '坂本龙一').scores[0]?.slug).toBe('ep04-merry-christmas-mr-lawrence');
    expect(searchMusicScores(musicScores, 'ep43').scores[0]?.slug).toBe('ep43-bach-prelude-bwv846');
    expect(searchMusicScores(musicScores, '天空之城').scores[0]?.slug).toBe('ep45-carrying-you');
    expect(searchMusicScores(musicScores, '菊次郎').scores[0]?.slug).toBe('ep09-summer');
    expect(searchMusicScores(musicScores, '久石让').scores.map((s) => s.episode)).toEqual(
      expect.arrayContaining(['ep09', 'ep26', 'ep29', 'ep45']),
    );
    expect(searchMusicScores(musicScores, '克罗地亚').scores[0]?.slug).toBe('ep13-croatian-rhapsody');
  });

  it('支持拼音、首字母、错别字与子序列模糊匹配', () => {
    expect(searchMusicScores(musicScores, 'tkzc').scores[0]?.slug).toBe('ep45-carrying-you');
    expect(searchMusicScores(musicScores, 'qyqx').scores[0]?.slug).toBe('ep29-one-summers-day');
    expect(searchMusicScores(musicScores, 'zals').scores[0]?.slug).toBe('ep06-fur-elise');
    expect(searchMusicScores(musicScores, 'interstelar').scores.map((s) => s.episode)).toContain('ep31');
    expect(searchMusicScores(musicScores, '天宫之城').scores[0]?.slug).toBe('ep45-carrying-you');
    expect(searchMusicScores(musicScores, 'pathetiq').scores[0]?.slug).toBe('ep44-pathetique-2nd');
  });
});

describe('全站 Spotlight 搜索集成音乐与模糊匹配', () => {
  it('索引全部 45 首曲目并支持 music: 前缀', () => {
    const index = buildIndex('zh');
    const musicEntries = index.filter((entry) => entry.group === '音乐');
    expect(musicEntries.length).toBe(45);
    expect(parseSearchQuery('music: 巴赫')).toEqual({ query: '巴赫', groupFilter: '音乐' });
    expect(parseSearchQuery('音乐: 劳伦斯')).toEqual({ query: '劳伦斯', groupFilter: '音乐' });
  });

  it('全站搜索支持 ep04、ep09-13 与模糊子序列', () => {
    expect(searchEntries('劳伦斯', 'zh', 10).map((e) => e.href)).toContain('/music/ep04-merry-christmas-mr-lawrence');
    expect(searchEntries('菊次郎', 'zh', 10).map((e) => e.href)).toContain('/music/ep09-summer');
    expect(searchEntries('天空之城', 'zh', 10).map((e) => e.href)).toContain('/music/ep45-carrying-you');
    expect(searchEntries('interstlr', 'en', 10).map((e) => e.href)).toContain('/music/ep31-cornfield-chase');
  });
});
