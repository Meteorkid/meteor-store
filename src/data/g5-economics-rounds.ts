import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-08';
const TIME_ZONE = 'Europe/London';

type RoundSeed = {
  id: string;
  university: string;
  programme: string;
  studyMode: string;
  studyType: 'taught' | 'research';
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
    id: 'oxford-mphil-econ-2027-scholarship',
    university: 'University of Oxford',
    programme: 'MPhil in Economics',
    studyMode: '全日制 2 年',
    studyType: 'research',
    roundName: '奖学金轮',
    applicantGroup: '希望获得牛津奖学金考虑的 2027 申请者',
    openingState: 'open',
    openingNote: '牛津官方 2027-28 课程页已列出申请轮次，默认当前开放。',
    deadlineOn: '2027-01-26',
    deadlineAt: '2027-01-26T12:00:00+00:00',
    deadlineText: '2027-01-26 12:00 英国时间（奖学金轮）',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/mphil-economics',
    sourceNote:
      '牛津 MPhil in Economics 2027-28 官方课程页：奖学金轮截止 2027-01-26 12:00 UK；最终轮 2027-03-02 12:00 UK。',
  },
  {
    id: 'oxford-mphil-econ-2027-final',
    university: 'University of Oxford',
    programme: 'MPhil in Economics',
    studyMode: '全日制 2 年',
    studyType: 'research',
    roundName: '最终轮',
    applicantGroup: '2027 年 9 月入学申请者',
    openingState: 'open',
    openingNote: '牛津官方 2027-28 课程页已列出申请轮次，默认当前开放。',
    deadlineOn: '2027-03-02',
    deadlineAt: '2027-03-02T12:00:00+00:00',
    deadlineText: '2027-03-02 12:00 英国时间（最终轮）',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/mphil-economics',
    sourceNote:
      '牛津 MPhil in Economics 2027-28 官方课程页：最终轮截止 2027-03-02 12:00 UK；2027-09-27 开学。',
  },
  {
    id: 'cambridge-mphil-econ-2027-final',
    university: 'University of Cambridge',
    programme: 'MPhil in Economics',
    studyMode: '全日制 9 个月',
    studyType: 'research',
    roundName: '最终截止',
    applicantGroup: '2027 年 10 月入学申请者',
    openingState: 'open',
    openingNote: '剑桥官方课程页明确 2026-09-09 开放 2027 申请。',
    deadlineOn: '2027-02-02',
    deadlineAt: '2027-02-02T23:59:00+00:00',
    deadlineText: '2027-02-02 23:59 英国时间',
    rolling: false,
    mayCloseEarly: true,
    officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/ececmpmec/apply',
    sourceNote:
      '剑桥 MPhil in Economics 2027 官方 apply 页：2026-09-09 开放，2027-02-02 截止；funding deadline 2026-12-08；课程可能提前满位。',
  },
  {
    id: 'lse-mscecon-2027-rolling',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Economics',
    studyMode: '全日制 10 个月',
    studyType: 'taught',
    roundName: '滚动录取',
    applicantGroup: '2027/28 入学申请者',
    openingState: 'open',
    openingNote: 'LSE 2027/28 项目页当前开放 Home/Overseas full-time 申请。',
    deadlineOn: null,
    deadlineStatus: 'unannounced',
    deadlineText: '官网无固定截止，滚动至满；奖学金截止 2027-04-22',
    rolling: true,
    mayCloseEarly: true,
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-economics',
    sourceNote:
      'LSE MSc Economics 2027/28 官方项目页：无固定截止，滚动录取至满；需要奖学金考虑者须在 2027-04-22 前提交申请及全部材料。',
  },
  {
    id: 'ucl-mscecon-2027-final',
    university: 'University College London',
    programme: 'MSc Economics',
    studyMode: '全日制 10 个月',
    studyType: 'taught',
    roundName: '所有申请人截止',
    applicantGroup: '2027 年 9 月入学申请者',
    openingState: 'unknown',
    openingNote: 'UCL 页面 Key information 标注 Open，但底部同时有 closed 文案；提交前需再核对申请端口。',
    deadlineOn: '2027-05-21',
    deadlineAt: '2027-05-21T17:00:00+01:00',
    deadlineText: '2027-05-21 17:00 英国时间',
    rolling: false,
    mayCloseEarly: true,
    officialUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/economics-msc',
    sourceNote:
      'UCL Economics MSc 2027/28 官方课程页：所有申请人 2026-10-19 至 2027-05-21 17:00 UK；页面状态文案不一致，未宣称当前开放。',
  },
  {
    id: 'imperial-mscesb-2027-round-1',
    university: 'Imperial College London',
    programme: 'MSc Economics & Strategy for Business',
    studyMode: '全日制 1 年',
    studyType: 'taught',
    roundName: '第 1 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 2027 intake 申请已开放。',
    deadlineOn: '2026-09-29',
    deadlineAt: '2026-09-29T23:59:00+01:00',
    deadlineText: '2026-09-29 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/admissions/',
    sourceNote:
      '帝国理工商学院 MSc Economics & Strategy for Business 官方 admissions 页：2027 entry 第 1 轮 2026-09-29 23:59 UK；已在 2026-12-08 截止。',
  },
  {
    id: 'imperial-mscesb-2027-round-2',
    university: 'Imperial College London',
    programme: 'MSc Economics & Strategy for Business',
    studyMode: '全日制 1 年',
    studyType: 'taught',
    roundName: '第 2 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 2027 intake 申请已开放。',
    deadlineOn: '2027-01-06',
    deadlineAt: '2027-01-06T23:59:00+00:00',
    deadlineText: '2027-01-06 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/admissions/',
    sourceNote: '帝国理工商学院 MSc Economics & Strategy for Business 官方 admissions 页：2027 第 2 轮截止 2027-01-06 23:59 UK。',
  },
  {
    id: 'imperial-mscesb-2027-round-3',
    university: 'Imperial College London',
    programme: 'MSc Economics & Strategy for Business',
    studyMode: '全日制 1 年',
    studyType: 'taught',
    roundName: '第 3 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 2027 intake 申请已开放。',
    deadlineOn: '2027-03-10',
    deadlineAt: '2027-03-10T23:59:00+00:00',
    deadlineText: '2027-03-10 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/admissions/',
    sourceNote: '帝国理工商学院 MSc Economics & Strategy for Business 官方 admissions 页：2027 第 3 轮截止 2027-03-10 23:59 UK。',
  },
  {
    id: 'imperial-mscesb-2027-round-4',
    university: 'Imperial College London',
    programme: 'MSc Economics & Strategy for Business',
    studyMode: '全日制 1 年',
    studyType: 'taught',
    roundName: '第 4 轮',
    applicantGroup: '2027 年 8 月入学申请者',
    openingState: 'open',
    openingNote: '帝国理工商学院官方 admissions 页明确 2027 intake 申请已开放。',
    deadlineOn: '2027-04-28',
    deadlineAt: '2027-04-28T23:59:00+01:00',
    deadlineText: '2027-04-28 23:59 英国时间',
    rolling: false,
    mayCloseEarly: false,
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/admissions/',
    sourceNote: '帝国理工商学院 MSc Economics & Strategy for Business 官方 admissions 页：2027 第 4 轮截止 2027-04-28 23:59 UK。',
  },
];

export const g5EconomicsRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'uk',
  status: 'published',
  verifiedOn: VERIFIED_ON,
  details: {
    university: row.university,
    programme: row.programme,
    subject: '经济学',
    studyType: row.studyType,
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
