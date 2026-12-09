import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Birmingham / York 计算机 PhD 的 2027/28 节点。
 *
 * 两校都没有全校统一的 PhD 截止：Birmingham 对 9 月入学只给 6 月 1 日的建议提交时间，
 * York 给的是“至少开学前 3 个月”。因此都不伪装成 confirmed deadline，只保留滚动状态。
 */
export const ukCsPhdRounds5: MastersRoundInput[] = [
  {
    id: 'birmingham-cs-phd-2027-september',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Birmingham',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制通常 3 年',
      intakeLabel: '2027/28 学年（建议 2027 年 9 月入学）',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 年 9 月入学建议轮',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Birmingham 官方课程页已开放 2027 入学申请，自拟课题全年接受。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '无统一硬截止；拟 2027 年 9 月入学建议 2027-06-01 前提交，之后仍可申请',
      rolling: true,
      mayCloseEarly: true,
      officialUrl: 'https://www.birmingham.ac.uk/study/postgraduate/subjects/computer-science-and-data-science-courses/computer-science-phd',
      sourceNote:
        'Birmingham 官方课程页：自拟研究提案全年接受申请；如希望在 9 月入学，学校强烈建议在 6 月 1 日前提交。广告制 PhD 另有项目截止。该日期是建议时间，不是硬截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'york-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of York',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3 年（兼读 6 年；另可远程）',
      intakeLabel: '2027/28 学年（2027 年 2 月或 9 月开学）',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'York 官方课程页已列 2027 年 2 月与 9 月开学，申请全年开放。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '无统一截止；建议至少开学前 3 个月提交，2027 年 2 月/9 月入学',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.york.ac.uk/computer-science/study/postgraduate-research/phd-computer-science/',
      sourceNote:
        'York 官方申请页：多数研究学位全年可申请，建议尽早提交，至少应在拟开学日期前 3 个月；课程页列 2027 年 2 月与 9 月两个 start date。学校未设统一 PhD 截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
