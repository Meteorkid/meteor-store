import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-10';

/**
 * UTS 计算机科学博士的 2027/28 申请节点。
 *
 * 官方课程页写明全年接受研究学位申请；奖学金另按 UTS 公布的
 * Session 截止日。2027 国际生 Session 2 奖学金截止 2026-10-07 已过，
 * 所以这里只记录滚动申请，不把已过的奖学金轮写成当前的统一截止。
 */
export const utsCsPhdRounds: MastersRoundInput[] = [
  {
    id: 'uts-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'University of Technology Sydney',
      programme: 'Doctor of Philosophy (PhD Thesis: Computer Science)',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年；兼读 8 年',
      intakeLabel: '2027/28 学年（研究学期 1/2 入学）',
      applicantGroup: '2027 年入学的 UTS 计算机科学博士申请者',
      roundName: '全年申请（奖学金另按截止日）',
      eventType: 'application',
      opensOn: null,
      openingNote:
        'UTS 官方课程页写明研究学位全年接受申请；如申请奖学金，须按 UTS Scholarship and application deadlines 页的轮次截止提交。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无统一申请截止；全年可申请，奖学金另按 UTS 公布轮次截止',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.uts.edu.au/courses/doctor-of-philosophy-phd-thesis-computer-science',
      sourceNote:
        'UTS 官方 Doctor of Philosophy (PhD Thesis: Computer Science) 课程页：研究学位全年接受申请；奖学金按 UTS Scholarship and application deadlines 页的 Session 截止日。2027 国际生 Research Session 2 奖学金截止为 2026-10-07，已过；下一轮 2028 Session 1 为 2027-06-02。此处只记录滚动申请，不把奖学金截止伪装成统一申请截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
