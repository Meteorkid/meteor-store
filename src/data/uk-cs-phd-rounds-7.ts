import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Leeds 计算机博士与 QMUL 计算机科学研究硕士的 2027/28 节点。
 *
 * 两校官网都没有给这两个项目设统一申请截止：Leeds 是全年接受申请，
 * QMUL 课程页只写 2027 年 9 月入学、未列截止。因此都按滚动申请记录，
 * 不编造具体日期。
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
  {
    id: 'qmul-cs-research-msc-2027-september',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'Queen Mary University of London',
      programme: 'Computer Science by Research MSc',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 1 年；非全日制 2 年',
      intakeLabel: '2027/28 学年（2027 年 9 月入学）',
      applicantGroup: '2027/28 Computer Science by Research MSc 申请者',
      roundName: '2027 年 9 月入学',
      eventType: 'application',
      opensOn: null,
      openingNote: 'QMUL 课程页已开放 2027 年 9 月入学的 Apply now 入口。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '官网未列统一截止；2027 年 9 月入学，建议尽早提交',
      rolling: true,
      mayCloseEarly: false,
      officialUrl:
        'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/computer-science-by-research-msc/',
      sourceNote:
        'QMUL 官方课程页只列 2027 年 9 月入学与 Apply now，未给统一申请截止日期；因此按滚动、无明确截止记录。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
