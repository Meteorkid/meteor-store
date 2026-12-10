import { describe, expect, it } from 'vitest';
import { isDanmakuStagePath } from '@/lib/danmaku-path';

describe('弹幕场显示路径', () => {
  it('内容舞台显示：首页、产品、博客、文档、日刊', () => {
    for (const path of [
      '/', '/zh', '/en', '/products', '/products/xisland', '/pricing',
      '/blog', '/blog/section/tech', '/blog/tags', '/docs', '/docs/install',
      '/daily', '/competitions', '/masters', '/phd', '/pathfinder',
      '/story', '/open-source', '/support', '/contact',
    ]) {
      expect(isDanmakuStagePath(path), path).toBe(true);
    }
  });

  it('操作与私密页面安静', () => {
    for (const path of [
      '/admin', '/admin/review', '/account', '/login', '/register',
      '/verify-email', '/reset-password', '/forgot-password', '/orders',
      '/success', '/redeem', '/student', '/feedback', '/apps/xisland', '/checkout',
      '/blog/submit', '/blog/my-posts', '/blog/favorites',
    ]) {
      expect(isDanmakuStagePath(path), path).toBe(false);
    }
  });

  it('语言前缀不影响判断', () => {
    expect(isDanmakuStagePath('/zh/products')).toBe(true);
    expect(isDanmakuStagePath('/en/admin')).toBe(false);
    expect(isDanmakuStagePath('/en')).toBe(true);
  });

  it('全屏体验页即使首段是内容路由也关闭', () => {
    expect(isDanmakuStagePath('/tv')).toBe(false);
    expect(isDanmakuStagePath('/tv-lite')).toBe(false);
    expect(isDanmakuStagePath('/apps/ex-memory')).toBe(false);
    expect(isDanmakuStagePath('/apps/ex-memory/trial')).toBe(false);
  });

  it('/blog/p 不会被 /blog 前缀误判为列表页', () => {
    expect(isDanmakuStagePath('/blog/p/abc')).toBe(false);
  });
});
