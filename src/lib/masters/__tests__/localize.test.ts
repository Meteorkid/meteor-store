import { describe, expect, it } from 'vitest';
import { localizeMastersRound } from '../localize';
import type { MastersRound } from '../types';

const round = {
  id: 'test-round', intakeYear: 2027, region: 'hong-kong', status: 'published',
  verifiedOn: '2026-11-01', revision: 1, dateVersion: 1, dateChangedAt: null,
  previousDeadlineText: null, createdAt: '2026-11-01T00:00:00Z', updatedAt: '2026-11-01T00:00:00Z',
  details: {
    university: '香港科技大学', programme: 'MSc in Computer Science（General Stream，无 Delta X Fellowship）',
    subject: '计算机科学', studyType: 'taught', studyMode: '全日制，1年', intakeLabel: '2027/28 秋季（2027年9月）',
    applicantGroup: '一般申请', roundName: '第2轮', eventType: 'application', opensOn: null,
    openingNote: '官方项目页明确当前入学季申请已开放。', openingState: 'open', deadlineStatus: 'confirmed',
    deadlineOn: '2027-01-10', deadlineAt: null, deadlineTimeZone: 'Asia/Hong_Kong', deadlineText: '国际申请截止',
    rolling: false, mayCloseEarly: false, officialUrl: 'https://example.edu', sourceNote: '官方项目页。',
  },
} as MastersRound;

describe('硕士项目英文展示', () => {
  it('翻译结构化字段并保留来源说明原文', () => {
    const en = localizeMastersRound(round, 'en');
    expect(en.details.university).toBe('The Hong Kong University of Science and Technology');
    expect(en.details.programme).toBe('MSc in Computer Science (General Stream, without Delta X Fellowship)');
    expect(en.details.subject).toBe('Computer Science');
    expect(en.details.intakeLabel).toBe('Fall 2027 (September 2027)');
    expect(en.details.roundName).toBe('Round 2');
    expect(en.details.studyMode).toBe('Full-time, 1 year');
    expect(en.details.deadlineText).toBe('International application deadline');
    expect(en.details.openingNote).toBe('The official programme page confirms applications for the current intake are open.');
    expect(en.details.sourceNote).toBe(round.details.sourceNote);
  });

  it('中文页面原样返回', () => {
    expect(localizeMastersRound(round, 'zh')).toBe(round);
  });

  it('兼容主轮、补录与中文数字轮次', () => {
    const base = { ...round, details: { ...round.details } };
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '主轮' } }, 'en').details.roundName).toBe('Main round');
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '第三轮' } }, 'en').details.roundName).toBe('Round 3');
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '8月入学申请期' } }, 'en').details.roundName).toBe('8 intake application period');
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '补录轮' } }, 'en').details.roundName).toBe('Supplementary round');
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '国际申请截止' } }, 'en').details.roundName).toBe('International application deadline');
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '项目申请截止' } }, 'en').details.roundName).toBe('Programme application deadline');
  });

  it('UTS 全年申请在英文页不残留中文', () => {
    const uts = {
      ...round,
      details: {
        ...round.details,
        university: 'University of Technology Sydney',
        programme: 'Doctor of Philosophy (PhD Thesis: Computer Science)',
        subject: '计算机科学',
        studyMode: '全日制 4 年；兼读 8 年',
        intakeLabel: '2027/28 学年（研究学期 1/2 入学）',
        applicantGroup: '2027 年入学的 UTS 计算机科学博士申请者',
        roundName: '全年申请（奖学金另按截止日）',
        openingNote: 'UTS 官方课程页写明研究学位全年接受申请；如申请奖学金，须按 UTS Scholarship and application deadlines 页的轮次截止提交。',
        deadlineText: '无统一申请截止；全年可申请，奖学金另按 UTS 公布轮次截止',
      },
    } as MastersRound;
    const en = localizeMastersRound(uts, 'en').details;
    expect(en.university).toBe('University of Technology Sydney');
    expect(en.studyMode).toBe('Full-time 4 years; part-time 8 years');
    expect(en.intakeLabel).toBe('2027/28 academic year (Research Sessions 1 and 2)');
    expect(en.applicantGroup).toBe('UTS Computer Science PhD applicants for 2027 entry');
    expect(en.roundName).toBe('Year-round applications (scholarships have separate closing dates)');
    expect(en.openingNote).toContain('accepted year-round');
    expect(en.deadlineText).toContain('No single application deadline');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });
});
