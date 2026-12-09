import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

/**
 * St Andrews / Bath 计算机 PhD 的 2027/28 节点。
 *
 * St Andrews 没有统一截止，只有各 studentship 轮次；Bath 的规则是“开学前 3 个月”，
 * 这里按最常见的 2027 年 9 月入学折算成 2027-06-30，并在文案里保留其他 start date 的算法。
 */
export const ukCsPhdRounds4: MastersRoundInput[] = [
  {
    id: 'st-andrews-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of St Andrews',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年',
      intakeLabel: '2027/28 学年',
      applicantGroup: '2027/28 Computer Science PhD 申请者',
      roundName: '2027 滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote: 'St Andrews School of Computer Science 已开放 2027/28 PGR 申请。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '无统一截止；学生资助按各 advertised round 截止，非资助申请按个案处理',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.st-andrews.ac.uk/computer-science/prospective/pgr/how-to-apply/',
      sourceNote:
        'St Andrews 官方 PGR how-to-apply：有 advertised closing date 的 studentship 在截止后统一处理；非公告轮次申请可按个案考虑，也可能被要求撤回后重投。学校未设 PhD 统一申请截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'bath-cs-phd-2027-september',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Bath',
      programme: 'Computer Science PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制通常 4 年（最短 2 年，最长 4 年）',
      intakeLabel: '2027/28 学年（多数 2027 年 9 月入学）',
      applicantGroup: '拟 2027 年 9 月入学的 Computer Science PhD 国际申请者',
      roundName: '2027 年 9 月入学国际生截止',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Bath 官方课程页已开放申请，可随时入学，多数学生选择 9 月。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-06-30',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-06-30（国际生，拟 2027 年 9 月入学）；其他 start date 按开学前 3 个月倒推',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.bath.ac.uk/courses/postgraduate-research/phd-computer-science-full-time/',
      sourceNote:
        'Bath 官方 Computer Science PhD 课程页：国际生须在 intended start date 前 3 个月申请；以 2027 年 9 月入学计，截止为 2027-06-30。英国生为开学前 2 个月。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
