import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-11';

/**
 * SUTD 信息系统技术与设计博士的 2027 年 9 月入学申请。
 *
 * 官方 application 页明确 2026-11-23 开放、2027-03-31 截止；
 * 另一个 1 月入学轮次本轮没有同一份 2027 日期，不补造。
 */
export const sutdIstdPhdRounds: MastersRoundInput[] = [
  {
    id: 'sutd-istd-phd-2027-sep',
    intakeYear: 2027,
    region: 'singapore',
    details: {
      university: 'Singapore University of Technology and Design',
      programme: 'Doctor of Philosophy (Information Systems Technology and Design)',
      subject: '信息系统',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 3–5 年',
      intakeLabel: '2027 年 9 月入学',
      applicantGroup: '2027 年 9 月入学的 SUTD ISTD 博士申请者',
      roundName: '2027 年 9 月入学申请',
      eventType: 'application',
      opensOn: '2026-11-23',
      openingNote: 'SUTD 官方 application 页写明 2027 年 9 月入学申请于 2026-11-23 开放。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-03-31',
      deadlineAt: null,
      deadlineTimeZone: 'Asia/Singapore',
      deadlineText: '2027-03-31（2027 年 9 月入学申请截止）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.sutd.edu.sg/programme-listing/sutd-phd-programme/application/',
      sourceNote:
        'SUTD PhD Programme Application 页：每年 1 月与 9 月两次入学；2027 年 9 月入学申请于 2026-11-23 开放、2027-03-31 截止；申请费 S$21.80；非英语授课背景需在截止后 2 周内补交 IELTS/TOEFL。ISTD 官方申请页另列 3,000 字 Statement of Objectives、3 位学术推荐人、GRE 不强制但建议。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
