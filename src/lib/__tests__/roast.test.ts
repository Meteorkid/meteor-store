import { describe, expect, it } from 'vitest';
import {
  buildRoastDeck,
  ROAST_SERVER_BATCH_SIZE,
  shouldShowRoast,
  stripLocalePrefix,
} from '@/lib/roast';
import { ROAST_PRIORITY_AREAS } from '@/data/roast';

describe('锐评弹幕路由白名单', () => {
  it('浏览型页面显示', () => {
    for (const path of [
      '/', '/products', '/products/xisland', '/pricing',
      '/blog', '/blog/section/tech', '/blog/tags',
      '/docs', '/docs/install', '/daily', '/competitions', '/masters', '/phd',
      '/pathfinder', '/pathfinder/plan', '/story', '/open-source', '/support', '/contact',
    ]) {
      expect(shouldShowRoast(path), path).toBe(true);
    }
  });

  it('阅读、操作与私密页面不显示', () => {
    for (const path of [
      '/blog/p/abc123', '/blog/submit', '/blog/my-posts', '/blog/favorites',
      '/study', '/study/courses', '/study/ielts/listening',
      '/apps/xisland', '/account', '/orders', '/admin', '/admin/review',
      '/login', '/register', '/feedback', '/tv', '/tv-lite', '/redeem',
      '/verify-email', '/reset-password', '/forgot-password', '/student', '/success',
    ]) {
      expect(shouldShowRoast(path), path).toBe(false);
    }
  });

  it('/blog/p 不会被 /blog 前缀误判', () => {
    expect(shouldShowRoast('/blog/p/xyz')).toBe(false);
    expect(shouldShowRoast('/blog/section/life')).toBe(true);
  });

  it('剥掉语言前缀后判断一致', () => {
    expect(stripLocalePrefix('/zh/products')).toBe('/products');
    expect(stripLocalePrefix('/en')).toBe('/');
    expect(stripLocalePrefix('/energy')).toBe('/energy');
    expect(shouldShowRoast('/zh/pricing')).toBe(true);
    expect(shouldShowRoast('/en/study')).toBe(false);
  });
});

describe('锐评弹幕抽样', () => {
  it('洗牌后仍是 1000 条且不重复', () => {
    const deck = buildRoastDeck('zh', () => 0.42);
    expect(deck).toHaveLength(1000);
    expect(new Set(deck.map(line => line.id)).size).toBe(1000);
  });

  it('英文牌堆是另一套 1000 条，不与中文混用', () => {
    const deck = buildRoastDeck('en', () => 0.42);
    expect(deck).toHaveLength(1000);
    expect(deck.every(line => line.id.startsWith('e'))).toBe(true);
    expect(new Set(deck.map(line => line.id)).size).toBe(1000);
  });

  it('未知语言回落到中文牌堆', () => {
    const deck = buildRoastDeck('fr', () => 0.42);
    expect(deck.every(line => line.id.startsWith('r'))).toBe(true);
  });

  it('前一批里优先区域占多数', () => {
    const deck = buildRoastDeck('zh', () => 0.31);
    const batch = deck.slice(0, ROAST_SERVER_BATCH_SIZE);
    const priority = batch.filter(line => ROAST_PRIORITY_AREAS.indexOf(line.area) < 6);
    expect(priority.length / batch.length).toBeGreaterThan(0.5);
  });

  it('同一个 random 序列结果可复现', () => {
    const sequence = () => {
      let seed = 7;
      return () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
    };
    const first = buildRoastDeck('zh', sequence()).map(line => line.id);
    const second = buildRoastDeck('zh', sequence()).map(line => line.id);
    expect(first).toEqual(second);
  });

  it('按区域取牌时只保留当前区域和全站兜底', () => {
    const deck = buildRoastDeck('zh', () => 0.42, 'docs');
    expect(new Set(deck.map(line => line.id)).size).toBe(deck.length);
    expect(deck.length).toBeGreaterThanOrEqual(ROAST_SERVER_BATCH_SIZE);
    expect(deck.every(line => ['docs', 'global', 'nav'].includes(line.area))).toBe(true);
    expect(deck.some(line => line.area === 'docs')).toBe(true);
  });

  it('首页区域同时取 home 和 hero', () => {
    const deck = buildRoastDeck('zh', () => 0.42, 'home');
    expect(deck.some(line => line.area === 'home')).toBe(true);
    expect(deck.some(line => line.area === 'hero')).toBe(true);
    expect(deck.every(line => ['home', 'hero', 'global', 'nav'].includes(line.area))).toBe(true);
  });
});
