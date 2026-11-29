import { describe, expect, it } from 'vitest';
import { learnPrimaryForPath, learnScopesFor, learnSecondaryActive, learnSecondaryFor, normalizeLearnScope } from '../learn-nav';

describe('学习与机会栏目归位', () => {
  it.each([
    ['/pathfinder', 'discover'],
    ['/pathfinder/opportunities', 'discover'],
    ['/pathfinder/items/item-1', 'discover'],
    ['/pathfinder/topics', 'discover'],
    ['/pathfinder/topics/ai', 'discover'],
    ['/pathfinder/organizations/example', 'discover'],
    ['/pathfinder/weekly', 'discover'],
    ['/pathfinder/directions/backend', 'discover'],
    ['/pathfinder/plan', 'workbench'],
    ['/pathfinder/saved', 'saved'],
    ['/study', 'workbench'],
    ['/study/courses', 'workbench'],
    ['/study/ielts', 'workbench'],
    ['/study/ielts/listening', 'workbench'],
    ['/study/ielts/listening/part-1', 'workbench'],
    ['/masters', 'applications'],
    ['/phd', 'applications'],
    ['/zh/products', null],
  ] as const)('%s → %s', (pathname, expected) => {
    expect(learnPrimaryForPath(pathname)).toBe(expected);
  });

  it('发现把机会库、学习方向、主题与机构、本周收在同一栏', () => {
    expect(learnSecondaryFor('discover').map(item => item.key)).toEqual([
      'overview', 'opportunities', 'directions', 'topics', 'weekly',
    ]);
  });

  it('工作台把学习计划、课程、算法、雅思听写与生词本收在同一栏', () => {
    expect(learnSecondaryFor('workbench').map(item => item.key)).toEqual([
      'overview', 'plan', 'courses', 'algorithms', 'listening', 'writing', 'vocabulary',
    ]);
  });

  it('申请日历把硕士与博士收在左侧竖栏，我的收藏没有下一级', () => {
    expect(learnSecondaryFor('applications').map(item => item.key)).toEqual(['masters', 'phd']);
    expect(learnSecondaryFor('saved')).toEqual([]);
  });

  it('硕士/博士下面各有全部项目与我的申请两个第三级', () => {
    expect(learnScopesFor('masters')).toEqual(['all', 'mine']);
    expect(learnScopesFor('phd')).toEqual(['all', 'mine']);
    expect(learnScopesFor('topics')).toEqual([]);
    expect(normalizeLearnScope('mine')).toBe('mine');
    expect(normalizeLearnScope('all')).toBe('all');
    expect(normalizeLearnScope(['mine', 'all'])).toBe('mine');
    expect(normalizeLearnScope('nonsense')).toBe('all');
    expect(normalizeLearnScope(null)).toBe('all');
  });

  it('详情页归属对应下一级栏目', () => {
    expect(learnSecondaryActive('/pathfinder', 'overview')).toBe(true);
    expect(learnSecondaryActive('/study', 'overview')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/items/item-1', 'opportunities')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/directions/ai', 'directions')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/organizations/acme', 'topics')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/plan', 'plan')).toBe(true);
    expect(learnSecondaryActive('/study/ielts/listening/part-1', 'listening')).toBe(true);
    expect(learnSecondaryActive('/study/ielts/listening/part-1', 'writing')).toBe(false);
    expect(learnSecondaryActive('/study/ielts', 'writing')).toBe(true);
    expect(learnSecondaryActive('/masters', 'masters')).toBe(true);
    expect(learnSecondaryActive('/phd', 'phd')).toBe(true);
    expect(learnSecondaryActive('/masters', 'phd')).toBe(false);
  });
});
