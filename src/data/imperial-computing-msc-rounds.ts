import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';
const SOURCE = 'https://www.imperial.ac.uk/computing/prospective-students/pg/';

type RoundSeed = {
  programme: 'MSc in Artificial Intelligence' | 'MSc in Computing';
  round: number;
  opensOn: string;
  deadlineOn: string;
  deadlineAt: string;
  deadlineText: string;
  applicantGroup: string;
  openingState: 'open' | 'scheduled';
  openingNote: string;
  sourceNote: string;
};

const rows: RoundSeed[] = [
  {
    programme: 'MSc in Artificial Intelligence',
    round: 2,
    opensOn: '2026-09-30',
    deadlineOn: '2027-01-06',
    deadlineAt: '2027-01-06T23:59:00+00:00',
    deadlineText: '2027-01-06 23:59 英国时间（第 2 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'open',
    openingNote: 'Imperial 官方 staged admissions 页：第 2 轮 2026-09-30 开放、2027-01-06 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 2 轮截止 2027-01-06 23:59 UK，2027-03-03 前出决定。',
  },
  {
    programme: 'MSc in Artificial Intelligence',
    round: 3,
    opensOn: '2027-01-07',
    deadlineOn: '2027-03-10',
    deadlineAt: '2027-03-10T23:59:00+00:00',
    deadlineText: '2027-03-10 23:59 英国时间（第 3 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 3 轮 2027-01-07 开放、2027-03-10 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 3 轮截止 2027-03-10 23:59 UK，2027-05-05 前出决定。',
  },
  {
    programme: 'MSc in Artificial Intelligence',
    round: 4,
    opensOn: '2027-03-11',
    deadlineOn: '2027-04-28',
    deadlineAt: '2027-04-28T23:59:00+01:00',
    deadlineText: '2027-04-28 23:59 英国时间（第 4 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 4 轮 2027-03-11 开放、2027-04-28 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 4 轮截止 2027-04-28 23:59 UK，2027-07-01 前出决定。',
  },
  {
    programme: 'MSc in Artificial Intelligence',
    round: 5,
    opensOn: '2027-04-29',
    deadlineOn: '2027-06-16',
    deadlineAt: '2027-06-16T23:59:00+01:00',
    deadlineText: '2027-06-16 23:59 英国时间（第 5 轮，可选）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 5 轮为可选轮，2027-04-29 开放、2027-06-16 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 5 轮截止 2027-06-16 23:59 UK，2027-07-14 前出决定；不保证仍有名额。',
  },
  {
    programme: 'MSc in Artificial Intelligence',
    round: 6,
    opensOn: '2027-06-17',
    deadlineOn: '2027-08-18',
    deadlineAt: '2027-08-18T23:59:00+01:00',
    deadlineText: '2027-08-18 23:59 英国时间（第 6 轮，仅非签证国民）',
    applicantGroup: '仅 NON-visa nationals；2027 年 9 月入学',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 6 轮仅对非签证国民开放，2027-06-17 开放、2027-08-18 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 6 轮仅 NON-visa nationals，截止 2027-08-18 23:59 UK，2027-08-25 前出决定。',
  },
  {
    programme: 'MSc in Computing',
    round: 2,
    opensOn: '2026-09-30',
    deadlineOn: '2027-01-06',
    deadlineAt: '2027-01-06T23:59:00+00:00',
    deadlineText: '2027-01-06 23:59 英国时间（第 2 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'open',
    openingNote: 'Imperial 官方 staged admissions 页：第 2 轮 2026-09-30 开放、2027-01-06 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 2 轮截止 2027-01-06 23:59 UK，2027-03-03 前出决定。',
  },
  {
    programme: 'MSc in Computing',
    round: 3,
    opensOn: '2027-01-07',
    deadlineOn: '2027-03-10',
    deadlineAt: '2027-03-10T23:59:00+00:00',
    deadlineText: '2027-03-10 23:59 英国时间（第 3 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 3 轮 2027-01-07 开放、2027-03-10 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 3 轮截止 2027-03-10 23:59 UK，2027-05-05 前出决定。',
  },
  {
    programme: 'MSc in Computing',
    round: 4,
    opensOn: '2027-03-11',
    deadlineOn: '2027-04-28',
    deadlineAt: '2027-04-28T23:59:00+01:00',
    deadlineText: '2027-04-28 23:59 英国时间（第 4 轮）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 4 轮 2027-03-11 开放、2027-04-28 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 4 轮截止 2027-04-28 23:59 UK，2027-07-01 前出决定。',
  },
  {
    programme: 'MSc in Computing',
    round: 5,
    opensOn: '2027-04-29',
    deadlineOn: '2027-06-16',
    deadlineAt: '2027-06-16T23:59:00+01:00',
    deadlineText: '2027-06-16 23:59 英国时间（第 5 轮，可选）',
    applicantGroup: '2027 年 9 月入学；非商学院课程申请者',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 5 轮为可选轮，2027-04-29 开放、2027-06-16 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 5 轮截止 2027-06-16 23:59 UK，2027-07-14 前出决定；不保证仍有名额。',
  },
  {
    programme: 'MSc in Computing',
    round: 6,
    opensOn: '2027-06-17',
    deadlineOn: '2027-08-18',
    deadlineAt: '2027-08-18T23:59:00+01:00',
    deadlineText: '2027-08-18 23:59 英国时间（第 6 轮，仅非签证国民）',
    applicantGroup: '仅 NON-visa nationals；2027 年 9 月入学',
    openingState: 'scheduled',
    openingNote: 'Imperial 官方 staged admissions 页：第 6 轮仅对非签证国民开放，2027-06-17 开放、2027-08-18 截止。',
    sourceNote: 'Imperial 计算机系 2027 硕士 staged admissions：第 6 轮仅 NON-visa nationals，截止 2027-08-18 23:59 UK，2027-08-25 前出决定。',
  },
];

export const imperialComputingMscRounds: MastersRoundInput[] = rows.map(row => ({
  id: `imperial-${row.programme === 'MSc in Computing' ? 'msc-computing' : 'msc-ai'}-2027-round-${row.round}`,
  intakeYear: 2027,
  region: 'uk',
  details: {
    university: 'Imperial College London',
    programme: row.programme,
    subject: row.programme === 'MSc in Computing' ? '计算机科学' : '人工智能',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    intakeLabel: '2027 年 9 月入学',
    applicantGroup: row.applicantGroup,
    roundName: `第 ${row.round} 轮`,
    eventType: 'application',
    opensOn: row.opensOn,
    openingNote: row.openingNote,
    openingState: row.openingState,
    deadlineStatus: 'confirmed',
    deadlineOn: row.deadlineOn,
    deadlineAt: row.deadlineAt,
    deadlineTimeZone: 'Europe/London',
    deadlineText: row.deadlineText,
    rolling: false,
    mayCloseEarly: true,
    officialUrl: SOURCE,
    sourceNote: `${row.sourceNote} 官方统一规则：按英国时间 23:59 截止；建议在前 4 轮内申请。`,
  },
  status: 'published',
  verifiedOn: VERIFIED_ON,
}));
