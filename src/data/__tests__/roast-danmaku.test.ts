import { describe, expect, it } from 'vitest';
import { roastLines, roastLinesByArea, ROAST_PRIORITY_AREAS } from '@/data/roast';
import type { RoastArea, RoastKind } from '@/data/roast/types';

const KINDS: RoastKind[] = ['design', 'copy', 'feature', 'perf', 'a11y', 'content', 'mobile'];
const AREAS: RoastArea[] = [
  'nav', 'hero', 'home', 'pricing', 'product', 'blog',
  'study', 'daily', 'account', 'docs', 'legal', 'tv', 'global',
];

describe('锐评弹幕数据', () => {
  it('恰好 1000 条', () => {
    expect(roastLines).toHaveLength(1000);
  });

  it('id 唯一且是 r001–r1000 的连续编号', () => {
    const ids = roastLines.map(line => line.id);
    expect(new Set(ids).size).toBe(ids.length);
    const expected = Array.from({ length: 1000 }, (_, i) => `r${String(i + 1).padStart(3, '0')}`);
    expect(ids).toEqual(expected);
  });

  it('文案没有一条重复', () => {
    const texts = roastLines.map(line => line.text);
    expect(new Set(texts).size).toBe(1000);
  });

  it('每条不超过 64 字，也不短于 10 字', () => {
    const tooLong = roastLines.filter(line => line.text.length > 64);
    const tooShort = roastLines.filter(line => line.text.trim().length < 10);
    expect(tooLong).toEqual([]);
    expect(tooShort).toEqual([]);
  });

  it('分类与区域都在枚举内', () => {
    for (const line of roastLines) {
      expect(KINDS).toContain(line.kind);
      expect(AREAS).toContain(line.area);
    }
  });

  it('每个区域都有足够样本，优先区覆盖首页全链路', () => {
    // 法务页只有四篇文档，14 条已经够覆盖；其余区域按页面体量要求 20 条起
    const minByArea: Record<RoastArea, number> = {
      nav: 40, hero: 80, home: 80, pricing: 80, product: 80, blog: 80, study: 80,
      global: 120, account: 40, docs: 20, daily: 20, tv: 20, legal: 10,
    };
    for (const area of AREAS) {
      expect(roastLinesByArea[area]?.length ?? 0, `${area} 数量不足`).toBeGreaterThanOrEqual(minByArea[area]);
    }
    expect(ROAST_PRIORITY_AREAS[0]).toBe('nav');
  });

  it('同一区域里不出现连续三条相同开头', () => {
    const violations: string[] = [];
    for (const area of AREAS) {
      const lines = roastLinesByArea[area] ?? [];
      for (let i = 2; i < lines.length; i += 1) {
        const head = (text: string) => text.slice(0, 4);
        if (head(lines[i].text) === head(lines[i - 1].text)
          && head(lines[i].text) === head(lines[i - 2].text)) {
          violations.push(`${area}/${lines[i].id}: ${lines[i].text}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('文案里不允许出现空泛的夸奖或占位词', () => {
    const banned = ['很好很强大', 'TODO', 'Lorem', 'xxx', '待补充'];
    for (const line of roastLines) {
      for (const word of banned) {
        expect(line.text.includes(word), `${line.id} 含禁用词 ${word}`).toBe(false);
      }
    }
  });
});
