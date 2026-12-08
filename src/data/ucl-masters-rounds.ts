import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * UCL 计算机系与统计系三个 CS/DS 硕士项目的 2027/28 申请窗口。
 *
 * 官方每个项目页给出两个互斥的申请者窗口，不是先后两轮：
 * - 需要签证者：2026-10-19 至 2027-03-22 17:00 UK；
 * - 不需要签证者：2027-08-27，CS 为 10:00 UK，AI/DS 为 17:00 UK。
 * 中国学生通常适用签证窗口；两条都保留，避免把非签证窗口误当成第二轮。
 */
const VERIFIED_ON = '2026-12-08';

type Programme = {
  slug: string;
  programme: string;
  subject: string;
  nonVisaAt: string;
  nonVisaText: string;
};

const programmes: Programme[] = [
  {
    slug: 'cs',
    programme: 'MSc in Computer Science',
    subject: '计算机科学',
    nonVisaAt: '2027-08-27T09:00:00+00:00',
    nonVisaText: '2027-08-27 10:00 UK 时间（不需签证申请者）',
  },
  {
    slug: 'ds',
    programme: 'MSc in Data Science',
    subject: '数据科学',
    nonVisaAt: '2027-08-27T16:00:00+00:00',
    nonVisaText: '2027-08-27 17:00 UK 时间（不需签证申请者）',
  },
  {
    slug: 'aide',
    programme: 'MSc in Artificial Intelligence and Data Engineering',
    subject: '人工智能',
    nonVisaAt: '2027-08-27T16:00:00+00:00',
    nonVisaText: '2027-08-27 17:00 UK 时间（不需签证申请者）',
  },
];

const officialUrl = (slug: string) =>
  `https://www.ucl.ac.uk/study/prospective-students/graduate/courses/${slug === 'aide' ? 'artificial-intelligence-and-data-engineering' : slug === 'cs' ? 'computer-science' : 'data-science'}-msc`;

export const uclMastersRounds: MastersRoundInput[] = programmes.flatMap(programme => {
  const url = officialUrl(programme.slug);
  return [
    {
      id: `ucl-${programme.slug}-2027-visa`,
      intakeYear: 2027,
      region: 'uk',
      status: 'published',
      verifiedOn: VERIFIED_ON,
      details: {
        university: 'University College London',
        programme: programme.programme,
        subject: programme.subject,
        studyType: 'taught',
        studyMode: '全日制 1 年',
        intakeLabel: '2027/28 秋季（2027 年 9 月）',
        applicantGroup: '需要学生签证的申请者（含中国学生）',
        roundName: '签证申请者窗口',
        eventType: 'application',
        opensOn: '2026-10-19',
        openingNote: 'UCL 官方 2027/28 课程页标注申请状态 Open。',
        openingState: 'open',
        deadlineStatus: 'confirmed',
        deadlineOn: '2027-03-22',
        deadlineAt: '2027-03-22T17:00:00+00:00',
        deadlineTimeZone: 'Europe/London',
        deadlineText: '2027-03-22 17:00 UK 时间（需签证申请者）',
        rolling: false,
        mayCloseEarly: false,
        officialUrl: url,
        sourceNote: `UCL 2027/28 ${programme.programme} 官方课程页：需要签证的申请者申请窗口为 2026-10-19 至 2027-03-22 17:00 UK；官方明确逾期不予考虑。`,
      },
    },
    {
      id: `ucl-${programme.slug}-2027-non-visa`,
      intakeYear: 2027,
      region: 'uk',
      status: 'published',
      verifiedOn: VERIFIED_ON,
      details: {
        university: 'University College London',
        programme: programme.programme,
        subject: programme.subject,
        studyType: 'taught',
        studyMode: '全日制 1 年',
        intakeLabel: '2027/28 秋季（2027 年 9 月）',
        applicantGroup: '不需要学生签证的申请者',
        roundName: '非签证申请者窗口',
        eventType: 'application',
        opensOn: '2026-10-19',
        openingNote: 'UCL 官方 2027/28 课程页标注申请状态 Open。',
        openingState: 'open',
        deadlineStatus: 'confirmed',
        deadlineOn: '2027-08-27',
        deadlineAt: programme.nonVisaAt,
        deadlineTimeZone: 'Europe/London',
        deadlineText: programme.nonVisaText,
        rolling: false,
        mayCloseEarly: false,
        officialUrl: url,
        sourceNote: `UCL 2027/28 ${programme.programme} 官方课程页：不需要签证的申请者申请窗口为 2026-10-19 至 ${programme.nonVisaText.replace('（不需签证申请者）', '')}；官方明确逾期不予考虑。`,
      },
    },
  ];
});
