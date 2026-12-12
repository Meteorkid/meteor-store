import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次。
 *
 * 只收录官网 2027 学年页面能逐条对上的项目；不把授课型硕士的截止日期、
 * 学费或英语门槛套到研究型学位上。
 */
export const expandedAdmissionsProgrammes45: AdmissionsProgramme[] = [
  {
    key: 'p_australia_ry3s6x',
    kind: 'masters',
    region: 'australia',
    university: 'The Australian National University',
    programme: 'MPhil in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生指示性 A$58,925/年',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: 'ANU 研究生通用要求：阅读、写作、听力、口语均不低于 6.0' },
      ],
      requiredBackground: [
        '相关四年制本科学位，整体达到 Distinction 或国际同等学历',
        '或含重要研究/论文成分的研究生资格',
        '或学历、研究论文与专业经验的组合，经 ANU 评估达到同等水平',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '四年制本科整体达到 Distinction（High Distinction 通常更有竞争力）',
        '必须先找到愿意接收的 ANU 计算学院导师，并确定研究项目',
        'IELTS 6.5（各项不低于 6.0）',
      ],
      experience: '',
      portfolio: '',
      other: [
        '研究型学位，学制 2 年全日制，最少 96 units；论文最多 60,000 words',
        '2027 国际生指示性学费 A$58,925/年，按标准全日制 48 units/年估算',
        'ANU 计算学院建议先完成 self-assessment 与 pre-application，再提交正式申请',
        '导师是否接收、奖学金与具体入学轮次以 ANU 研究生院和导师确认为准',
      ],
      sourceUrl: 'https://programsandcourses.anu.edu.au/program/8714xmphil',
      sourceNote:
        '2026-12-12 复核 ANU 2027 Program 8714XMPHIL（Master of Philosophy, School of Computing）：2 年全日制、最少 96 units、论文最多 60,000 words；入学要求为相关四年制本科达到 Distinction 或同等研究资格，并须有计算学院导师接收及确定研究项目；2027 国际生指示性学费 A$58,925/年。英语分数采用 ANU 研究生通用要求 IELTS 6.5（各项 6.0），未把授课型项目截止日期套用到研究型申请。',
      verifiedOn: '2026-12-12',
      isDemo: false,
    },
    officialUrl: 'https://programsandcourses.anu.edu.au/program/8714xmphil',
    sourceNote: '项目级要求与 2027 指示性学费来自 ANU 官方 2027 program page；研究型学位需先确认导师与项目。',
    verifiedOn: '2026-12-12',
    isDemo: false,
  },
];
