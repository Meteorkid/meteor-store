import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Leeds 计算机博士的 2027/28 节点。
 *
 * Leeds 官网没有给研究学位设统一申请截止，全年接受申请；
 * 奖学金、直接资助项目和项目机会分别有各自截止，不能合并成一个假日期。
 */
export const ukCsPhdRounds7: MastersRoundInput[] = [
  {
    id: 'leeds-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Leeds',
      programme: 'PhD Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3 年；兼读 5 年',
      intakeLabel: '2027/28 学年',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 全年滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Leeds School of Computer Science 官方申请页已开放 2027/28 研究学位申请。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '全年接受申请；官网未设统一截止，奖学金与项目机会按各自截止',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://eps.leeds.ac.uk/computing-research-degrees/doc/apply',
      sourceNote:
        'Leeds 官方申请页：全年可提交研究学位申请，未列统一截止；奖学金、直接资助项目和项目机会分别有各自截止日期。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
