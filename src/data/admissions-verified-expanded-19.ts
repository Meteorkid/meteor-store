import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * G5 金融硕士 2027/28 P1。
 *
 * 只写官网项目页能逐条对上的字段：
 * - Cambridge Master of Finance 2027 entry：£65,500、滚动至 2027-05-31、2 年毕业后金融工作经验；
 * - Imperial MSc Finance 2027 entry：£54,000、四轮（2026-09-29 至 2027-04-28）；
 * - LSE MSc Finance (full-time) 2027/28：£53,600、无固定截止、滚动至满；
 * - UCL Finance MSc 2027/28：£48,250、11 个月、签证/非签证两条截止。
 *
 * Oxford MSc Financial Economics 的 live 项目页仍是 2026 entry（£62,920、2025/26 轮次），
 * 因此本轮不写 Oxford P1；目录只把错误的 MSc in Finance 更正为 MSc in Financial Economics、9 个月。
 */
export const expandedAdmissionsProgrammes19: AdmissionsProgramme[] = [
  {
    key: 'p_uk_qaj1ci',
    kind: 'masters',
    region: 'uk',
    university: 'University of Cambridge',
    programme: 'Master of Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：£65,500（Home/Overseas 同价）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: '总分 7.0；阅读 6.5，听力/口语/写作 7.0' },
        { test: 'toefl', minimum: 100, note: '2026-01-21 前考试；各项不低于 25' },
        { test: 'toefl', minimum: 5.5, note: '2026-01-21 起新版 TOEFL；至少两项 5.5，单项不低于 5.0' },
      ],
      requiredBackground: [
        'High 2:1 英国荣誉学位或同等学历；美国 GPA 3.6/4.0',
        '本科专业不限，但需具备数学与统计能力',
      ],
      prerequisites: [],
      manualHardRequirements: [
        'High 2:1 荣誉学位或同等学历（美国 GPA 3.6/4.0）；本科专业不限但要有数学/统计能力',
        '入学前具备至少 2 年毕业后全职金融相关工作经验',
        '英语 IELTS 7.0（阅读 6.5，听力/口语/写作 7.0）或 TOEFL 100（各项 25）',
        '2 封推荐信：1 封学术推荐 + 1 封工作主管推荐',
        '滚动审理，最终截止 2027-05-31；官方不设多轮',
        '2027/28 学费 £65,500；申请费 £120',
        '入围者需参加面试',
        'GMAT/GRE 不强制；学术成绩偏弱或非金融本科时有助于申请，学校保留要求补交的权利',
      ],
      experience: '入学前至少 2 年毕业后全职金融相关工作经验；实习不计入这 2 年。',
      portfolio: '',
      other: [
        '2027 年 9 月开学，学制 1 年',
        '官方明确：GMAT/GRE 不是 mandatory，但可能被要求补交',
      ],
      sourceUrl: 'https://www.jbs.cam.ac.uk/masters-degrees/master-of-finance/',
      sourceNote:
        '2026-12-08 核对剑桥 Judge Business School Master of Finance 2027 entry 项目页与 apply/fees 页：1 年、£65,500、申请费 £120、滚动至 2027-05-31；High 2:1 / GPA 3.6；2 年毕业后金融工作经验；IELTS 7.0（R6.5, L/S/W7.0）或 TOEFL 100（各项 25）；2 封推荐信（学术 + 工作主管）；面试；GMAT/GRE 非强制。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.jbs.cam.ac.uk/masters-degrees/master-of-finance/',
    sourceNote: '项目名、学制、学费、截止、工作经验、推荐信与英语门槛均来自剑桥官方 2027 entry 页面；未写官网未公布的轮次。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_tl2scj',
    kind: 'masters',
    region: 'uk',
    university: 'Imperial College London',
    programme: 'MSc Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：£54,000（12 个月）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: '总分 7.0；单项不低于 6.5' },
        { test: 'toefl', minimum: 100, note: '2026-01-21 前考试；总分 100，单项不低于 22' },
        { test: 'toefl', minimum: 5, note: '2026-01-21 起新版 TOEFL；总分 5.0，单项不低于 5.0' },
        { test: 'duolingo', minimum: 125, note: '总分 125；单项不低于 115' },
      ],
      requiredBackground: [
        '2:1 英国荣誉学位或同等学历，专业需高度量化（数学、工程、经济、统计、物理等）',
        '官网写明 first-class 学位更有竞争力',
      ],
      prerequisites: [
        '需通过帝国理工 MSc Finance 的在线数学测试',
      ],
      manualHardRequirements: [
        '2:1 荣誉学位或同等学历，专业高度量化；first-class 更有竞争力',
        'GMAT Focus 达到 55th percentile；GMAT 10th Edition 不低于 600（当前平均 645）',
        '英语 IELTS 7.0（单项 6.5）、TOEFL 100（单项 22）或 Duolingo 125（单项 115）',
        '2 封推荐信（至少 1 封学术）',
        '四轮截止：2026-09-29、2027-01-06、2027-03-10、2027-04-28',
        '2027/28 学费 £54,000（12 个月）',
        '申请费 £125；录取押金 £7,000',
        '需提交个人陈述、简历、3 篇 essay，并通过面试与在线数学测试',
      ],
      experience: '不强制工作经验；相关实习或全职经验会增强申请。',
      portfolio: '',
      other: [
        '2027 年 8 月开学；12 个月授课型',
        '四轮均为 23:59 UK time；每轮截止后约 6 周内出结果',
        '官方提醒：非量化本科背景通常不具备竞争力',
      ],
      sourceUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/admissions/',
      sourceNote:
        '2026-12-08 核对帝国理工商学院 MSc Finance 2027 entry 官方 admissions 页（live）：12 个月、£54,000；四轮 2026-09-29、2027-01-06、2027-03-10、2027-04-28；2:1 高度量化背景、first-class 优先；GMAT Focus 55th percentile / GMAT 600；IELTS 7.0（6.5）、TOEFL 100（22）或 Duolingo 125（115）；2 封推荐信、3 篇 essay、面试、数学测试；申请费 £125、押金 £7,000。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/finance/',
    sourceNote: '项目名、学制、£54,000 学费、四轮日期、GMAT/英语门槛、推荐信、面试与数学测试均来自帝国理工官方 2027 entry admissions 页面；未写官网未列的 16 个月选项费用。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_uc3mhg',
    kind: 'masters',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 10 个月',
    durationMonths: 10,
    tuitionText: '2027/28：£53,600（Home/Overseas 同价）',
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
        'Upper second class（2:1）荣誉学位或同等学历，专业不限',
        '需具备良好量化能力，并至少学过 A-level 数学或同等内容',
      ],
      prerequisites: [
        'A-level 数学或同等水平；课程使用基础微积分与统计',
      ],
      manualHardRequirements: [
        '2:1 荣誉学位或同等学历，专业不限；录取者多数为一等学位',
        '需具备良好量化能力，至少达到 A-level 数学或同等水平',
        '非英国本科学位必须提交 GMAT/GRE（GMAT 优先）；英国本科建议提交',
        '英语 Standard：IELTS 7.0（各项 6.5）或 TOEFL 100（R23/L22/W24/S22）',
        '2 封学术推荐信 + CV + statement of academic purpose',
        '无固定申请截止，滚动审理至满；奖学金截止 2027-04-22',
        '2027/28 学费 £53,600；押金为学费 15%，分两期',
        '2027/28 学制 10 个月；8 月下旬开始必修 pre-sessional',
      ],
      experience: '不要求工作经验；实习或全职经历可增强申请。',
      portfolio: '',
      other: [
        '2025 申请季 1,704 人申请、160 人入学，比例约 11:1',
        'MSc Finance 与 MSc Finance and Private Equity 不能同时作为第一、第二志愿',
      ],
      sourceUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-finance-full-time',
      sourceNote:
        '2026-12-08 核对 LSE MSc Finance (full-time) 2027/28 官方项目页：10 个月、£53,600、无固定截止滚动至满、奖学金截止 2027-04-22；2:1 任何专业 + A-level 数学；非英国学位必须 GMAT/GRE；2 封学术推荐信、CV、statement；英语 Standard 来自 LSE 官方 English language requirements 2027/8 表。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-finance-full-time',
    sourceNote: '项目名、10 个月、学费、滚动录取、GMAT/GRE 规则、推荐信与英语门槛均来自 LSE 官方 2027/28 页面；未写不存在的轮次日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_8ljkd6',
    kind: 'masters',
    region: 'uk',
    university: 'University College London',
    programme: 'MSc Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 11 个月',
    durationMonths: 11,
    tuitionText: '2027/28：£48,250（Home/Overseas 同价）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: 'Level 2：总分 7.0，单项不低于 6.5' },
        { test: 'toefl', minimum: 96, note: '2026-01-21 前考试；阅读/写作 24，听力/口语 22' },
        { test: 'toefl', minimum: 5, note: '2026-01-21 起新版 TOEFL：总分 5.0，单项不低于 4.5' },
      ],
      requiredBackground: [
        'Upper second class 荣誉学位或同等学历',
        '本科需为经济、金融、数学、会计、工程、统计或相关组合；其他专业需证明足够量化能力',
      ],
      prerequisites: [],
      manualHardRequirements: [
        'Upper second class 荣誉学位或同等学历',
        '本科为经济/金融/数学/会计/工程/统计等量化专业；其他专业需证明量化能力',
        '英语 Level 2：IELTS 7.0（单项 6.5）或 TOEFL 96（R/W24, L/S22）',
        'GMAT/GRE 不强制；GRE Quant 162+ 或 GMAT 80th percentile 会增加权重',
        '需要签证的申请人截止 2027-06-25 17:00 UK time',
        '不需要签证的申请人截止 2027-08-27 17:00 UK time',
        '2027/28 学费 £48,250；海外申请人押金为学费 10%',
        '需要 2 封推荐信 + CV；个人陈述可选；申请费 £160',
      ],
      experience: '不要求工作经验；CV 需列明就业/实习日期、职位与公司。',
      portfolio: '',
      other: [
        '2027/28 学制 11 个月，2027 年 9 月开学，授课地点 Canary Wharf',
        'CFA 合作院校，课程覆盖 CFA Level 1/2 大部分主题',
        '每个申请季最多申请 2 个 UCL 研究生项目',
      ],
      sourceUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/finance-msc',
      sourceNote:
        '2026-12-08 核对 UCL Finance MSc 2027/28 官方项目页：11 个月、£48,250、2027-06-25（需签证）/2027-08-27（不需签证）；Upper second 量化本科；GMAT/GRE 非强制；2 封推荐信、CV、可选个人陈述、申请费 £160；英语 Level 2 来自 UCL 官方 English language requirements 2027 表。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/finance-msc',
    sourceNote: '项目名、11 个月、学费、两条截止、学术背景、推荐信与英语门槛均来自 UCL 官方 2027/28 页面；未使用 2026/27 旧页面的截止或学费。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
