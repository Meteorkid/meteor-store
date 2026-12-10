import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-11';

/**
 * UWA 计算机科学博士的 2027 申请节点。
 *
 * 课程申请全年开放，但 12 月和 1 月不能入学；奖学金申请是单独的
 * 2027 International HDR Scholarship Round，已按官方页记录为截止状态。
 * 2028 轮次尚未公布，不补造日期。
 */
export const uwaCsPhdRounds: MastersRoundInput[] = [
  {
    id: 'uwa-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'The University of Western Australia',
      programme: 'Doctor of Philosophy (Computer Science)',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 6–8 年',
      intakeLabel: '2027 年全年（12 月/1 月除外）',
      applicantGroup: '2027 年入学的 UWA 计算机科学博士国际生',
      roundName: '全年课程申请（12 月/1 月除外）',
      eventType: 'application',
      opensOn: null,
      openingNote: 'UWA 官方课程页写明全年可提交课程申请，但 12 月和 1 月不能入学。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无统一课程截止；全年可提交，12 月和 1 月不能入学；奖学金另按 UWA 轮次',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.uwa.edu.au/study/courses/doctor-of-philosophy',
      sourceNote:
        'UWA Doctor of Philosophy 官方课程页：课程申请全年可提交，但 12 月和 1 月不能入学；需先确定导师。该轮不是奖学金轮，奖学金另见 2027 International HDR Scholarship Round。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'uwa-cs-phd-2027-scholarship',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'The University of Western Australia',
      programme: 'Doctor of Philosophy (Computer Science)',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 6–8 年',
      intakeLabel: '2027 年 2–3 月入学（国际生奖学金轮）',
      applicantGroup: '2027 年入学的 UWA 计算机科学博士国际生',
      roundName: '2027 International HDR Scholarship Round',
      eventType: 'scholarship',
      opensOn: '2026-08-01',
      openingNote: 'UWA 2027 国际生奖学金轮于 2026-08-01 开放，2026-09-15 截止。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-09-15',
      deadlineAt: null,
      deadlineTimeZone: 'Australia/Perth',
      deadlineText: '2026-09-15（2027 国际生奖学金轮，已截止）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.uwa.edu.au/study/scholarships-and-fees/scholarships/hdr-scholarships',
      sourceNote:
        'UWA HDR scholarships 页：2027 International Scholarship Round 于 2026-08-01 开放，2026-09-15 23:59 AWST 截止，2026 年 10 月排名，2026 年 11 月起发 offer，2027 年 2–3 月入学；该轮已关闭。UWA Doctor of Philosophy 课程页写明课程申请全年可提交，但 12 月和 1 月不能入学。2028 轮次尚未公布。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
