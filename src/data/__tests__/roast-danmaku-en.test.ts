import { describe, expect, it } from 'vitest';
import { roastLinesEn, roastLinesByAreaEn } from '@/data/roast';
import type { RoastArea, RoastKind } from '@/data/roast/types';

const KINDS: RoastKind[] = ['design', 'copy', 'feature', 'perf', 'a11y', 'content', 'mobile'];
const AREAS: RoastArea[] = [
  'nav', 'hero', 'home', 'pricing', 'product', 'blog',
  'study', 'daily', 'account', 'docs', 'legal', 'tv', 'global',
];

describe('英文锐评弹幕数据', () => {
  it('恰好 1000 条', () => {
    expect(roastLinesEn).toHaveLength(1000);
  });

  it('id 唯一且是 e001–e1000 的连续编号', () => {
    const ids = roastLinesEn.map(line => line.id);
    expect(new Set(ids).size).toBe(ids.length);
    const expected = Array.from({ length: 1000 }, (_, i) => `e${String(i + 1).padStart(3, '0')}`);
    expect(ids).toEqual(expected);
  });

  it('文案没有一条重复', () => {
    const texts = roastLinesEn.map(line => line.text);
    expect(new Set(texts).size).toBe(1000);
  });

  it('每条在 24–150 字符之间，能在一屏内读完', () => {
    const tooLong = roastLinesEn.filter(line => line.text.length > 150);
    const tooShort = roastLinesEn.filter(line => line.text.trim().length < 24);
    expect(tooLong).toEqual([]);
    expect(tooShort).toEqual([]);
  });

  it('分类与区域都在枚举内', () => {
    for (const line of roastLinesEn) {
      expect(KINDS).toContain(line.kind);
      expect(AREAS).toContain(line.area);
    }
  });

  it('每个区域都有足够样本，与中文版同一档门槛', () => {
    const minByArea: Record<RoastArea, number> = {
      nav: 40, hero: 80, home: 80, pricing: 80, product: 80, blog: 80, study: 80,
      global: 120, account: 40, docs: 20, daily: 20, tv: 20, legal: 10,
    };
    for (const area of AREAS) {
      expect(roastLinesByAreaEn[area]?.length ?? 0, `${area} 数量不足`).toBeGreaterThanOrEqual(minByArea[area]);
    }
  });

  it('同一区域里不出现连续三条相同开头（前两个词）', () => {
    const violations: string[] = [];
    for (const area of AREAS) {
      const lines = roastLinesByAreaEn[area] ?? [];
      const head = (text: string) => text.trim().toLowerCase().split(/\s+/).slice(0, 2).join(' ');
      for (let i = 2; i < lines.length; i += 1) {
        if (head(lines[i].text) === head(lines[i - 1].text)
          && head(lines[i].text) === head(lines[i - 2].text)) {
          violations.push(`${area}/${lines[i].id}: ${lines[i].text}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('文案里不允许出现占位词', () => {
    const banned = ['TODO', 'Lorem', 'lorem', 'xxx', '待补充'];
    for (const line of roastLinesEn) {
      for (const word of banned) {
        expect(line.text.includes(word), `${line.id} 含禁用词 ${word}`).toBe(false);
      }
    }
  });
});
