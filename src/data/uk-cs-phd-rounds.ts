import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Manchester / KCL 计算机 PhD 的 2027/28 节点。
 *
 * Manchester 官方明确“滚动申请、四个入学点、无申请截止”，因此用滚动节点；
 * KCL 官方给 2027/28 资助轮 2027-01-15，之后视项目与资金余额滚动，
 * 因此用有明确日期的资助轮，并把“之后可滚动”写进说明。
 */
export const ukCsPhdRounds: MastersRoundInput[] = [
  {
    id: 'manchester-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'The University of Manchester',
      programme: 'PhD Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3.5 年（兼读 7 年）',
      intakeLabel: '2027/28 学年（2027 年入学）',
      applicantGroup: '2027 年入学的 Computer Science PhD 申请者',
      roundName: '全年滚动申请（四个入学点）',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Manchester CS 官方 How to apply 页写明可提前一年申请，并有四个入学点。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无申请截止；全年滚动，1 月/9 月等四个入学点',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.cs.manchester.ac.uk/study/postgraduate-research/how-to-apply/',
      sourceNote:
        'Manchester CS 官方 How to apply：滚动申请，四个入学点，无申请截止；建议尽早提交以预留 ATAS/签证时间。课程页 2027 entry 给出 3.5 年全日制/7 年兼读与 Band A–E 学费。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'kcl-cs-phd-2027-funding',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: "King's College London",
      programme: 'Computer Science Research MPhil/PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年（兼读 6–7 年）',
      intakeLabel: '2027/28 学年（2027 年 10 月入学）',
      applicantGroup: '申请 2027/28 资助型 Computer Science PhD 的申请者',
      roundName: '2027/28 资助轮',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'KCL Informatics 官方页写明 2027/28 有多个全额资助 PhD 机会。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-15',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-01-15（2027/28 资助轮；之后视项目与资金余额滚动）',
      rolling: true,
      mayCloseEarly: true,
      officialUrl: 'https://www.kcl.ac.uk/informatics/study-with-us/research-degrees',
      sourceNote:
        'KCL Informatics 2027/28 官方页：资助型 PhD 申请截止 2027-01-15；之后如仍有项目与资金，可按滚动方式考虑。自费申请者按学校研究课程常规截止申请。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
