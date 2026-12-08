import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * UCL MSc Artificial Intelligence and Data Engineering 2027/28 申请窗口。
 *
 * 官方同一项目页给出两个互斥的申请者窗口，不是先后两轮：
 * - 需要签证者：2026-10-19 至 2027-03-22 17:00 UK；
 * - 不需要签证者：2026-10-19 至 2027-08-27 17:00 UK。
 * 两条都保留，方便中国学生直接看到自己适用的截止；不合并成一条。
 */
const VERIFIED_ON = '2026-12-08';
const OFFICIAL_URL = 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/artificial-intelligence-and-data-engineering-msc';

export const uclMastersRounds: MastersRoundInput[] = [
  {
    id: 'ucl-aide-2027-visa',
    intakeYear: 2027,
    region: 'uk',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: 'University College London',
      programme: 'MSc in Artificial Intelligence and Data Engineering',
      subject: '人工智能',
      studyType: 'taught',
      studyMode: '全日制 1 年',
      intakeLabel: '2027/28 秋季（2027 年 9 月）',
      applicantGroup: '需要学生签证的申请者（含中国学生）',
      roundName: '签证申请者窗口',
      eventType: 'application',
      opensOn: '2026-10-19',
      openingNote: 'UCL 官方 2027/28 课程页标注申请状态 Open。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-03-22',
      deadlineAt: '2027-03-22T17:00:00+00:00',
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-03-22 17:00 UK 时间（需签证申请者）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote: 'UCL 2027/28 官方课程页：需要签证的申请者申请窗口为 2026-10-19 至 2027-03-22 17:00 UK；官方明确逾期不予考虑。',
    },
  },
  {
    id: 'ucl-aide-2027-non-visa',
    intakeYear: 2027,
    region: 'uk',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: 'University College London',
      programme: 'MSc in Artificial Intelligence and Data Engineering',
      subject: '人工智能',
      studyType: 'taught',
      studyMode: '全日制 1 年',
      intakeLabel: '2027/28 秋季（2027 年 9 月）',
      applicantGroup: '不需要学生签证的申请者',
      roundName: '非签证申请者窗口',
      eventType: 'application',
      opensOn: '2026-10-19',
      openingNote: 'UCL 官方 2027/28 课程页标注申请状态 Open。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-08-27',
      deadlineAt: '2027-08-27T17:00:00+01:00',
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-08-27 17:00 UK 时间（不需签证申请者）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote: 'UCL 2027/28 官方课程页：不需要签证的申请者申请窗口为 2026-10-19 至 2027-08-27 17:00 UK；官方明确逾期不予考虑。',
    },
  },
];
