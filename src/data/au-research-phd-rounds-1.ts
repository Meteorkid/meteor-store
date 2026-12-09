import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲研究型博士第一批 2027 节点。
 *
 * 悉尼大学没有给工程学博士设统一课程截止，按四个研究期开学；
 * UNSW 的 Term 2 2027 奖学金轮次有明确截止 2027-01-15。
 * 两者都只写官网能对上的日期/口径，不把“建议尽早申请”当成截止日。
 */
export const auResearchPhdRounds1: MastersRoundInput[] = [
  {
    id: 'sydney-phd-engineering-2027-rolling',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'The University of Sydney',
      programme: 'Doctor of Philosophy (Engineering)',
      subject: '工程学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读约 7 年（国际学生签证持有者不可兼读）',
      intakeLabel: '2027 年研究期 1–4',
      applicantGroup: '2027 工程学博士申请者',
      roundName: '2027 四个研究期申请',
      eventType: 'application',
      opensOn: null,
      openingNote: '悉尼大学 2027 工程学博士已开放申请；四个研究期分别为 1/3/7/10 月开学。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Sydney',
      deadlineText: '四个研究期（1/3/7/10 月）均可入学；官网未列统一课程截止，建议按研究期提前申请；RTP/国际奖学金轮次另计',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.sydney.edu.au/courses/courses/pr/doctor-of-philosophy-engineering.html',
      sourceNote:
        '悉尼大学工程学博士课程页列出 2027 年四个研究期开学（1/3/7/10 月），未列统一课程截止；RTP 与悉尼大学国际奖学金有单独轮次，不能合并成一个假日期。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'unsw-cs-phd-2027-term2-scholarship',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'UNSW Sydney',
      programme: 'Doctor of Philosophy (Computer Science and Engineering)',
      subject: '计算机科学与工程',
      studyType: 'research',
      studyMode: '全日制 3–4 年；144 UOC',
      intakeLabel: '2027 Term 2',
      applicantGroup: '2027 Term 2 入学的 CS PhD 申请者',
      roundName: '2027 Term 2 奖学金轮次',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'UNSW 2027 Term 2 入学奖学金轮次已开放；Term 1/2/3 均可入学。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-15',
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Sydney',
      deadlineText: '2027 Term 2 入学奖学金轮次：2027-01-15 截止；其他入学 Term 与奖学金轮次另计',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.unsw.edu.au/research/hdr/application',
      sourceNote:
        'UNSW HDR 申请页 2027 轮次表：Term 2 2027 入学奖学金轮次于 2027-01-15 午夜（澳大利亚时间）截止；Term 2/3 另有 2027-04-16 轮次。该日期是奖学金轮次，不是所有入学的统一截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
