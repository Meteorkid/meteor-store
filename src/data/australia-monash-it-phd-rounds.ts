import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-11';

/**
 * Monash 信息技术博士的 2027/28 申请节点。
 *
 * 官方课程页写明全年可申请，但必须先联系导师、提交 EOI，
 * 收到 invitation to apply 后才能正式申请。奖学金另按 Monash
 * 各奖学金页的轮次，不把不同奖学金的截止日合并成一个。
 */
export const monashItPhdRounds: MastersRoundInput[] = [
  {
    id: 'monash-it-phd-2027-rolling',
    intakeYear: 2027,
    region: 'australia',
    details: {
      university: 'Monash University',
      programme: 'Doctor of Philosophy (Faculty of Information Technology)',
      subject: '信息技术',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 6–8 年',
      intakeLabel: '2027 年全年（视导师名额）',
      applicantGroup: '2027 年入学的 Monash 信息技术博士申请者',
      roundName: '全年申请（需导师同意）',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Monash 官方课程页写明全年可申请，但需先取得导师同意与院系邀请。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无统一课程截止；全年可申请，需先取得导师同意与院系邀请；奖学金另按 Monash 轮次',
      rolling: true,
      mayCloseEarly: false,
      officialUrl:
        'https://www.monash.edu/study/courses/find-a-course/information-technology-0190',
      sourceNote:
        'Monash 2027 Handbook 0190 与官方课程页：Faculty of Information Technology，4 年全日制/8 年兼读，3–4 年等效全日制；课程页写明全年可申请。IT Graduate Research Course Guide：需先联系导师、提交 EOI 并收到 invitation to apply，才能正式申请；国际生奖学金另按 Monash 奖学金页，2027 年 MGS/MITS 列 2 月 28 日与 8 月 31 日，RTP 列 3 月 31 日与 7 月 31 日，故不写单一奖学金截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
