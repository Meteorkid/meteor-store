import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-11';

/**
 * SMU 计算机科学博士的 2027 年 8 月入学申请。
 *
 * 官方 Online Application 页明确 AY2027-28 Term 1 申请期为
 * 2026-08-01 至 2027-01-31；不把 2026 年 8 月入学的旧轮次套进来。
 */
export const smuComputerSciencePhdRounds: MastersRoundInput[] = [
  {
    id: 'smu-cs-phd-2027-aug',
    intakeYear: 2027,
    region: 'singapore',
    details: {
      university: 'Singapore Management University',
      programme: 'PhD in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–5 年',
      intakeLabel: '2027 年 8 月入学',
      applicantGroup: '2027 年 8 月入学的 SMU PhD in Computer Science 申请者',
      roundName: '2027 年 8 月入学申请',
      eventType: 'application',
      opensOn: '2026-08-01',
      openingNote: 'SMU SCIS Online Application 页：AY2027-28 Term 1 于 2026-08-01 开放。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-31',
      deadlineAt: null,
      deadlineTimeZone: 'Asia/Singapore',
      deadlineText: '2027-01-31（2027 年 8 月入学申请截止）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://computing.smu.edu.sg/phd/online-application',
      sourceNote:
        'SMU SCIS Online Application 页：AY2027-28 Term 1（August 2027）申请期 2026-08-01 至 2027-01-31；提前申请可能获 early offer；材料不齐或申请费未付会被拒。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
