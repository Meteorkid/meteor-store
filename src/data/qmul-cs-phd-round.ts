import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-10';

/**
 * QMUL 计算机博士的 2027/28 节点。
 *
 * QMUL 研究学位页明确没有统一申请截止日期，全年接受申请；奖学金与
 * 学生资助项目各自有截止，不能合并成一个假日期。因此这里只记录滚动申请，
 * 不把某个奖学金轮当作普通入学截止。
 */
export const qmulCsPhdRound: MastersRoundInput = {
  id: 'qmul-cs-phd-2027-rolling',
  intakeYear: 2027,
  region: 'uk',
  details: {
    university: 'Queen Mary University of London',
    programme: 'PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 6–7 年',
    intakeLabel: '2027/28 学年（通常 9 月入学）',
    applicantGroup: '2027/28 Computer Science PhD 申请者',
    roundName: '2027/28 全年滚动申请',
    eventType: 'application',
    opensOn: null,
    openingNote: 'QMUL 官方研究学位页明确没有固定截止日期，全年接受申请。',
    openingState: 'open',
    deadlineStatus: 'unannounced',
    deadlineOn: null,
    deadlineAt: null,
    deadlineTimeZone: 'Europe/London',
    deadlineText: '全年接受申请；官网未设统一截止；奖学金与学生资助按各自截止',
    rolling: true,
    mayCloseEarly: false,
    officialUrl: 'https://www.qmul.ac.uk/postgraduate/research/applying-for-a-research-degree/',
    sourceNote:
      'QMUL 官方 Applying for a Research Degree 页：研究学位通常全日制 3–4 年、兼读 6–7 年；没有固定申请截止日期，全年可申请；奖学金与学生资助按各自截止。EECS 官方 how-to-apply 页要求先联系研究组/导师，提交 500 字研究兴趣陈述、写作样本、CV、成绩单与两封推荐信。',
  },
  status: 'published',
  verifiedOn: VERIFIED_ON,
};
