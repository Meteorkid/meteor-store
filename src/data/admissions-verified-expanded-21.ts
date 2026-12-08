import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * LSE 2027/28 管理、会计与金融 P1。
 *
 * 只写 LSE 官方 2027/28 项目页能逐条对上的字段：
 * - MSc Management, Strategy and Economic Analysis：12 个月、£41,900、滚动录取、GMAT/GRE 全员要求；
 * - MSc Accounting and Finance：10 个月、£45,200、滚动录取、非英国本科必须 GMAT/GRE。
 *
 * 目录里旧的 `MSc in Management` / `MSc in Accounting` 是错误占位，已在本批次同步更正。
 */
export const expandedAdmissionsProgrammes21: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1fl02we',
    kind: 'masters',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Management, Strategy and Economic Analysis',
    subject: '管理学',
    studyType: 'taught',
    studyMode: '全日制 12 个月',
    durationMonths: 12,
    tuitionText: '2027/28：£41,900（Home/Overseas 同价）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: 'Standard：总分 7.0，阅读/听力/写作/口语均不低于 6.5' },
        { test: 'toefl', minimum: 100, note: '阅读 23、听力 22、写作 24、口语 22' },
        { test: 'toefl', minimum: 5.5, note: '新版 TOEFL：总分 5.5，阅读/听力/写作 5，口语 4.5' },
      ],
      requiredBackground: [
        'Upper second-class（2:1）荣誉学位或同等学历',
        '社会科学本科需至少两年（四个学期）经济学课程；工程或科学本科也可申请',
        '需有基础微积分和基础统计的量化训练',
      ],
      prerequisites: [
        '所有申请人必须提交 GMAT 或 GRE',
        'LSE 在读/校友的经济学、经济史、管理、金融、数学专业可豁免；LSE 经济史（不含经济学）与会计金融本科不豁免',
      ],
      manualHardRequirements: [
        'Upper second-class（2:1）荣誉学位；社会科学需至少两年经济学课程，工程/科学亦可',
        '需具备基础微积分和基础统计；项目面向经济学或量化背景申请人',
        '所有申请人必须提交 GMAT 或 GRE；仅 LSE 指定专业在读/校友可豁免',
        '英语 Standard：IELTS 7.0（单项 6.5）或 TOEFL 100（R23/L22/W24/S22）',
        '2 封学术推荐信 + CV + Statement of Academic Purpose',
        '无固定截止，滚动审理至满；奖学金截止 2027-04-22',
        '2027/28 学费 £41,900；押金通常为学费 10%',
        '12 个月全日制，2027-09-27 开学；2025 申请季 713 人申请、85 人入学，约 8:1',
      ],
      experience: '不要求工作经验；适合经验不超过两年的申请者，也欢迎经验更丰富的申请者。',
      portfolio: '',
      other: [
        '项目全称含 Management, Strategy and Economic Analysis，不要把旧目录里的 MSc in Management 当成同一项目',
        '2025/26  cohort：87 人、19 个国籍、平均年龄 23 岁',
      ],
      sourceUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-management-strategy-and-economic-analysis',
      sourceNote:
        '2026-12-09 核对 LSE MSc Management, Strategy and Economic Analysis 2027/28 官方项目页：12 个月、2027-09-27 开学、£41,900、无固定截止滚动至满、奖学金截止 2027-04-22；2:1 社会科学（至少两年经济学）或工程/科学，基础微积分与统计；GMAT/GRE 全员要求，LSE 指定专业可豁免；2 封学术推荐信、CV、Statement；英语 Standard；2025 申请季 713 人申请、85 人入学。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-management-strategy-and-economic-analysis',
    sourceNote: '项目名、12 个月、£41,900、滚动录取、GMAT/GRE 规则、推荐信与英语门槛均来自 LSE 官方 2027/28 项目页；未写官网未公布的固定轮次。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1r29cfu',
    kind: 'masters',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Accounting and Finance',
    subject: '会计学',
    studyType: 'taught',
    studyMode: '全日制 10 个月',
    durationMonths: 10,
    tuitionText: '2027/28：£45,200（Home/Overseas 同价）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: 'Standard：总分 7.0，阅读/听力/写作/口语均不低于 6.5' },
        { test: 'toefl', minimum: 100, note: '阅读 23、听力 22、写作 24、口语 22' },
        { test: 'toefl', minimum: 5.5, note: '新版 TOEFL：总分 5.5，阅读/听力/写作 5，口语 4.5' },
      ],
      requiredBackground: [
        'Upper second-class（2:1）荣誉学位或同等学历，专业为会计与金融或相关领域',
        '通常需修过会计、金融、经济学和量化方法课程',
        '背景不足的强申请者可能被要求先修额外课程',
      ],
      prerequisites: [
        '所有没有英国本科学位的申请人必须提交 GMAT 或 GRE',
        '英国本科但量化能力未在成绩单中体现的申请人，也可能被要求提交 GMAT/GRE',
      ],
      manualHardRequirements: [
        'Upper second-class（2:1）荣誉学位，会计与金融或相关专业',
        '需修过会计、金融、经济学和量化方法；背景不足可能被要求先修课程',
        '非英国本科必须提交 GMAT 或 GRE；英国本科量化不足也可能被要求',
        '英语 Standard：IELTS 7.0（单项 6.5）或 TOEFL 100（R23/L22/W24/S22）',
        '2 封学术推荐信 + CV + Statement of Academic Purpose',
        '无固定截止，滚动审理至满；奖学金截止 2027-04-22',
        '2027/28 学费 £45,200；押金通常为学费 10%',
        '10 个月全日制，2027 年 9 月开学；另有 21 个月非全日制选项',
      ],
      experience: '不要求工作经验；项目适合希望进入会计、金融、管理、咨询、监管或学术领域的申请者。',
      portfolio: '',
      other: [
        'ACCA 认证，并与 CFA Institute 附属；每年提供少量 CFA 项目奖学金',
        '2025 申请季 1,046 人申请、168 人入学，比例约 6:1',
        '官网建议把 MSc Accounting and Finance 明确写为第一志愿；同系项目之间不允许转项目',
      ],
      sourceUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-accounting-and-finance',
      sourceNote:
        '2026-12-09 核对 LSE MSc Accounting and Finance 2027/28 官方项目页：10 个月全日制、£45,200、无固定截止滚动至满、奖学金截止 2027-04-22；2:1 会计金融或相关专业，需会计/金融/经济/量化课程；非英国本科必须 GMAT/GRE；2 封学术推荐信、CV、Statement；英语 Standard；2025 申请季 1,046 人申请、168 人入学。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-accounting-and-finance',
    sourceNote: '项目名、10 个月、£45,200、滚动录取、GMAT/GRE 规则、推荐信与英语门槛均来自 LSE 官方 2027/28 项目页；未把旧目录的 MSc in Accounting 当成同一项目。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
