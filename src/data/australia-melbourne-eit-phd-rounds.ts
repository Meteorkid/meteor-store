import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-11';

/**
 * Melbourne DR-PHILEIT 的 2027 奖学金轮次 3、4。
 *
 * 官方 Fees & scholarships 页的 2027 表把 Round 3/4 对应到 Jul-Dec 2027 入学；
 * 国际生可用 MRS 与 Computing and Information Systems PhD Scholarship。
 * 表里只有截止日与结果通知日，没有开放日，因此 openingState 保持 unknown。
 */
export const melbourneEitPhdRounds: MastersRoundInput[] = [
  {
    id: 'melbourne-eit-phd-2027-scholarship-r3',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'The University of Melbourne',
      programme: 'Doctor of Philosophy - Engineering and IT',
      subject: '计算机与信息系统',
      studyType: 'research',
      studyMode: '全日制 4 年；兼读 8 年',
      intakeLabel: '2027 年 7–12 月入学',
      applicantGroup: '2027 年 7–12 月入学的 DR-PHILEIT 申请者（含 MRS / CIS PhD Scholarship）',
      roundName: '2027 奖学金轮次 3',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: '官方 2027 奖学金轮次表只列截止日，未列开放日。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-17',
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Melbourne',
      deadlineText: '2027-01-17（2027 奖学金轮次 3；2027 年 7–12 月入学）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl:
        'https://study.unimelb.edu.au/find/courses/graduate/doctor-of-philosophy-engineering-and-it/fees/',
      sourceNote:
        'Melbourne 官方 Fees & scholarships 页的 2027 奖学金轮次表：Round 3 对应 Jul-Dec 2027 入学，截止 2027-01-17，结果 2027-03-15 通知。国际申请者可获 Melbourne Research Scholarship (MRS) 与 Computing and Information Systems PhD Scholarship 考虑；无需单独提交奖学金申请。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'melbourne-eit-phd-2027-scholarship-r4',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'The University of Melbourne',
      programme: 'Doctor of Philosophy - Engineering and IT',
      subject: '计算机与信息系统',
      studyType: 'research',
      studyMode: '全日制 4 年；兼读 8 年',
      intakeLabel: '2027 年 7–12 月入学',
      applicantGroup: '2027 年 7–12 月入学的 DR-PHILEIT 申请者（含 MRS / CIS PhD Scholarship）',
      roundName: '2027 奖学金轮次 4',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: '官方 2027 奖学金轮次表只列截止日，未列开放日。',
      openingState: 'unknown',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-04-25',
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Melbourne',
      deadlineText: '2027-04-25（2027 奖学金轮次 4；2027 年 7–12 月入学）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl:
        'https://study.unimelb.edu.au/find/courses/graduate/doctor-of-philosophy-engineering-and-it/fees/',
      sourceNote:
        'Melbourne 官方 Fees & scholarships 页的 2027 奖学金轮次表：Round 4 对应 Jul-Dec 2027 入学，截止 2027-04-25，结果 2027-06-18 通知。国际申请者可获 Melbourne Research Scholarship (MRS) 与 Computing and Information Systems PhD Scholarship 考虑；无需单独提交奖学金申请。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
