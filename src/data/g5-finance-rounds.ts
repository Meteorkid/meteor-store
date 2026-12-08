import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-08';
const TIME_ZONE = 'Europe/London';

type RoundSeed = {
  id: string;
  university: string;
  programme: string;
  studyMode: string;
  roundName: string;
  applicantGroup: string;
  deadlineOn: string | null;
  deadlineAt?: string;
  deadlineStatus?: 'confirmed' | 'unannounced';
  openingState?: 'unknown' | 'scheduled' | 'open' | 'closed';
  openingNote?: string;
  deadlineText: string;
  rolling: boolean;
  mayCloseEarly: boolean;
  officialUrl: string;
  sourceNote: string;
};

const rows: RoundSeed[] = [
  {
    id: 'cambridge-mfin-2027-final',
    university: 'University of Cambridge',
    programme: 'Master of Finance',
    studyMode: '全日制 1 年',
    roundName: '最终截止',
    applicantGroup: '2027 年 9 月入学申请者',
    openingState: 'open',
    openingNote: '剑桥 Judge Business School 官方 apply 页明确 2027 entry 申请当前开放。',
    deadlineOn: '2027-05-31',
    deadlineText: '2027-05-31（官网仅列日期，英国时间）',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://www.jbs.cam.ac.uk/masters-degrees/master-of-finance/apply/',
    sourceNote:
      '剑桥 Judge Business School Master of Finance 官方 apply 页：2027 entry 滚动审理，最终截止 2027-05-31；官方未列多轮日期。',
  },
  {
    id: 'imperial-mscfin-2027-round-1',
    university: 'Imperial College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '第 1 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 MSc Finance 2027 intake 申请已开放。',
    deadlineOn: '2026-09-29',
    deadlineAt: '2026-09-29T23:59:00+01:00',
    deadlineText: '2026-09-29 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/admissions/',
    sourceNote:
      '帝国理工商学院 MSc Finance 官方 admissions 页：2027 entry 第 1 轮 2026-09-29 23:59 UK；已在 2026-12-08 截止。',
  },
  {
    id: 'imperial-mscfin-2027-round-2',
    university: 'Imperial College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '第 2 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 MSc Finance 2027 intake 申请已开放。',
    deadlineOn: '2027-01-06',
    deadlineAt: '2027-01-06T23:59:00+00:00',
    deadlineText: '2027-01-06 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/admissions/',
    sourceNote:
      '帝国理工商学院 MSc Finance 官方 admissions 页：2027 entry 第 2 轮 2027-01-06 23:59 UK。',
  },
  {
    id: 'imperial-mscfin-2027-round-3',
    university: 'Imperial College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '第 3 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 MSc Finance 2027 intake 申请已开放。',
    deadlineOn: '2027-03-10',
    deadlineAt: '2027-03-10T23:59:00+00:00',
    deadlineText: '2027-03-10 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/admissions/',
    sourceNote:
      '帝国理工商学院 MSc Finance 官方 admissions 页：2027 entry 第 3 轮 2027-03-10 23:59 UK。',
  },
  {
    id: 'imperial-mscfin-2027-round-4',
    university: 'Imperial College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '第 4 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 MSc Finance 2027 intake 申请已开放。',
    deadlineOn: '2027-04-28',
    deadlineAt: '2027-04-28T23:59:00+01:00',
    deadlineText: '2027-04-28 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/admissions/',
    sourceNote:
      '帝国理工商学院 MSc Finance 官方 admissions 页：2027 entry 第 4 轮 2027-04-28 23:59 UK；官方注明视名额情况可能提前关闭。',
  },
  {
    id: 'lse-mscfin-2027-rolling',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '滚动录取',
    applicantGroup: '2027/28 入学申请者',
    openingState: 'open',
    openingNote: 'LSE 官方项目页 2027/28 Key information 标注 Open。',
    deadlineOn: null,
    deadlineStatus: 'unannounced',
    deadlineText: '官网无固定截止，滚动至满；奖学金截止 2027-04-22',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-finance-full-time',
    sourceNote:
      'LSE MSc Finance (full-time) 2027/28 官方项目页明确写 None – rolling admissions，无固定截止；奖学金申请截止 2027-04-22。该条不是日期轮次，只用于在页面标明“滚动录取”。',
  },
  {
    id: 'ucl-mscfin-2027-visa',
    university: 'University College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '需要签证申请人截止',
    applicantGroup: '需要学生签证的 2027/28 入学申请者',
    deadlineOn: '2027-06-25',
    deadlineAt: '2027-06-25T17:00:00+01:00',
    deadlineText: '2027-06-25 17:00 英国时间',
    rolling: false,
    mayCloseEarly: true,
    officialUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/finance-msc',
    sourceNote:
      'UCL Finance MSc 2027/28 官方项目页：需要签证的申请人截止 2027-06-25 17:00 UK；官方注明额满可提前关闭。',
  },
  {
    id: 'ucl-mscfin-2027-non-visa',
    university: 'University College London',
    programme: 'MSc Finance',
    studyMode: '全日制 1 年',
    roundName: '不需要签证申请人截止',
    applicantGroup: '不需要学生签证的 2027/28 入学申请者',
    deadlineOn: '2027-08-27',
    deadlineAt: '2027-08-27T17:00:00+01:00',
    deadlineText: '2027-08-27 17:00 英国时间',
    rolling: false,
    mayCloseEarly: true,
    officialUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/finance-msc',
    sourceNote:
      'UCL Finance MSc 2027/28 官方项目页：不需要签证的申请人截止 2027-08-27 17:00 UK；官方注明额满可提前关闭。',
  },
];

export const g5FinanceRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'uk',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: '金融',
    studyType: 'taught',
    studyMode: row.studyMode,
    intakeLabel: '2027/28 秋季',
    applicantGroup: row.applicantGroup,
    roundName: row.roundName,
    eventType: 'application',
    opensOn: null,
    openingNote: row.openingNote ?? '官方页面未公布该轮具体开放日，仅列申请截止。',
    openingState: row.openingState ?? 'unknown',
    deadlineStatus: row.deadlineStatus ?? 'confirmed',
    deadlineOn: row.deadlineOn,
    deadlineAt: row.deadlineAt ?? null,
    deadlineTimeZone: row.deadlineOn ? TIME_ZONE : null,
    deadlineText: row.deadlineText,
    rolling: row.rolling,
    mayCloseEarly: row.mayCloseEarly,
    officialUrl: row.officialUrl,
    sourceNote: row.sourceNote,
  },
}));
