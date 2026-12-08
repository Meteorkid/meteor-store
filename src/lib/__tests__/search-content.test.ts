import { describe, expect, it } from 'vitest';
import { buildStaticSearchContentEntries } from '../search-content';
import { getIndex, searchIndexEntries } from '../search-index';

function extendedIndex(locale: 'zh' | 'en' = 'zh') {
  return [...getIndex(locale), ...buildStaticSearchContentEntries(locale)];
}

describe('Spotlight 扩展内容索引', () => {
  it('竞赛、硕士目录、辩论稿和雅思对照都进入索引', () => {
    const entries = buildStaticSearchContentEntries('zh');
    expect(entries.some(entry => entry.group === '竞赛规划' && entry.title.includes('数学建模'))).toBe(true);
    expect(entries.some(entry => entry.group === '硕士申请' && entry.title.includes('香港大学'))).toBe(true);
    expect(entries.some(entry => entry.group === '学习资料' && entry.href.startsWith('/study/debate/'))).toBe(true);
    expect(entries.some(entry => entry.group === '学习资料' && entry.href.startsWith('/study/ielts/'))).toBe(true);
  });

  it('新增内容可以用中文关键词直达', () => {
    const index = extendedIndex();
    expect(searchIndexEntries('数学建模', index, 5).results[0]?.href).toContain('/competitions?');
    expect(searchIndexEntries('港大 金融', index, 5).results[0]?.href).toContain('/masters?');
    expect(searchIndexEntries('辩论 人工智能', index, 5).results.some(entry => entry.href.startsWith('/study/debate/'))).toBe(true);
    expect(searchIndexEntries('雅思 大学教育', index, 5).results.some(entry => entry.href.startsWith('/study/ielts/'))).toBe(true);
  });

  it('英文校名缩写与英文项目名可搜', () => {
    const index = extendedIndex();
    expect(searchIndexEntries('hku finance', index, 5).results[0]?.href).toContain('/masters?');
    expect(searchIndexEntries('cuhk 金融', index, 5).results[0]?.title).toContain('香港中文大学');
  });

  it('拼音搜索数学不会只落到艺术学', () => {
    const results = searchIndexEntries('shuxue', extendedIndex(), 5).results;
    expect(results[0]?.title).toContain('数学');
  });

  it('模糊拼写可与短词组合', () => {
    const result = searchIndexEntries('hku finnce', extendedIndex(), 5);
    expect(result.hasFuzzy).toBe(true);
    expect(result.results[0]?.title).toContain('香港大学');
  });

  it('分组前缀可以限定新增内容', () => {
    const index = extendedIndex();
    const results = searchIndexEntries('masters: 金融', index, 20).results;
    expect(results.length).toBeGreaterThan(0);
    expect(results.every(entry => entry.group === '硕士申请')).toBe(true);
  });

  it('雅思听力按 Part 进入索引，场景词可以直接落到练习', () => {
    const index = extendedIndex();
    const results = searchIndexEntries('健身房', index, 10).results;
    expect(results[0]?.href).toMatch(/^\/study\/ielts\/listening\/test-\d+-part-\d+$/);
    expect(results[0]?.title).toContain('健身房');
    expect(searchIndexEntries('recycling centre', index, 10).results.some(entry =>
      entry.href.startsWith('/study/ielts/listening/'))).toBe(true);
  });

  it('雅思听力可以用套题号、拼音和英文场景词检索', () => {
    const index = extendedIndex();
    expect(searchIndexEntries('模拟测试 52', index, 20).results.every(entry =>
      entry.group === '学习资料' && entry.href.startsWith('/study/ielts/listening/'))).toBe(true);
    expect(searchIndexEntries('jianshenfang', index, 10).results[0]?.title).toContain('健身房');
    expect(searchIndexEntries('fitness centre', index, 10).results.some(entry =>
      entry.href.startsWith('/study/ielts/listening/'))).toBe(true);
  });

  it('专八整卷本身也进入索引', () => {
    const results = searchIndexEntries('TEM8 模拟卷', extendedIndex(), 10).results;
    expect(results.some(entry => entry.href === '/study/tem8')).toBe(true);
  });

  it('帮助中心正文里的词也能命中', () => {
    const entries = buildStaticSearchContentEntries('zh');
    const article = entries.find(entry => entry.id === 'help-article-blog-publishing-api');
    expect(article?.bodyText).toContain('scope');
    const results = searchIndexEntries('scope', entries, 20).results;
    expect(results[0]?.href).toBe('/docs/blog-publishing-api');
    expect(results.some(entry => entry.href === '/docs/blog-publishing-api')).toBe(true);
  });

  it('scope 不会因为 microscope 带出雅思听力正文', () => {
    const entries = buildStaticSearchContentEntries('zh');
    const ieltsWithMicroscope = entries.filter(entry =>
      entry.href.startsWith('/study/ielts/') && entry.keywords.toLowerCase().includes('microscope'));
    expect(ieltsWithMicroscope.length).toBeGreaterThan(0);
    expect(searchIndexEntries('scope', ieltsWithMicroscope, 20).results).toEqual([]);
  });
});
