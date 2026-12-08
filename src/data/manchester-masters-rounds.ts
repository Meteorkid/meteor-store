import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * Manchester 计算机系 2027 入学授课型硕士的四轮截止。
 *
 * 来源：各项目 2027 entry 官方课程页的“Staged admissions”。
 * - Advanced Computer Science / Artificial Intelligence：2026-11-06、2027-01-01、2027-02-26、2027-05-21
 * - Data Science and AI (Computer Science Data Informatics)：2026-12-06、2027-03-01、2027-05-04、2027-07-04
 * 官方只给日期，不补时刻或时区；满位可能提前关闭。
 */
const VERIFIED_ON = '2026-12-08';

type Stage = { deadline: string; decision: string };

type Programme = {
  slug: string;
  programme: string;
  subject: string;
  officialUrl: string;
  stages: Stage[];
};

const programmes: Programme[] = [
  {
    slug: 'acs',
    programme: 'MSc in Advanced Computer Science',
    subject: '计算机科学',
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/',
    stages: [
      { deadline: '2026-11-06', decision: '2027-01-08' },
      { deadline: '2027-01-01', decision: '2027-03-05' },
      { deadline: '2027-02-26', decision: '2027-04-30' },
      { deadline: '2027-05-21', decision: '2027-06-18' },
    ],
  },
  {
    slug: 'ai',
    programme: 'MSc in Artificial Intelligence',
    subject: '人工智能',
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/21574/msc-artificial-intelligence/',
    stages: [
      { deadline: '2026-11-06', decision: '2027-01-08' },
      { deadline: '2027-01-01', decision: '2027-03-05' },
      { deadline: '2027-02-26', decision: '2027-04-30' },
      { deadline: '2027-05-21', decision: '2027-06-18' },
    ],
  },
  {
    slug: 'ds',
    programme: 'MSc in Data Science',
    subject: '数据科学',
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/22195/msc-data-science-and-artificial-intelligence-computer-science-data-informatics/',
    stages: [
      { deadline: '2026-12-06', decision: '2027-02-19' },
      { deadline: '2027-03-01', decision: '2027-05-02' },
      { deadline: '2027-05-04', decision: '2027-06-18' },
      { deadline: '2027-07-04', decision: '2027-07-30' },
    ],
  },
];

export const manchesterMastersRounds: MastersRoundInput[] = programmes.flatMap(programme =>
  programme.stages.map((stage, index) => ({
    id: `manchester-${programme.slug}-2027-stage-${index + 1}`,
    intakeYear: 2027,
    region: 'uk',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: 'The University of Manchester',
      programme: programme.programme,
      subject: programme.subject,
      studyType: 'taught',
      studyMode: '全日制 1 年',
      intakeLabel: '2027/28 秋季（2027 年 9 月）',
      applicantGroup: `2027 年 9 月入学的 ${programme.programme} 申请者，含国际学生`,
      roundName: `Stage ${index + 1}`,
      eventType: 'application',
      opensOn: null,
      openingNote: '官方公布 2027 入学分轮截止；申请系统开放状态以系统为准。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: stage.deadline,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: `${stage.deadline}（官方仅列日期；决定日 ${stage.decision}）`,
      rolling: false,
      mayCloseEarly: true,
      officialUrl: programme.officialUrl,
      sourceNote: `Manchester 官方 2027 entry 课程页：Stage ${index + 1} 申请截止 ${stage.deadline}，决定日 ${stage.decision}；同页说明名额有限、满位可能提前关闭。官方只给日期，未补时刻或时区。`,
    },
  })),
);
