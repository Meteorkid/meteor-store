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
    expect(localizeMastersRound({ ...base, details: { ...base.details, roundName: '8月入学申请期' } }, 'en').details.roundName).toBe('August intake application period');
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
        intakeLabel: '2027 年研究学期 1/2 入学',
        applicantGroup: '2027 年入学的 UTS 计算机科学博士申请者',
        roundName: '全年申请（奖学金另按截止日）',
        openingNote: 'UTS 官方课程页写明研究学位全年接受申请；如申请奖学金，须按 UTS Scholarship and application deadlines 页的轮次截止提交。',
        deadlineText: '无统一申请截止；全年可申请，奖学金另按 UTS 公布轮次截止',
      },
    } as MastersRound;
    const en = localizeMastersRound(uts, 'en').details;
    expect(en.university).toBe('University of Technology Sydney');
    expect(en.studyMode).toBe('Full-time 4 years; part-time 8 years');
    expect(en.intakeLabel).toBe('Research Sessions 1 and 2, 2027');
    expect(en.applicantGroup).toBe('UTS Computer Science PhD applicants for 2027 entry');
    expect(en.roundName).toBe('Year-round applications (scholarships have separate closing dates)');
    expect(en.openingNote).toContain('accepted year-round');
    expect(en.deadlineText).toContain('No single application deadline');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });
  it('Monash 全年申请在英文页不残留中文', () => {
    const monash = {
      ...round,
      details: {
        ...round.details,
        university: 'Monash University',
        programme: 'Doctor of Philosophy (Faculty of Information Technology)',
        subject: '信息技术',
        studyMode: '全日制 3–4 年；兼读 6–8 年',
        intakeLabel: '2027 年全年（视导师名额）',
        applicantGroup: '2027 年入学的 Monash 信息技术博士申请者',
        roundName: '全年申请（需导师同意）',
        openingNote: 'Monash 官方课程页写明全年可申请，但需先取得导师同意与院系邀请。',
        deadlineText: '无统一课程截止；全年可申请，需先取得导师同意与院系邀请；奖学金另按 Monash 轮次',
      },
    } as MastersRound;
    const en = localizeMastersRound(monash, 'en').details;
    expect(en.studyMode).toBe('Full-time 3–4 years; part-time 6–8 years');
    expect(en.intakeLabel).toBe('Year-round 2027 (subject to supervisor availability)');
    expect(en.applicantGroup).toBe('Monash Information Technology PhD applicants for 2027 entry');
    expect(en.roundName).toBe('Year-round applications (supervisor agreement required)');
    expect(en.openingNote).toContain('supervisor agreement');
    expect(en.deadlineText).toContain('No single course deadline');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

  it('UWA 奖学金轮在英文页不残留中文', () => {
    const uwa = {
      ...round,
      details: {
        ...round.details,
        university: 'The University of Western Australia',
        programme: 'Doctor of Philosophy (Computer Science)',
        subject: '计算机科学',
        studyMode: '全日制 3–4 年；兼读 6–8 年',
        intakeLabel: '2027 年 2–3 月入学（国际生奖学金轮）',
        applicantGroup: '2027 年入学的 UWA 计算机科学博士国际生',
        roundName: '2027 International HDR Scholarship Round',
        eventType: 'scholarship',
        openingNote: 'UWA 2027 国际生奖学金轮于 2026-08-01 开放，2026-09-15 截止。',
        deadlineOn: '2026-09-15',
        deadlineText: '2026-09-15（2027 国际生奖学金轮，已截止）',
      },
    } as MastersRound;
    const en = localizeMastersRound(uwa, 'en').details;
    expect(en.university).toBe('The University of Western Australia');
    expect(en.programme).toBe('Doctor of Philosophy (Computer Science)');
    expect(en.studyMode).toBe('Full-time 3–4 years; part-time 6–8 years');
    expect(en.intakeLabel).toBe('February–March 2027 entry (international scholarship round)');
    expect(en.applicantGroup).toBe('International UWA Computer Science PhD applicants for 2027 entry');
    expect(en.openingNote).toContain('1 August 2026');
    expect(en.deadlineText).toContain('15 September 2026');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

  it('UWA 全年课程申请在英文页不残留中文', () => {
    const uwa = {
      ...round,
      details: {
        ...round.details,
        university: 'The University of Western Australia',
        programme: 'Doctor of Philosophy (Computer Science)',
        subject: '计算机科学',
        studyMode: '全日制 3–4 年；兼读 6–8 年',
        intakeLabel: '2027 年全年（12 月/1 月除外）',
        applicantGroup: '2027 年入学的 UWA 计算机科学博士国际生',
        roundName: '全年课程申请（12 月/1 月除外）',
        openingNote: 'UWA 官方课程页写明全年可提交课程申请，但 12 月和 1 月不能入学。',
        deadlineOn: null,
        deadlineStatus: 'unannounced',
        rolling: true,
        deadlineText: '无统一课程截止；全年可提交，12 月和 1 月不能入学；奖学金另按 UWA 轮次',
      },
    } as MastersRound;
    const en = localizeMastersRound(uwa, 'en').details;
    expect(en.intakeLabel).toBe('Year-round 2027 (excluding December and January)');
    expect(en.applicantGroup).toBe('International UWA Computer Science PhD applicants for 2027 entry');
    expect(en.roundName).toBe('Year-round course applications (excluding December and January)');
    expect(en.openingNote).toContain('December or January');
    expect(en.deadlineText).toContain('No single course deadline');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

  it('SUTD ISTD 九月入学在英文页不残留中文', () => {
    const sutd = {
      ...round,
      details: {
        ...round.details,
        university: 'Singapore University of Technology and Design',
        programme: 'Doctor of Philosophy (Information Systems Technology and Design)',
        subject: '信息系统',
        studyMode: '全日制 3–4 年；兼读 3–5 年',
        intakeLabel: '2027 年 9 月入学',
        applicantGroup: '2027 年 9 月入学的 SUTD ISTD 博士申请者',
        roundName: '2027 年 9 月入学申请',
        openingNote: 'SUTD 官方 application 页写明 2027 年 9 月入学申请于 2026-11-23 开放。',
        deadlineOn: '2027-03-31',
        deadlineText: '2027-03-31（2027 年 9 月入学申请截止）',
      },
    } as MastersRound;
    const en = localizeMastersRound(sutd, 'en').details;
    expect(en.studyMode).toBe('Full-time 3–4 years; part-time 3–5 years');
    expect(en.intakeLabel).toBe('September 2027 entry');
    expect(en.applicantGroup).toBe('SUTD ISTD PhD applicants for September 2027 entry');
    expect(en.roundName).toBe('September 2027 entry application');
    expect(en.openingNote).toContain('23 November 2026');
    expect(en.deadlineText).toContain('31 March 2027');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

  it('Melbourne DR-PHILEIT 奖学金轮次在英文页不残留中文', () => {
    const melbourne = {
      ...round,
      details: {
        ...round.details,
        university: 'The University of Melbourne',
        programme: 'Doctor of Philosophy - Engineering and IT',
        subject: '计算机与信息系统',
        studyMode: '全日制 4 年；兼读 8 年',
        intakeLabel: '2027 年 7–12 月入学',
        applicantGroup: '2027 年 7–12 月入学的 DR-PHILEIT 申请者（含 MRS / CIS PhD Scholarship）',
        roundName: '2027 奖学金轮次 3',
        openingNote: '官方 2027 奖学金轮次表只列截止日，未列开放日。',
        deadlineOn: '2027-01-17',
        deadlineText: '2027-01-17（2027 奖学金轮次 3；2027 年 7–12 月入学）',
      },
    } as MastersRound;
    const en = localizeMastersRound(melbourne, 'en').details;
    expect(en.studyMode).toBe('Full-time 4 years; part-time 8 years');
    expect(en.intakeLabel).toBe('July–December 2027 entry');
    expect(en.applicantGroup).toContain('July–December 2027 entry');
    expect(en.roundName).toBe('2027 scholarship round 3');
    expect(en.openingNote).toContain('closing dates only');
    expect(en.deadlineText).toContain('17 January 2027');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

  it('SMU Computer Science PhD 轮次在英文页不残留中文', () => {
    const smu = {
      ...round,
      details: {
        ...round.details,
        university: 'Singapore Management University',
        programme: 'PhD in Computer Science',
        subject: '计算机科学',
        studyMode: '全日制 3–5 年',
        intakeLabel: '2027 年 8 月入学',
        applicantGroup: '2027 年 8 月入学的 SMU PhD in Computer Science 申请者',
        roundName: '2027 年 8 月入学申请',
        openingNote: 'SMU SCIS Online Application 页：AY2027-28 Term 1 于 2026-08-01 开放。',
        deadlineOn: '2027-01-31',
        deadlineText: '2027-01-31（2027 年 8 月入学申请截止）',
      },
    } as MastersRound;
    const en = localizeMastersRound(smu, 'en').details;
    expect(en.studyMode).toBe('Full-time 3–5 years');
    expect(en.intakeLabel).toBe('August 2027 entry');
    expect(en.applicantGroup).toContain('August 2027 entry');
    expect(en.roundName).toBe('August 2027 entry application');
    expect(en.openingNote).toContain('1 August 2026');
    expect(en.deadlineText).toContain('31 January 2027');
    for (const value of [en.studyMode, en.intakeLabel, en.applicantGroup, en.roundName, en.openingNote, en.deadlineText]) {
      expect(value).not.toMatch(/[\u3400-\u9fff]/);
    }
  });

});
