import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';
const TIME_ZONE = 'Europe/London';

type RoundSeed = {
  id: string;
  university: string;
  programme: string;
  subject: string;
  studyMode: string;
  studyType: 'taught' | 'research';
  roundName: string;
  applicantGroup: string;
  deadlineText: string;
  officialUrl: string;
  sourceNote: string;
};

const rows: RoundSeed[] = [
  {
    id: 'lse-mscsea-2027-rolling',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Management, Strategy and Economic Analysis',
    subject: '管理学',
    studyMode: '全日制 12 个月',
    studyType: 'taught',
    roundName: '滚动录取',
    applicantGroup: '2027/28 入学申请者',
    deadlineText: '官网无固定截止，滚动至满；奖学金截止 2027-04-22',
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-management-strategy-and-economic-analysis',
    sourceNote:
      'LSE MSc Management, Strategy and Economic Analysis 2027/28 官方项目页：无固定截止，滚动录取至满；需要奖学金考虑者须在 2027-04-22 前提交申请及全部材料。',
  },
  {
    id: 'lse-mscaf-2027-rolling',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Accounting and Finance',
    subject: '会计学',
    studyMode: '全日制 10 个月',
    studyType: 'taught',
    roundName: '滚动录取',
    applicantGroup: '2027/28 入学申请者',
    deadlineText: '官网无固定截止，滚动至满；奖学金截止 2027-04-22',
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-accounting-and-finance',
    sourceNote:
      'LSE MSc Accounting and Finance 2027/28 官方项目页：无固定截止，滚动录取至满；需要奖学金考虑者须在 2027-04-22 前提交申请及全部材料。',
  },
];

export const lseManagementAccountingRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'uk',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: row.subject,
    studyType: row.studyType,
    studyMode: row.studyMode,
    intakeLabel: '2027/28 秋季',
    applicantGroup: row.applicantGroup,
    roundName: row.roundName,
    eventType: 'application',
    opensOn: null,
    openingNote: 'LSE 2027/28 项目页当前开放 Home/Overseas full-time 申请。',
    openingState: 'open',
    deadlineStatus: 'unannounced',
    deadlineOn: null,
    deadlineAt: null,
    deadlineTimeZone: null,
    deadlineText: row.deadlineText,
    rolling: true,
    mayCloseEarly: true,
    officialUrl: row.officialUrl,
    sourceNote: row.sourceNote,
  },
}));
