import { describe, expect, it } from 'vitest';
import { LEARN_PRIMARY, learnPrimaryForPath, learnScopesFor, learnSecondaryActive, learnSecondaryFor, normalizeLearnScope } from '../learn-nav';

describe('学习与机会栏目归位', () => {
  it('一级至少有五个分类且不重复', () => {
    expect(LEARN_PRIMARY.length).toBeGreaterThanOrEqual(5);
    expect(new Set(LEARN_PRIMARY.map(item => item.key)).size).toBe(LEARN_PRIMARY.length);
    expect(new Set(LEARN_PRIMARY.map(item => item.href)).size).toBe(LEARN_PRIMARY.length);
  });

  it.each([
    ['/pathfinder', 'discover'],
    ['/pathfinder/weekly', 'discover'],
    ['/pathfinder/opportunities', 'opportunities'],
    ['/pathfinder/items/item-1', 'opportunities'],
    ['/pathfinder/topics', 'opportunities'],
    ['/pathfinder/topics/ai', 'opportunities'],
    ['/pathfinder/organizations/example', 'opportunities'],
    ['/pathfinder/directions/backend', 'directions'],
    ['/pathfinder/plan', 'workbench'],
    ['/pathfinder/saved', 'saved'],
    ['/study', 'workbench'],
    ['/study/courses', 'workbench'],
    ['/study/ielts', 'workbench'],
    ['/study/ielts/listening', 'workbench'],
    ['/study/ielts/listening/part-1', 'workbench'],
    ['/study/tem8', 'workbench'],
    ['/study/tem8/mock-01', 'workbench'],
    ['/masters', 'applications'],
    ['/phd', 'applications'],
    ['/zh/products', null],
  ] as const)('%s → %s', (pathname, expected) => {
    expect(learnPrimaryForPath(pathname)).toBe(expected);
  });

  it('发现只放概览与本周，机会库放全部机会与主题机构', () => {
    expect(learnSecondaryFor('discover').map(item => item.key)).toEqual(['overview', 'weekly']);
    expect(learnSecondaryFor('opportunities').map(item => item.key)).toEqual(['opportunities', 'topics']);
  });

  it('学习方向把四条路线平铺为二级竖栏', () => {
    expect(learnSecondaryFor('directions').map(item => item.key)).toEqual([
      'directionAi', 'directionFrontend', 'directionBackend', 'directionData',
    ]);
  });

  it('工作台把学习计划、课程、算法、雅思听写、辩论与生词本收在同一栏', () => {
    expect(learnSecondaryFor('workbench').map(item => item.key)).toEqual([
      'overview', 'plan', 'courses', 'algorithms', 'listening', 'writing', 'tem8', 'debate', 'vocabulary',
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
    expect(learnSecondaryActive('/pathfinder/weekly', 'weekly')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/items/item-1', 'opportunities')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/directions/ai', 'directionAi')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/directions/frontend', 'directionFrontend')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/directions/frontend', 'directionAi')).toBe(false);
    expect(learnSecondaryActive('/pathfinder/organizations/acme', 'topics')).toBe(true);
    expect(learnSecondaryActive('/pathfinder/plan', 'plan')).toBe(true);
    expect(learnSecondaryActive('/study/ielts/listening/part-1', 'listening')).toBe(true);
    expect(learnSecondaryActive('/study/ielts/listening/part-1', 'writing')).toBe(false);
    expect(learnSecondaryActive('/study/ielts', 'writing')).toBe(true);
    expect(learnSecondaryActive('/study/debate', 'debate')).toBe(true);
    expect(learnSecondaryActive('/study/debate/2018-world-cup-final', 'debate')).toBe(true);
    expect(learnSecondaryActive('/study/debate', 'writing')).toBe(false);
    expect(learnSecondaryActive('/study/tem8', 'tem8')).toBe(true);
    expect(learnSecondaryActive('/study/tem8/mock-01', 'tem8')).toBe(true);
    expect(learnSecondaryActive('/study/tem8', 'writing')).toBe(false);
    expect(learnSecondaryActive('/masters', 'masters')).toBe(true);
    expect(learnSecondaryActive('/phd', 'phd')).toBe(true);
    expect(learnSecondaryActive('/masters', 'phd')).toBe(false);
  });
});
