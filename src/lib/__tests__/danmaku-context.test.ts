import { describe, expect, it } from 'vitest';
import { getDanmakuArea } from '../danmaku-context';

describe('弹幕场页面区域映射', () => {
  it('首页合并首屏与首页文案', () => {
    expect(getDanmakuArea('/')).toBe('home');
    expect(getDanmakuArea('/zh')).toBe('home');
    expect(getDanmakuArea('/en/')).toBe('home');
  });

  it('产品、定价、博客、帮助、日刊各自命中区域', () => {
    expect(getDanmakuArea('/zh/products')).toBe('product');
    expect(getDanmakuArea('/zh/products/xisland')).toBe('product');
    expect(getDanmakuArea('/en/pricing')).toBe('pricing');
    expect(getDanmakuArea('/zh/blog')).toBe('blog');
    expect(getDanmakuArea('/zh/blog/section/tech')).toBe('blog');
    expect(getDanmakuArea('/zh/docs')).toBe('docs');
    expect(getDanmakuArea('/zh/docs/install')).toBe('docs');
    expect(getDanmakuArea('/zh/daily')).toBe('daily');
  });

  it('学习与申请页面归到 study', () => {
    for (const path of ['/zh/masters', '/zh/phd', '/zh/pathfinder', '/zh/competitions', '/zh/study']) {
      expect(getDanmakuArea(path), path).toBe('study');
    }
  });

  it('法务页归到 legal，其它舞台页回落到全站', () => {
    for (const path of ['/zh/privacy', '/zh/terms', '/zh/eula', '/zh/refund']) {
      expect(getDanmakuArea(path), path).toBe('legal');
    }
    expect(getDanmakuArea('/zh/contact')).toBe('global');
    expect(getDanmakuArea('/zh/support')).toBe('global');
    expect(getDanmakuArea('/zh/story')).toBe('global');
  });

  it('语言前缀不会影响非中文路径', () => {
    expect(getDanmakuArea('/energy')).toBe('global');
    expect(getDanmakuArea('/zh/products')).toBe('product');
  });
});
