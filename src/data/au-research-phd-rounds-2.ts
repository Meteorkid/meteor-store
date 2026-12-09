import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲研究型博士第二批 2027 节点。
 *
 * ANU 的 2027 Round 2 国际生奖学金轮次有明确截止 2027-04-15；
 * Adelaide University 只写 1/7 月开学、申请开放，没有统一截止，因此保持 rolling/待公布。
 */
export const auResearchPhdRounds2: MastersRoundInput[] = [
  {
    id: 'adelaide-phd-2027-jan-jul-rolling',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'Adelaide University',
      programme: 'Doctor of Philosophy',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年',
      intakeLabel: '2027 年 1 月 / 7 月',
      applicantGroup: '2027 年入学的计算机科学博士申请者',
      roundName: '2027 年 1 月与 7 月入学',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Adelaide University 2027 博士申请已开放；官网列 1 月、7 月两个开学节点。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Adelaide',
      deadlineText: '2027 年 1 月/7 月开学；官网未列统一申请截止，建议开学前至少 3–4 个月提交；奖学金轮次另计',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://adelaide.edu.au/study/degrees/2027/doctor-of-philosophy/int/',
      sourceNote:
        'Adelaide University 2027 international Doctor of Philosophy 页面明确 1 月、7 月开学和 applications are open，但未列统一截止日期；不把“建议尽早”写成官方截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'anu-computing-phd-2027-round2-scholarship',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'Australian National University',
      programme: 'Doctor of Philosophy, School of Computing',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年；192 units',
      intakeLabel: '2027 Round 2',
      applicantGroup: '2027 年入学的 ANU 计算学院博士申请者',
      roundName: '2027 Round 2 国际生奖学金轮次',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'ANU 2027 Round 2 已开放；国际生奖学金轮次 2027-04-15 截止，2027-08-31 前入学。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-04-15',
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Sydney',
      deadlineText: '2027 Round 2 国际生奖学金轮次 2027-04-15 截止；2027-08-31 前入学',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://study.anu.edu.au/scholarships/find-scholarship/anu-university-research-scholarships',
      sourceNote:
        'ANU University Research Scholarships 页面：2027 Round 2 国际生与本地生均于 2027-04-15 截止，2027-08-31 前入学；Round 2 无需单独奖学金申请，提交 HDR 入学申请时选择考虑即可。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
