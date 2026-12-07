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
});
