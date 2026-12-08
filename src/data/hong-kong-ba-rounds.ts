import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * 香港三校商业分析 2027/28 轮次中尚未入库的部分。
 *
 * 港大 R2（2026-12-04）与港科大最终轮（2027-02-28）已在既有 seeds 中，
 * 这里只补早轮/前序轮次与中大两条，避免重复 ID 或覆盖既有记录。
 */
const VERIFIED_ON = '2026-12-08';

type RoundSeed = {
  id: string;
  university: string;
  programme: string;
  studyMode: string;
  roundName: string;
  applicantGroup: string;
  deadlineOn: string;
  deadlineAt?: string | null;
  deadlineText: string;
  officialUrl: string;
  sourceNote: string;
};

const rows: RoundSeed[] = [
  {
    id: 'hku-mscba-2027-early',
    university: '香港大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 2 年',
    roundName: '提前批',
    applicantGroup: '2027 intake 申请者，含非本地申请者',
    deadlineOn: '2026-07-24',
    deadlineAt: '2026-07-24T12:00:00+08:00',
    deadlineText: '2026-07-24 12:00 香港时间',
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-science-in-business-analytics-hkubs',
    sourceNote: '港大 MSc BA 官方项目页：2027 intake 提前批 2026-07-24 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mscba-2027-round-1',
    university: '香港大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 2 年',
    roundName: '第 1 轮',
    applicantGroup: '2027 intake 申请者，含非本地申请者',
    deadlineOn: '2026-09-28',
    deadlineAt: '2026-09-28T12:00:00+08:00',
    deadlineText: '2026-09-28 12:00 香港时间',
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-science-in-business-analytics-hkubs',
    sourceNote: '港大 MSc BA 官方项目页：2027 intake 第 1 轮 2026-09-28 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hkust-mscba-2027-phase-1',
    university: '香港科技大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 1 年',
    roundName: '第一轮',
    applicantGroup: '全日制 MSc BA 申请者，含非本地申请者',
    deadlineOn: '2026-10-11',
    deadlineText: '2026-10-11（官方仅列日期，香港时间）',
    officialUrl: 'https://msba.hkust.edu.hk/admission/application-schedule-procedures',
    sourceNote: '港科大 MSc BA 官方招生页：2027/28 全日制第一轮 2026-10-11；官方只给日期，未补时刻。',
  },
  {
    id: 'hkust-mscba-2027-phase-2',
    university: '香港科技大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 1 年',
    roundName: '第二轮',
    applicantGroup: '全日制 MSc BA 申请者，含非本地申请者',
    deadlineOn: '2026-11-29',
    deadlineText: '2026-11-29（官方仅列日期，香港时间）',
    officialUrl: 'https://msba.hkust.edu.hk/admission/application-schedule-procedures',
    sourceNote: '港科大 MSc BA 官方招生页：2027/28 全日制第二轮 2026-11-29；官方只给日期，未补时刻。',
  },
  {
    id: 'hkust-mscba-2027-phase-3',
    university: '香港科技大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 1 年',
    roundName: '第三轮',
    applicantGroup: '全日制 MSc BA 申请者，含非本地申请者',
    deadlineOn: '2027-01-10',
    deadlineText: '2027-01-10（官方仅列日期，香港时间）',
    officialUrl: 'https://msba.hkust.edu.hk/admission/application-schedule-procedures',
    sourceNote: '港科大 MSc BA 官方招生页：2027/28 全日制第三轮 2027-01-10；官方只给日期，未补时刻。',
  },
  {
    id: 'cuhk-mscba-2027-early',
    university: '香港中文大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 1 年',
    roundName: '提前批',
    applicantGroup: '2027/28 入学申请者，含非本地申请者',
    deadlineOn: '2026-07-31',
    deadlineText: '2026-07-31（官方仅列日期，香港时间）',
    officialUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/mscba/',
    sourceNote: '中大 MSc BA 官方项目页：2027-28 提前批 2026-07-31；官方只给日期，未补时刻。',
  },
  {
    id: 'cuhk-mscba-2027-main',
    university: '香港中文大学',
    programme: 'MSc in Business Analytics',
    studyMode: '全日制 1 年',
    roundName: '主轮',
    applicantGroup: '2027/28 入学申请者，含非本地申请者',
    deadlineOn: '2027-03-31',
    deadlineText: '2027-03-31（官方仅列日期，香港时间）',
    officialUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/mscba/',
    sourceNote: '中大 MSc BA 官方项目页：2027-28 全日制截止 2027-03-31；滚动审理，额满可能提前关闭。',
  },
];

export const hongKongBaRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'hong-kong',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: '商业分析',
    studyType: 'taught',
    studyMode: row.studyMode,
    intakeLabel: '2027/28 秋季',
    applicantGroup: row.applicantGroup,
    roundName: row.roundName,
    eventType: 'application',
    opensOn: null,
    openingNote: '官方页面未公布具体开放日，仅列申请截止。',
    openingState: 'unknown',
    deadlineStatus: 'confirmed',
    deadlineOn: row.deadlineOn,
    deadlineAt: row.deadlineAt ?? null,
    deadlineTimeZone: 'Asia/Hong_Kong',
    deadlineText: row.deadlineText,
    rolling: row.id.startsWith('cuhk-') || row.id.startsWith('hkust-'),
    mayCloseEarly: row.id.startsWith('cuhk-') || row.id.startsWith('hkust-'),
    officialUrl: row.officialUrl,
    sourceNote: row.sourceNote,
  },
}));
