import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * Bristol / Warwick / Glasgow 计算机 PhD 的 2027/28 节点。
 *
 * Bristol 与 Warwick 是明确的申请截止；Glasgow 的 2027-01-31 是学生资助轮，
 * 普通入学仍可滚动申请，因此 rolling 为 true，避免把资助截止误读成唯一入学截止。
 */
export const ukCsPhdRounds2: MastersRoundInput[] = [
  {
    id: 'bristol-cs-phd-2027-overseas',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Bristol',
      programme: 'PhD Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制最长 4 年（兼读最长 8 年）',
      intakeLabel: '2027/28 学年（2027 年 9 月入学）',
      applicantGroup: '2027 年 9 月入学的 Computer Science PhD 国际申请者',
      roundName: '2027 国际生申请截止',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Bristol 官方课程页已列出 2027 年 9 月入学申请截止。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-07-31',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-07-31（国际生）；英国生截止 2027-08-16',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.bristol.ac.uk/study/postgraduate/research/computer-science/',
      sourceNote:
        'Bristol 官方 PhD Computer Science 2027 entry 页：2027 年 9 月入学，国际生申请截止 2027-07-31，英国生 2027-08-16；如需其他入学时间需直接联系招生团队。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'warwick-cs-phd-2027-visa',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'The University of Warwick',
      programme: 'Computer Science MPhil/PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年（兼读最长 7 年）',
      intakeLabel: '2027/28 学年（2027-10-04 开学）',
      applicantGroup: '2027 年 10 月入学、需要英国签证的 Computer Science PhD 申请者',
      roundName: '2027 签证申请人截止',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Warwick 官方 2027 entry 课程页已开放申请。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-08-02',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-08-02（需要英国签证者）；逾期可能接收，但不保证签证时间',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://warwick.ac.uk/study/postgraduate/courses/phd-computer-science/',
      sourceNote:
        'Warwick 官方 Computer Science MPhil/PhD 2027 entry 页：2027-10-04 开学；需要签证的申请者截止 2027-08-02；其他入学时间建议至少提前 3 个月申请。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'glasgow-cs-phd-2027-funding',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Glasgow',
      programme: 'Computing Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年（兼读 6–8 年）',
      intakeLabel: '2027/28 学年（2027 年 10 月或之后入学）',
      applicantGroup: '申请 2027/28 Computing Science PhD 学生资助的申请者',
      roundName: '2027/28 学生资助轮',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'Glasgow School of Computing Science 已开放 2027 年 10 月入学的学生资助申请。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-31',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-01-31（资助轮）；普通入学可随时申请',
      rolling: true,
      mayCloseEarly: false,
      officialUrl:
        'https://www.gla.ac.uk/schools/computing/postgraduateresearch/prospectivestudents/scholarshipsandfundingopportunities/studentshipinformation/',
      sourceNote:
        'Glasgow School of Computing Science studentship 官方页：2027 年 10 月或之后入学的 PhD 学生资助截止 2027-01-31；普通入学可随时申请。课程页给出 2027/28 国际学费 £33,708。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
