import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';
const OFFICIAL_URL = 'https://www.lse.ac.uk/study-at-lse/graduate/mresphd-economics';

/**
 * LSE MRes/PhD Economics 2027/28 申请节点。
 *
 * 官网只公布 2026-12-03 这一轮截止，没有具体时刻；因此只写日期，
 * 不补造 23:59。按核验日该轮已经截止，openingState 明确为 closed。
 * 2028/29 页面尚未发布，不提前编下一轮日期。
 */
export const lseEconomicsPhdRounds: MastersRoundInput[] = [
  {
    id: 'lse-mresphd-econ-2027-final',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'London School of Economics and Political Science',
      programme: 'MRes/PhD Economics',
      subject: '经济学',
      studyType: 'research',
      studyMode: '5–6 年（2 年 MRes + 3–4 年 PhD）',
      intakeLabel: '2027/28 秋季',
      applicantGroup: '2027/28 入学申请者',
      roundName: '2027/28 申请（已截止）',
      eventType: 'application',
      opensOn: null,
      openingNote: 'LSE 2027/28 申请已于 2026-12-03 截止；2028/29 页面尚未发布。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-03',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2026-12-03（已截止；官网未列具体时刻）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote:
        'LSE MRes/PhD Economics 2027/28 官方项目页：申请与奖学金截止均为 2026-12-03；官网未列具体时刻，未补造时间。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
