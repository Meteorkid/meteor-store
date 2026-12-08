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
    id: 'hku-mecon-2027-early',
    university: '香港大学',
    programme: 'Master of Economics',
    studyMode: '全日制 2 年',
    roundName: '提前批',
    deadlineOn: '2026-07-24',
    deadlineAt: '2026-07-24T12:00:00+08:00',
    deadlineText: '2026-07-24 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
    sourceNote: '港大 Master of Economics 官方项目页：2027 intake 提前批 2026-07-24 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mecon-2027-round-1',
    university: '香港大学',
    programme: 'Master of Economics',
    studyMode: '全日制 2 年',
    roundName: '第 1 轮',
    deadlineOn: '2026-09-28',
    deadlineAt: '2026-09-28T12:00:00+08:00',
    deadlineText: '2026-09-28 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
    sourceNote: '港大 Master of Economics 官方项目页：2027 intake 第 1 轮 2026-09-28 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mecon-2027-round-2',
    university: '香港大学',
    programme: 'Master of Economics',
    studyMode: '全日制 2 年',
    roundName: '第 2 轮',
    deadlineOn: '2026-12-04',
    deadlineAt: '2026-12-04T12:00:00+08:00',
    deadlineText: '2026-12-04 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
    sourceNote: '港大 Master of Economics 官方项目页：2027 intake 第 2 轮 2026-12-04 12:00 HKT；已在 2026-12-08 截止。',
  },
  {
    id: 'hku-mecon-2027-round-3',
    university: '香港大学',
    programme: 'Master of Economics',
    studyMode: '全日制 2 年',
    roundName: '第 3 轮',
    deadlineOn: '2027-02-26',
    deadlineAt: '2027-02-26T12:00:00+08:00',
    deadlineText: '2027-02-26 12:00 香港时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
    sourceNote: '港大 Master of Economics 官方项目页：2027 intake 第 3 轮 2027-02-26 12:00 HKT。',
  },
  {
    id: 'cuhk-mscecon-2027-round-1',
    university: '香港中文大学',
    programme: 'MSc in Economics',
    studyMode: '全日制 1 年',
    roundName: '第 1 轮',
    opensOn: '2026-09-01',
    openingNote: '中大经济系官方招生页明确 2026-09-01 开放申请。',
    openingState: 'open',
    deadlineOn: '2026-10-12',
    deadlineText: '2026-10-12（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://admission.econ.cuhk.edu.hk/pg/master-economics/',
    sourceNote: '中大 MSc Economics 官方 2027/28 招生页：2026-09-01 开放，第 1 轮 2026-10-12；滚动审理至额满。',
  },
  {
    id: 'cuhk-mscecon-2027-round-2',
    university: '香港中文大学',
    programme: 'MSc in Economics',
    studyMode: '全日制 1 年',
    roundName: '第 2 轮',
    opensOn: '2026-09-01',
    openingNote: '中大经济系官方招生页明确 2026-09-01 开放申请。',
    openingState: 'open',
    deadlineOn: '2026-12-14',
    deadlineText: '2026-12-14（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://admission.econ.cuhk.edu.hk/pg/master-economics/',
    sourceNote: '中大 MSc Economics 官方 2027/28 招生页：第 2 轮 2026-12-14；滚动审理至额满。',
  },
  {
    id: 'cuhk-mscecon-2027-round-3',
    university: '香港中文大学',
    programme: 'MSc in Economics',
    studyMode: '全日制 1 年',
    roundName: '第 3 轮',
    opensOn: '2026-09-01',
    openingNote: '中大经济系官方招生页明确 2026-09-01 开放申请。',
    openingState: 'open',
    deadlineOn: '2027-02-22',
    deadlineText: '2027-02-22（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://admission.econ.cuhk.edu.hk/pg/master-economics/',
    sourceNote: '中大 MSc Economics 官方 2027/28 招生页：第 3 轮 2027-02-22；滚动审理至额满。',
  },
  {
    id: 'hkust-mscecon-2027-priority',
    university: '香港科技大学',
    programme: 'MSc in Economics',
    studyMode: '全日制 1 年',
    roundName: '商学院优先轮',
    opensOn: '2026-07-02',
    openingNote: '港科大商学院 2027/28 优先轮 2026-07-02 开放。',
    openingState: 'closed',
    deadlineOn: '2026-08-15',
    deadlineText: '2026-08-15（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-econ',
    sourceNote: '港科大 MSc Economics 官方 2027/28 课程页：商学院优先轮 2026-07-02 至 2026-08-15；已截止。',
  },
  {
    id: 'hkust-mscecon-2027-final',
    university: '香港科技大学',
    programme: 'MSc in Economics',
    studyMode: '全日制 1 年',
    roundName: '最终轮',
    deadlineOn: '2027-02-15',
    deadlineText: '2027-02-15（官方仅列日期，香港时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-econ',
    sourceNote: '港科大 MSc Economics 官方 2027/28 课程页：非本地与本地全日制截止均为 2027-02-15；滚动审理。',
  },
];

export const hongKongEconomicsRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'hong-kong',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: '经济学',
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
