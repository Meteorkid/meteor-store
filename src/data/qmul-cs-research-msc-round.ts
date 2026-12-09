import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * QMUL Computer Science by Research MSc 的 2027/28 节点。
 *
 * 这是研究型硕士，必须落在硕士轮次表，不能混进博士轮次；否则博士页会多出
 * 一个硕士项目，硕士工作台反而找不到它。官网只写 2027 年 9 月入学与 Apply now，
 * 没有统一截止，因此按滚动、无明确截止记录。
 */
export const qmulCsResearchMscRound: MastersRoundInput = {
  id: 'qmul-cs-research-msc-2027-september',
  intakeYear: 2027,
  region: 'uk',
  details: {
    university: 'Queen Mary University of London',
    programme: 'Computer Science by Research MSc',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 1 年；非全日制 2 年',
    intakeLabel: '2027/28 学年（2027 年 9 月入学）',
    applicantGroup: '2027/28 Computer Science by Research MSc 申请者',
    roundName: '2027 年 9 月入学',
    eventType: 'application',
    opensOn: null,
    openingNote: 'QMUL 课程页已开放 2027 年 9 月入学的 Apply now 入口。',
    openingState: 'open',
    deadlineStatus: 'unannounced',
    deadlineOn: null,
    deadlineAt: null,
    deadlineTimeZone: 'Europe/London',
    deadlineText: '官网未列统一截止；2027 年 9 月入学，建议尽早提交',
    rolling: true,
    mayCloseEarly: false,
    officialUrl:
      'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/computer-science-by-research-msc/',
    sourceNote:
      'QMUL 官方课程页只列 2027 年 9 月入学与 Apply now，未给统一申请截止日期；因此按滚动、无明确截止记录。',
  },
  status: 'published',
  verifiedOn: VERIFIED_ON,
};
