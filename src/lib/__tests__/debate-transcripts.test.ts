import { describe, expect, it } from 'vitest';
import { debateTranscripts } from '@/data/debate-transcripts';
import { debateQuotes } from '@/data/debate-transcripts/quotes';
import { debateNeighbors, listDebateTranscripts, getDebateTranscript } from '@/lib/debate-transcripts/catalog';
import { compareDebateTranscripts, DebateTranscriptSchema } from '@/lib/debate-transcripts/types';
import { debateTimecodeToSeconds, debateVideoAt } from '@/lib/debate-transcripts/time';

/**
 * 文稿库的内容体检。
 *
 * 这类页面没有后台，错一个字就跟着下一次部署上线；所以协议、排序、
 * 视频源与双语完整性都在 CI 里钉住。新增一篇时，这个文件先绿，再谈排版。
 */

describe('辩论双语文稿库', () => {
  it('每一篇都通过协议校验', () => {
    expect(debateTranscripts.length).toBeGreaterThanOrEqual(4);
    for (const entry of debateTranscripts) {
      const parsed = DebateTranscriptSchema.safeParse(entry);
      expect(parsed.success, `${entry.slug}: ${parsed.success ? '' : parsed.error.issues[0]?.message}`).toBe(true);
    }
  });

  it('slug 唯一，年份与视频源都成立', () => {
    const slugs = debateTranscripts.map(entry => entry.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const entry of debateTranscripts) {
      expect(entry.year).toBeGreaterThanOrEqual(2003);
      expect(entry.videoUrl).toMatch(/^https:\/\/(www|search)\.bilibili\.com\/(video|search|all)/);
      expect(entry.segments.length).toBeGreaterThanOrEqual(4);
      expect(entry.notes.length).toBeGreaterThanOrEqual(2);
      expect(entry.keyPhrases.length).toBeGreaterThanOrEqual(3);
      expect(entry.takeaways.length).toBe(entry.takeawaysEn.length);
    }
  });

  it('列表严格按年份升序，同一年按日期稳定排序', () => {
    const list = listDebateTranscripts();
    for (let index = 1; index < list.length; index += 1) {
      expect(list[index].year).toBeGreaterThanOrEqual(list[index - 1].year);
      if (list[index].year === list[index - 1].year) {
        const prevDate = list[index - 1].date ?? '';
        const currDate = list[index].date ?? '';
        if (!prevDate) expect(currDate).toBe('');
        if (prevDate && currDate) expect(currDate >= prevDate).toBe(true);
      }
    }
    expect(list[0].year).toBe(2003);
    expect(list.at(-1)?.year).toBe(2026);
  });

  it('同一年有确切日期的排在无日期之前', () => {
    const base = debateTranscripts[0];
    const dated = { ...base, slug: 'a-dated', year: 2030, date: '2030-01-01' };
    const undated = { ...base, slug: 'b-undated', year: 2030, date: undefined };
    expect(compareDebateTranscripts(dated, undated)).toBeLessThan(0);
    expect(compareDebateTranscripts(undated, dated)).toBeGreaterThan(0);
  });

  it('时间码能换算成秒并生成带起播时间的视频链接', () => {
    expect(debateTimecodeToSeconds('00:08')).toBe(8);
    expect(debateTimecodeToSeconds('05:12')).toBe(312);
    const url = debateVideoAt('https://www.bilibili.com/video/BV1XG3GekE4t/', '05:12');
    expect(url).toContain('t=312');
    expect(url.startsWith('https://www.bilibili.com/video/BV1XG3GekE4t/')).toBe(true);
  });

  it('每段都有时间码与两种语言，且英文不是中文的复制', () => {
    for (const entry of debateTranscripts) {
      for (const segment of entry.segments) {
        expect(segment.time).toMatch(/^(\d{2}:\d{2}|--:--)$/);
        expect(segment.zh.trim().length).toBeGreaterThan(4);
        expect(segment.en.trim().length).toBeGreaterThan(8);
        expect(segment.en).not.toBe(segment.zh);
      }
    }
  });

  it('详情查找与上一篇/下一篇使用同一顺序', () => {
    const list = listDebateTranscripts();
    expect(getDebateTranscript(list[0].slug)?.slug).toBe(list[0].slug);
    expect(getDebateTranscript('not-a-real-slug')).toBeNull();

    const first = debateNeighbors(list[0].slug);
    expect(first.previous).toBeNull();
    expect(first.next?.slug).toBe(list[1].slug);

    const last = debateNeighbors(list.at(-1)!.slug);
    expect(last.next).toBeNull();
    expect(last.previous?.slug).toBe(list.at(-2)!.slug);
  });

  it('每篇都有三句金句，且金句逐字来自正文', () => {
    const slugs = debateTranscripts.map(entry => entry.slug).sort();
    expect(Object.keys(debateQuotes).sort()).toEqual(slugs);

    for (const entry of debateTranscripts) {
      const quotes = debateQuotes[entry.slug];
      expect(quotes, entry.slug).toHaveLength(3);
      for (const quote of quotes) {
        expect(entry.segments.some(segment => segment.zh.includes(quote.zh)), quote.zh).toBe(true);
        expect(quote.en.trim().length, quote.zh).toBeGreaterThan(8);
        expect(quote.noteZh.trim().length, quote.zh).toBeGreaterThan(8);
        expect(quote.noteEn.trim().length, quote.zh).toBeGreaterThan(8);
      }
    }
  });


  it('四段八分钟学习整理稿必须标主题整理，且每篇主题整理都有来源说明', () => {
    const fourPartStudy = debateTranscripts.filter(entry =>
      entry.duration === '08:00' &&
      entry.segments.length === 4 &&
      entry.sourceNote?.zh.includes('学习整理稿'),
    );
    expect(fourPartStudy.length).toBeGreaterThanOrEqual(60);
    for (const entry of fourPartStudy) {
      expect(entry.study, entry.slug).toBe(true);
    }
    for (const entry of debateTranscripts.filter(item => item.study)) {
      expect(entry.sourceNote?.zh.trim().length, entry.slug).toBeGreaterThan(8);
    }
  });

  it('近作 58 篇全部标为主题模拟，不再声称是具体场次实录', () => {
    const recent = debateTranscripts.filter(entry => entry.slug.includes('-recent-'));
    expect(recent).toHaveLength(58);

    for (const entry of recent) {
      expect(entry.study, entry.slug).toBe(true);
      expect(entry.excerpt, entry.slug).toBe(true);
      expect(entry.format, entry.slug).not.toBe('full');
      expect(entry.event.zh, entry.slug).toMatch(/学习整理|同题模拟/);
      expect(entry.event.zh, entry.slug).not.toContain('辩题主题整理');
    }
  });

  it('完整全场固定 20 场，七段齐全且正反双方都在场', () => {
    const full = debateTranscripts.filter(entry => entry.format === 'full');
    expect(full).toHaveLength(20);

    for (const entry of full) {
      expect(entry.stages, entry.slug).toHaveLength(7);
      expect(entry.affirmative?.zh, entry.slug).toBeTruthy();
      expect(entry.negative?.zh, entry.slug).toBeTruthy();
      expect(entry.formatLabel?.zh, entry.slug).toBeTruthy();
      expect(entry.sourceNote?.zh, entry.slug).toContain('整理');
      expect(entry.stages?.[0]?.turns.some(turn => turn.side === 'aff'), entry.slug).toBe(true);
      expect(entry.stages?.[1]?.turns.some(turn => turn.side === 'neg'), entry.slug).toBe(true);
      expect(entry.stages?.[5]?.turns.some(turn => turn.side === 'neg'), entry.slug).toBe(true);
      expect(entry.stages?.[6]?.turns.some(turn => turn.side === 'aff'), entry.slug).toBe(true);
    }
  });

  it('主题整理 59 场，明确标注非现场实录且不作为完整全场计数', () => {
    const study = debateTranscripts.filter(entry => entry.format === 'study');
    expect(study).toHaveLength(59);

    for (const entry of study) {
      expect(entry.study, entry.slug).toBe(true);
      expect(entry.excerpt, entry.slug).toBe(true);
      expect(entry.sourceNote?.zh, entry.slug).toContain('主题整理稿');
      expect(entry.formatLabel?.zh, entry.slug).toContain('非现场实录');
      expect(entry.stages, entry.slug).toHaveLength(7);
    }
  });
});
