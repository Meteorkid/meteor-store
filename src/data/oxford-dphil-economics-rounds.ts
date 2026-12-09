import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';
const OFFICIAL_URL = 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-economics';

/**
 * 牛津 DPhil in Economics 2027/28 申请节点。
 * 官网当前仍开放，最终截止 2027-01-26 12:00 UK；没有补造其他轮次。
 */
export const oxfordDphilEconomicsRounds: MastersRoundInput[] = [
  {
    id: 'oxford-dphil-econ-2027-final',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Oxford',
      programme: 'DPhil in Economics',
      subject: '经济学',
      studyType: 'research',
      studyMode: '全日制 3–4 年',
      intakeLabel: '2027/28 秋季',
      applicantGroup: '2027/28 入学申请者；希望获得牛津奖学金者',
      roundName: '最终轮（含奖学金考虑）',
      eventType: 'application',
      opensOn: null,
      openingNote: '牛津官方 2027/28 课程页当前标注 Open，最终截止 2027-01-26 12:00 UK。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-26',
      deadlineAt: '2027-01-26T12:00:00+00:00',
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-01-26 12:00 英国时间（最终轮，含奖学金考虑）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote:
        '牛津 DPhil in Economics 2027/28 官方课程页：Open；最终申请与奖学金考虑截止 2027-01-26 12:00 UK；2027-10-07 开学。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
