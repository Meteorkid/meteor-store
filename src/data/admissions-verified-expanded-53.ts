import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 9。
 *
 * UQ 的 Master of Philosophy（7500）是跨学科研究型硕士，2027 年按四个研究季度入学。
 * 项目页把入学要求、英语门槛、EOI 流程写得很完整；学费只说明"按学科与学习负荷计费"，
 * 没有公布单一数字，因此本记录不编造年费，只写官网可核对的口径。
 */
export const expandedAdmissionsProgrammes53: AdmissionsProgramme[] = [
  {
    key: 'p_australia_13um2eb',
    kind: 'masters',
    region: 'australia',
    university: 'The University of Queensland',
    programme: 'Master of Philosophy (MPhil)',
    subject: '研究型硕士（自选方向）',
    studyType: 'research',
    studyMode: '全日制 1.5–2 年；可兼读',
    durationMonths: 24,
    tuitionText: '官网未公布单一年费：学费按学科、学习负荷与授课方式计费；可申请 UQ 学费奖学金（UQGSS-T）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '各项不低于 6.0；临床类项目要求 7.0 且各项 7.0' },
      ],
      requiredBackground: [
        '经认可的学士学位，至少达到荣誉二等二级（Honours Class IIB）或同等水平，并包含相关研究经历；或',
        '研究生学位（至少 1 年全日制或同等），UQ 7 分制总 GPA 达到 5，并具备相关经历、经院长批准；或',
        '学士学位加至少 2 年可证明的相关经历，经院长批准；或',
        '其他能证明达到入学标准的学历或经历',
      ],
      prerequisites: [
        '需提供研究能力证据：修过研究方法类课程（不少于 1 个 unit，例如占 2 unit 课程的 50%），和/或',
        '完成有独立评分书面报告、总量相当于 UQ 2 个 unit 的 supervised research project',
      ],
      manualHardRequirements: [
        '必须先找到并确认论文导师，才能提交申请',
        '先递交 EOI（意向表达），导师认可后才会被邀请提交正式申请',
        '部分学院会额外要求研究计划书等材料，需与导师确认',
        '按学科对应两个 CRICOS 代码：0100215（含信息技术、管理与商科等）与 0100216（含工程、理学等），签证时以实际项目归属为准',
      ],
      experience:
        '可用学术论文、面向产业/政府/企业的研究报告、公开发表的创作作品集，或能证明独立执行项目的行业经历来补足研究经历。',
      portfolio: '',
      other: [
        '2027 年四个研究季度入学：1 月 1 日、4 月 1 日、7 月 1 日、10 月 1 日',
        '官方说明研究型学位申请可随时提交；奖学金与具体项目另有独立截止日',
        '建议至少提前 6 个月申请，签证审理通常按 12 周预估',
        '论文约 4 万字并需口试；部分情况可用替代形式提交',
      ],
      sourceUrl: 'https://study.uq.edu.au/study-options/programs/master-philosophy-7500',
      sourceNote:
        '2026-12-14 复核 UQ 官方 Master of Philosophy（7500）2027 页面：1.5–2 年全日制，Dutton Park/Gatton/Herston/St Lucia，四个研究季度入学；入学要求为荣誉 IIB 以上并含相关经历、或研究生学位 GPA 5/7、或学士加 2 年相关经历；IELTS 6.5（各项 6.0），临床类 7.0；必须先联系导师并先递交 EOI。学费页只写"按学科、学习负荷与授课方式计费"，未给单一数字；另提供学费奖学金 UQGSS-T。2027 项目页另注明研究型学位可随时提交申请。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://study.uq.edu.au/study-options/programs/master-philosophy-7500',
    sourceNote:
      'UQ 官方 2027 项目页（7500）与项目目录页：入学要求、英语门槛、EOI 流程、四个研究季度均可逐条核对；学费未公布单一数字，页面明确按学科与学习负荷计费。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
];