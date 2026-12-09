import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Nottingham / Sheffield 计算机 PhD 的 2027/28 节点。
 *
 * 两校都没有给 PhD 设一个统一的申请截止日：Nottingham 是多个开学时间，
 * Sheffield 建议秋季申请者 1–2 月提交但未列硬截止。这里保留 rolling + unannounced，
 * 不用一个编造的日期把“随时可申”变成“只剩一个轮次”。
 */
export const ukCsPhdRounds3: MastersRoundInput[] = [
  {
    id: 'nottingham-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Nottingham',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制最长 4 年（课程页顶部标兼读不开放）',
      intakeLabel: '2027 年多个入学时间',
      applicantGroup: '2027 年入学的 Computer Science PhD 申请者',
      roundName: '2027 滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Nottingham 2027 课程页已开放申请，并列有多个 start dates。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '官网未列统一截止日期；2027 年多个入学时间，按所选开始日期申请',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.nottingham.ac.uk/pgstudy/course/research/computer-science-phd',
      sourceNote:
        'Nottingham 官方 Computer Science PhD 2027 课程页：Start date 为 Multiple start dates，未列统一申请截止；入学要求、学费和导师流程同页。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'sheffield-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'The University of Sheffield',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3.5 年学费缴纳期（总时限 4 年；兼读 6–8 年）',
      intakeLabel: '2027/28 学年（多数 9/10 月开学）',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Sheffield 官方 PGR 页面已开放申请，可与导师商定开始时间。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '官网未列 PhD 统一截止；建议秋季入学者在 2027 年 1–2 月提交',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://sheffield.ac.uk/postgraduate/phd/apply',
      sourceNote:
        'Sheffield 官方 PhD applying essentials：多数学生 9/10 月开学，也可与院系商定其他开始时间；建议秋季入学者在 1–2 月提交，但未给 PhD 统一硬截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
