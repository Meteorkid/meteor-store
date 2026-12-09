import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Exeter / Liverpool 计算机 PhD 的 2027/28 节点。
 *
 * Exeter 对 2027 年 9 月国际生有明确的 6 月 30 日截止；Liverpool 则是全年滚动。
 */
export const ukCsPhdRounds6: MastersRoundInput[] = [
  {
    id: 'exeter-cs-phd-2027-september',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Exeter',
      programme: 'MPhil/PhD Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制最长 4 年；可兼读',
      intakeLabel: '2027/28 学年（2027 年 9 月入学）',
      applicantGroup: '2027/28 Computer Science PhD 国际申请者',
      roundName: '2027 年 9 月国际生轮',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Exeter 官方研究学位页已开放 2027/28 申请，9 月、1 月、4 月均有入学点。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-06-30',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027 年 9 月入学国际生截止 2027-06-30；英国生 2027-07-31',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.exeter.ac.uk/study/pg-research/degrees/computerscience/',
      sourceNote:
        'Exeter 官方研究学位页：2027 年 9 月入学国际申请者截止 6 月 30 日，英国申请者截止 7 月 31 日；截止后至 10 月 1 日前的申请转入 1 月入学考虑。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'liverpool-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Liverpool',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 2–4 年（兼读 4–6 年）',
      intakeLabel: '2027/28 学年（全年可入学）',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 全年滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Liverpool 官方课程页标注 Apply by: Year round、Start date: Year round。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '无申请截止，全年可申请、全年可入学',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.liverpool.ac.uk/courses/2027/computer-science-phd',
      sourceNote:
        'Liverpool 2027 入学官方课程页：Apply by 与 Start date 均写 Year round；未设统一截止。申请前需先确定潜在导师并准备研究提案。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
