import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-08';

type RoundSeed = {
  id: string;
  university: string;
  programme: string;
  studyMode: string;
  roundName: string;
  opensOn?: string | null;
  openingNote?: string;
  openingState?: 'unknown' | 'scheduled' | 'open' | 'closed';
  deadlineOn: string;
  deadlineAt?: string;
  deadlineText: string;
  rolling: boolean;
  mayCloseEarly: boolean;
  officialUrl: string;
  sourceNote: string;
};

const rows: RoundSeed[] = [
  {
    id: 'hku-mfin-2027-early',
    university: '香港大学',
    programme: 'Master of Finance',
    studyMode: '全日制 2 年',
    roundName: '提前批',
    deadlineOn: '2026-07-24',
    deadlineAt: '2026-07-24T12:00:00+08:00',
    deadlineText: '2026-07-24 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-finance-hkubs',
    sourceNote: '港大 Master of Finance 官方项目页：2027 intake 提前批 2026-07-24 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mfin-2027-round-1',
    university: '香港大学',
    programme: 'Master of Finance',
    studyMode: '全日制 2 年',
    roundName: '第 1 轮',
    deadlineOn: '2026-09-28',
    deadlineAt: '2026-09-28T12:00:00+08:00',
    deadlineText: '2026-09-28 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-finance-hkubs',
    sourceNote: '港大 Master of Finance 官方项目页：2027 intake 第 1 轮 2026-09-28 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mfin-2027-round-2',
    university: '香港大学',
    programme: 'Master of Finance',
    studyMode: '全日制 2 年',
    roundName: '第 2 轮',
    deadlineOn: '2026-12-04',
    deadlineAt: '2026-12-04T12:00:00+08:00',
    deadlineText: '2026-12-04 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-finance-hkubs',
    sourceNote: '港大 Master of Finance 官方项目页：2027 intake 第 2 轮 2026-12-04 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'cuhk-mscfin-2027-final',
    university: '香港中文大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '全日制最终轮',
    deadlineOn: '2027-03-31',
    deadlineText: '2027-03-31（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/mscfin/admissions/',
    sourceNote: '中大 MSc Finance 官方 2027/28 招生页（live）：全日制截止 2027-03-31，滚动审理至额满；未使用旧早轮日期。',
  },
  {
    id: 'hkust-mscfin-2027-priority',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '商学院优先轮',
    opensOn: '2026-07-02',
    openingNote: '港科大商学院 2027/28 优先轮 2026-07-02 10:00 开放。',
    openingState: 'closed',
    deadlineOn: '2026-08-15',
    deadlineText: '2026-08-15（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://msc.hkust.edu.hk/priority-application',
    sourceNote: '港科大商学院官方优先轮页：2027-2028 优先轮 2026-07-02 10:00 至 2026-08-15；已截止。',
  },
  {
    id: 'hkust-mscfin-2027-phase-1',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '第一轮',
    deadlineOn: '2026-10-11',
    deadlineText: '2026-10-11（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://mfin.hkust.edu.hk/admissions/application-schedule-procedures',
    sourceNote: '港科大 MSc Finance 官方招生页：2027/28 全日制第一轮 2026-10-11；官方只给日期。',
  },
  {
    id: 'hkust-mscfin-2027-phase-2',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '第二轮',
    deadlineOn: '2026-11-29',
    deadlineText: '2026-11-29（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://mfin.hkust.edu.hk/admissions/application-schedule-procedures',
    sourceNote: '港科大 MSc Finance 官方招生页：2027/28 全日制第二轮 2026-11-29；官方只给日期。',
  },
  {
    id: 'hkust-mscfin-2027-phase-3',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '第三轮',
    deadlineOn: '2027-01-10',
    deadlineText: '2027-01-10（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://mfin.hkust.edu.hk/admissions/application-schedule-procedures',
    sourceNote: '港科大 MSc Finance 官方招生页：2027/28 全日制第三轮 2027-01-10；官方只给日期。',
  },
  {
    id: 'hkust-mscfin-2027-phase-4',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    studyMode: '全日制 1 年',
    roundName: '第四轮',
    deadlineOn: '2027-02-28',
    deadlineText: '2027-02-28（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://mfin.hkust.edu.hk/admissions/application-schedule-procedures',
    sourceNote: '港科大 MSc Finance 官方招生页：2027/28 全日制第四轮 2027-02-28；官方只给日期。',
  },
];

export const hongKongFinanceRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'hong-kong',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: '金融',
    studyType: 'taught',
    studyMode: row.studyMode,
    intakeLabel: '2027/28 秋季',
    applicantGroup: '2027/28 入学申请者，含非本地申请者',
    roundName: row.roundName,
    eventType: 'application',
    opensOn: row.opensOn ?? null,
    openingNote: row.openingNote ?? '官方页面未公布该轮具体开放日，仅列申请截止。',
    openingState: row.openingState ?? 'unknown',
    deadlineStatus: 'confirmed',
    deadlineOn: row.deadlineOn,
    deadlineAt: row.deadlineAt ?? null,
    deadlineTimeZone: 'Asia/Hong_Kong',
    deadlineText: row.deadlineText,
    rolling: row.rolling,
    mayCloseEarly: row.mayCloseEarly,
    officialUrl: row.officialUrl,
    sourceNote: row.sourceNote,
  },
}));
