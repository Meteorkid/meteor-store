import { describe, expect, it } from 'vitest';
import { classicDebates } from '@/data/debate-classics';
import { classicNeighbors, getClassicDebate, listClassicDebates } from '@/lib/debate-classics/catalog';
import { ClassicDebateSchema, classicReadingMinutes } from '@/lib/debate-classics/types';

/**
 * 经典全场的结构体检。
 *
 * 这个栏目最容易坏的地方不是排版，而是内容：少一个阶段、质询没有交替、
 * 英文漏译一段，页面上都看不出来，却会让「完整全场」名不副实。
 */

const EXPECTED_STAGES = [
  'opening-aff',
  'opening-neg',
  'cross-aff',
  'cross-neg',
  'free-debate',
  'closing-neg',
  'closing-aff',
] as const;

describe('经典辩题完整全场', () => {
  it('四场都通过协议校验', () => {
    expect(classicDebates.length).toBe(4);
    for (const entry of classicDebates) {
      const parsed = ClassicDebateSchema.safeParse(entry);
      expect(parsed.success, `${entry.slug}: ${parsed.success ? '' : parsed.error.issues[0]?.message}`).toBe(true);
    }
  });

  it('slug 唯一，且按年份稳定排序', () => {
    const slugs = classicDebates.map(entry => entry.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const list = listClassicDebates();
    expect(list.map(entry => entry.slug)).toEqual(['human-nature', 'warmth-morality', 'beauty-objective', 'money-source']);
    for (let index = 1; index < list.length; index += 1) {
      expect(list[index].year).toBeGreaterThanOrEqual(list[index - 1].year);
    }
  });

  it('每一场都是七个阶段，顺序固定', () => {
    for (const entry of classicDebates) {
      expect(entry.stages.map(stage => stage.id)).toEqual([...EXPECTED_STAGES]);
      expect(entry.stages.map(stage => stage.kind)).toEqual([
        'opening',
        'opening',
        'cross',
        'cross',
        'free',
        'closing',
        'closing',
      ]);
    }
  });

  it('立论与结辩各一段，质询与自由辩论正反交替', () => {
    for (const entry of classicDebates) {
      for (const stage of entry.stages) {
        if (stage.kind === 'opening' || stage.kind === 'closing') {
          expect(stage.turns.length, `${entry.slug}/${stage.id}`).toBe(1);
          continue;
        }
        expect(stage.turns.length, `${entry.slug}/${stage.id}`).toBeGreaterThanOrEqual(4);
        for (let index = 1; index < stage.turns.length; index += 1) {
          expect(stage.turns[index].side, `${entry.slug}/${stage.id}/${index}`).not.toBe(stage.turns[index - 1].side);
        }
      }
    }
  });

  it('中英文完整，英文不漏中文，也不再用生硬称呼', () => {
    for (const entry of classicDebates) {
      expect(entry.summary.trim()).not.toBe('');
      expect(entry.summaryEn.trim()).not.toBe('');
      expect(entry.clashes).toHaveLength(3);
      for (const stage of entry.stages) {
        expect(stage.label.zh.trim()).not.toBe('');
        expect(stage.label.en.trim()).not.toBe('');
        expect(stage.title.zh.trim()).not.toBe('');
        expect(stage.title.en.trim()).not.toBe('');
        for (const turn of stage.turns) {
          expect(turn.zh.trim(), `${entry.slug}/${stage.id}`).not.toBe('');
          expect(turn.en.trim(), `${entry.slug}/${stage.id}`).not.toBe('');
          expect(turn.en).not.toMatch(/[\u4e00-\u9fff]/);
          expect(turn.en).not.toMatch(/Mr\. Chair|Madam Chair/);
        }
      }
    }
  });

  it('每一场都明确标注示范重写，不冒充逐字记录', () => {
    for (const entry of classicDebates) {
      expect(entry.sourceNote.zh).toContain('不是赛事逐字记录');
      expect(entry.sourceNote.en).toContain('not a verbatim record');
      expect(entry.sourceUrl).toMatch(/^https:\/\/www\.cctv\.com\//);
      expect(entry.clashes.length).toBe(3);
      expect(entry.judgeNoteZh.trim()).not.toBe('');
      expect(entry.judgeNoteEn.trim()).not.toBe('');
      expect(classicReadingMinutes(entry)).toBeGreaterThanOrEqual(5);
    }
  });

  it('目录查询与相邻场次可用', () => {
    expect(getClassicDebate('human-nature')?.year).toBe(1993);
    expect(getClassicDebate('missing')).toBeNull();
    expect(classicNeighbors('human-nature').previous).toBeNull();
    expect(classicNeighbors('human-nature').next?.slug).toBe('warmth-morality');
    expect(classicNeighbors('money-source').next).toBeNull();
  });
});
