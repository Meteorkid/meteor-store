import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

type RoundSeed = {
  id: string;
  programme: string;
  roundName: string;
  deadlineOn: string;
  deadlineText: string;
  sourceNote: string;
  officialUrl: string;
  studyMode: string;
};

const rows: RoundSeed[] = [
  {
    id: 'edinburgh-msc-cs-2027-round-1',
    programme: 'MSc in Computer Science',
    roundName: '第一轮',
    deadlineOn: '2027-03-31',
    deadlineText: '2027-03-31（第一轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Computer Science 官方页：第一轮截止 2027-03-31，2027-05-31 前出决定或滚入下一轮；第二轮截止 2027-05-31。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/110-computer-science',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-cs-2027-round-2',
    programme: 'MSc in Computer Science',
    roundName: '第二轮',
    deadlineOn: '2027-05-31',
    deadlineText: '2027-05-31（第二轮，最终轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Computer Science 官方页：第二轮截止 2027-05-31，2027-07-31 前出决定；名额未满时可能延长。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/110-computer-science',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-ai-2027-final',
    programme: 'MSc in Artificial Intelligence',
    roundName: '申请截止',
    deadlineOn: '2027-03-30',
    deadlineText: '2027-03-30（单一截止）',
    sourceNote: 'Edinburgh 2027 入学 MSc Artificial Intelligence 官方页：2027-09-13 开学，申请截止 2027-03-30，预计 2027-05-31 前出决定；未采用其他 Informatics 项目的 31 March 日期。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/107-artificial-intelligence',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-ds-2027-round-1',
    programme: 'MSc in Data Science',
    roundName: '第一轮',
    deadlineOn: '2027-03-31',
    deadlineText: '2027-03-31（第一轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Data Science 官方页：第一轮截止 2027-03-31，2027-05-31 前出决定或滚入下一轮；第二轮截止 2027-05-31。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/902-data-science',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-ds-2027-round-2',
    programme: 'MSc in Data Science',
    roundName: '第二轮',
    deadlineOn: '2027-05-31',
    deadlineText: '2027-05-31（第二轮，最终轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Data Science 官方页：第二轮截止 2027-05-31，2027-07-31 前出决定；名额未满时可能延长。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/902-data-science',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-design-informatics-2027-round-1',
    programme: 'MSc in Design Informatics',
    roundName: '第一轮',
    deadlineOn: '2027-03-31',
    deadlineText: '2027-03-31（第一轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Design Informatics 官方页：第一轮截止 2027-03-31，2027-05-31 前出决定或滚入下一轮；第二轮截止 2027-05-31。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/803-design-informatics',
    studyMode: '全日制 1 年',
  },
  {
    id: 'edinburgh-msc-design-informatics-2027-round-2',
    programme: 'MSc in Design Informatics',
    roundName: '第二轮',
    deadlineOn: '2027-05-31',
    deadlineText: '2027-05-31（第二轮，最终轮）',
    sourceNote: 'Edinburgh 2027 入学 MSc Design Informatics 官方页：第二轮截止 2027-05-31，2027-07-31 前出决定；名额未满时可能延长。',
    officialUrl: 'https://study.ed.ac.uk/programmes/postgraduate-taught/803-design-informatics',
    studyMode: '全日制 1 年',
  },
];

export const edinburghInformaticsRounds: MastersRoundInput[] = rows.map(row => ({
  id: row.id,
  intakeYear: 2027,
  region: 'uk',
  details: {
    university: 'The University of Edinburgh',
    programme: row.programme,
    subject: '计算机与信息学',
    studyType: 'taught',
    studyMode: row.studyMode,
    intakeLabel: '2027/28 学年',
    applicantGroup: '2027 年 9 月入学申请者',
    roundName: row.roundName,
    eventType: 'application',
    opensOn: null,
    openingNote: 'Edinburgh 官方 2027 入学项目页已发布该轮次。',
    openingState: 'open',
    deadlineStatus: 'confirmed',
    deadlineOn: row.deadlineOn,
    deadlineAt: null,
    deadlineTimeZone: null,
    deadlineText: row.deadlineText,
    rolling: false,
    mayCloseEarly: true,
    officialUrl: row.officialUrl,
    sourceNote: row.sourceNote,
  },
  status: 'published',
  verifiedOn: VERIFIED_ON,
}));
