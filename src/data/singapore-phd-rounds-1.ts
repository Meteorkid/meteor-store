import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-10';

/**
 * 新加坡计算机博士第一批 2027/28 节点。
 *
 * 只记录官网明确写出的 2027 年 8 月入学截止：
 * NUS 为 2026-12-15，NTU 为 2027-01-31。两校 1 月入学是另一轮，
 * 不合并成同一个日期；2027/28 学费都尚未公布，不在轮次里写旧金额。
 */
export const singaporePhdRounds1: MastersRoundInput[] = [
  {
    id: 'nus-cs-phd-2027-aug',
    intakeYear: 2027,
    region: 'singapore',
    details: {
      university: 'National University of Singapore',
      programme: 'PhD in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年（最长 5 年）',
      intakeLabel: '2027/28 学年（2027 年 8 月入学）',
      applicantGroup: '2027 年 8 月入学的 NUS Computer Science PhD 申请者',
      roundName: '2027 年 8 月入学申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'NUS 全年接受申请并按最近入学批次审理；2027 年 8 月入学的截止为 2026-12-15。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-15',
      deadlineAt: null,
      deadlineTimeZone: 'Asia/Singapore',
      deadlineText: '2027 年 8 月入学：2026-12-15 截止；2028 年 1 月入学为另一轮，截止 2027-06-15',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://www.comp.nus.edu.sg/programmes/pg/phdcs/application/',
      sourceNote:
        'NUS Computing 官方 PhD Application Information 页：全年接受申请，按最近入学批次审理；8 月入学截止 12 月 15 日，1 月入学截止前一年 6 月 15 日。此处只记录 2027 年 8 月入学轮次，不把 1 月入学合并进来。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'ntu-ccds-phd-2027-aug',
    intakeYear: 2027,
    region: 'singapore',
    details: {
      university: 'Nanyang Technological University',
      programme: 'Doctor of Philosophy (Computing and Data Science)',
      subject: '计算机科学与数据科学',
      studyType: 'research',
      studyMode: '全日制 2–5 年；兼读 3–5 年',
      intakeLabel: '2027/28 学年（2027 年 8 月入学）',
      applicantGroup: '2027 年 8 月入学的 NTU CCDS PhD 申请者',
      roundName: '2027 年 8 月入学申请',
      eventType: 'application',
      opensOn: '2026-10-01',
      openingNote: 'NTU 2027 年 8 月入学申请通道于 2026-10-01 开放。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-31',
      deadlineAt: null,
      deadlineTimeZone: 'Asia/Singapore',
      deadlineText: '2027 年 8 月入学：2027-01-31 截止；2028 年 1 月入学为另一轮，申请期 2027-06-01 至 2027-07-31',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://www.ntu.edu.sg/admissions/graduate/radmissionguide',
      sourceNote:
        'NTU 官方 Research Programmes Admission Guide：2027 年 8 月入学申请期 2026-10-01 至 2027-01-31；1 月入学申请期 6 月 1 日至 7 月 31 日。此处只记录 2027 年 8 月入学轮次。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
