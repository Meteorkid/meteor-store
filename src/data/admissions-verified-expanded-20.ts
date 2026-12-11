import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * G5 经济学 2027/28 P1。
 *
 * 只写官网项目页能逐条对上的字段：
 * - Oxford MPhil in Economics：21 个月、Home £29,130/年、Overseas £34,850/年、2027-01-26 / 2027-03-02 两轮；
 * - Cambridge MPhil in Economics：9 个月、Home £32,022 / Overseas £46,128、2027-02-02 截止、High II.i / GPA 3.6、GRE 强制（非英国本科）；
 * - LSE MSc Economics：10 个月、£43,100、滚动录取、GRE 仅非英国经济学本科必需；
 * - UCL MSc Economics：1 年、International £40,800、2027-05-21 截止、GRE Q162+（非英国本科）；
 * - Imperial MSc Economics & Strategy for Business：12 个月、£48,000、四轮（2026-09-29 至 2027-04-28）。
 *
 * Cambridge 学费取自官方 financial_tracker API（2027/28 UCF），不是第三方页面金额。
 */
export const expandedAdmissionsProgrammes20: AdmissionsProgramme[] = [
  {
    key: 'p_uk_ad63em',
    kind: 'masters',
    region: 'uk',
    university: 'University of Oxford',
    programme: 'MPhil in Economics',
    subject: '经济学',
    studyType: 'research',
    studyMode: '全日制 21 个月',
    durationMonths: 21,
    tuitionText: '2027/28：Home £29,130/年；Overseas £34,850/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: 3.6,
      gpaScale: 4,
      english: [
        { test: 'ielts', minimum: 7.5, note: 'Higher level：总分 7.5，单项不低于 7.0' },
        { test: 'toefl', minimum: 110, note: '听力 22、阅读 24、口语 25、写作 24；2026-01-21 起新制 TOEFL 暂不接受，需等官方复核' },
      ],
      requiredBackground: [
        'First-class 或 strong upper second-class 经济学荣誉学位',
        '需证明较强的量化准备；美国本科 GPA 通常至少 3.6/4.0',
      ],
      prerequisites: [
        '入学前具备至少一门编程语言的工作知识',
        '非英国/爱尔兰本科必须提交 GRE',
      ],
      manualHardRequirements: [
        'First-class 或 strong upper second-class 经济学荣誉学位；美国 GPA 3.6/4.0，且量化背景强',
        '非英国/爱尔兰本科必须提交 GRE；有竞争力分数通常为 Verbal 160、Quant 164、Analytical 4.5',
        '英语 Higher level：IELTS 7.5（单项 7.0）或 TOEFL 110（L22/R24/S25/W24）',
        '3 位推荐人，建议 3 封学术推荐；可接受 1 封职业推荐',
        'CV + 个人陈述（最多 800 词）+ 写作样本（最多 2,000 词）',
        '奖学金轮截止 2027-01-26 12:00 UK；最终轮截止 2027-03-02 12:00 UK',
        '2027/28 学费：Home £29,130/年，Overseas £34,850/年；申请费 £75',
        '学制 21 个月，2027-09-27 开学；入学前应会至少一门编程语言',
      ],
      experience: '不要求工作经验；学术推荐和写作样本是核心材料。',
      portfolio: '',
      other: [
        '官方明确：2026-01-21 起的新制 TOEFL 在复核完成前不接受',
        '大多数成功申请者 GRE 分数高于最低参考线；GRE 成绩 5 年内有效',
      ],
      sourceUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/mphil-economics',
      sourceNote:
        '2026-12-08 核对牛津 MPhil in Economics 2027-28 官方课程页：21 个月、2027-09-27 开学；Home £29,130/年、Overseas £34,850/年；2027-01-26 12:00 奖学金轮、2027-03-02 12:00 最终轮；first-class/strong 2:1 经济学、GPA 3.6；非英国/爱尔兰本科需 GRE；英语 Higher 7.5（7.0）；3 位推荐人、CV、800 词陈述、2,000 词写作样本；申请费 £75。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/mphil-economics',
    sourceNote: '项目名、学制、两轮截止、学费、GRE/英语门槛、推荐信与写作样本均来自牛津官方 2027-28 课程页；未使用旧年份数据。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_mru4uy',
    kind: 'masters',
    region: 'uk',
    university: 'University of Cambridge',
    programme: 'MPhil in Economics',
    subject: '经济学',
    studyType: 'research',
    studyMode: '全日制 9 个月',
    durationMonths: 9,
    tuitionText: '2027/28：Home £32,022；Overseas £46,128（University Composition Fee）',
    currency: 'GBP',
    requirements: {
      minimumGpa: 3.6,
      gpaScale: 4,
      english: [
        { test: 'ielts', minimum: 7.5, note: '总分 7.5；听力/阅读/写作/口语均不低于 7.0' },
        { test: 'toefl', minimum: 110, note: '总分 110；听力/阅读/写作/口语均不低于 25' },
      ],
      requiredBackground: [
        'High II.i 英国荣誉学位（平均分至少 68%）或同等学历',
        '本科需为经济学，并修过中级微观、宏观和计量经济学',
        '美国本科 GPA 至少 3.6/4.0；其他教育体系通常需处于参考群体前 10%',
      ],
      prerequisites: [
        '非英国本科或伦敦大学国际项目必须提交 GRE；未上传可能自动撤回申请',
      ],
      manualHardRequirements: [
        'High II.i 荣誉学位（平均分至少 68%）或同等学历；美国 GPA 3.6/4.0',
        '本科经济学，且修过中级微观、宏观和计量经济学；商业/会计/管理本科不算足够背景',
        '非英国本科或伦敦大学国际项目必须提交 GRE；未提交可能自动撤回',
        '英语 IELTS 7.5（单项 7.0）或 TOEFL 110（单项 25）',
        '2 位推荐人；成绩单；CV；1,000 字符 Reasons for Applying',
        '2027-02-02 23:59 UK 最终截止；奖学金截止 2026-12-08；可能提前满位',
        '2026-09-09 开放申请，2027-10-01 开学；9 个月全日制',
        '2027/28 University Composition Fee：Home £32,022；Overseas £46,128',
      ],
      experience: '不要求工作经验；课程面向希望成为职业经济学家或继续深造的申请者。',
      portfolio: '',
      other: [
        '官方标注 Study Mode: Taught，但学位为 MPhil；课程含高级微观、宏观、计量与独立研究',
        '官方明确该 MPhil 主要面向一年制硕士后进入职场，不是主要为 PhD 设计',
      ],
      sourceUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/ececmpmec/requirements',
      sourceNote:
        '2026-12-08 核对剑桥 MPhil in Economics 2027 官方课程页与 requirements/finance 页：9 个月、2026-09-09 开放、2027-02-02 截止、2026-12-08 funding deadline；High II.i（68%）、GPA 3.6、中级微观/宏观/计量；非英国本科必须 GRE；IELTS 7.5（7.0）、TOEFL 110（25）；2 封推荐信、CV、1,000 字符陈述。官方 financial_tracker API 返回 2027/28 University Composition Fee：Home £32,022、Overseas £46,128（生活费估算 £15,525 另计）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/ececmpmec/',
    sourceNote: '项目名、9 个月、2027-02-02 截止、学术/ GRE /英语门槛与材料均来自剑桥官方 2027 课程页；学费来自剑桥官方 financial_tracker API，Home £32,022、Overseas £46,128。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_s5rx18',
    kind: 'masters',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programme: 'MSc Economics',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 10 个月',
    durationMonths: 10,
    tuitionText: '2027/28：£43,100（Home/Overseas 同价）',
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
        'First-class 经济学荣誉学位或同等学历',
        '需在经济学与量化课程上有较强成绩：高级微积分、线性代数、计量与统计、中级微观/宏观',
      ],
      prerequisites: [
        '非英国经济学本科必须提交 GRE；通常量化部分至少 164',
      ],
      manualHardRequirements: [
        'First-class 经济学荣誉学位或同等学历，且经济学/量化课程成绩优秀',
        '本科需修过高级微积分、线性代数、计量与统计、中级微观和宏观经济学',
        '非英国经济学本科必须提交 GRE；通常 Quant 至少 164，成绩 5 年内有效',
        '英语 Standard：IELTS 7.0（单项 6.5）或 TOEFL 100（R23/L22/W24/S22）',
        '2 封学术推荐信 + CV + Statement of Academic Purpose（5 个问题，各不超过 200 词）',
        '无固定截止，滚动审理至满；奖学金截止 2027-04-22',
        '2027/28 学费 £43,100；押金通常为学费 10%',
        '10 个月全日制；2027 年 8 月下旬开始数学与统计先修课',
      ],
      experience: '不要求工作经验；实习或研究经历可作为补充，但不替代学术要求。',
      portfolio: '',
      other: [
        '2025 申请季 874 人申请、136 人入学，比例约 6:1',
        'MSc Economics 与 MSc Econometrics and Mathematical Economics 不应同时申请',
      ],
      sourceUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-economics',
      sourceNote:
        '2026-12-08 核对 LSE MSc Economics 2027/28 官方项目页：10 个月、£43,100、无固定截止滚动至满、奖学金截止 2027-04-22；first-class 经济学 + 高级微积分/线代/计量/统计/中级微观宏观；非英国经济学本科需 GRE（通常 Q164）；2 封学术推荐信、CV、5 问 Statement；英语 Standard 来自 LSE 官方 2027/8 表。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/msc-economics',
    sourceNote: '项目名、10 个月、£43,100、滚动录取、GRE 规则、推荐信与英语门槛均来自 LSE 官方 2027/28 页面；未写不存在的轮次日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1vjc04y',
    kind: 'masters',
    region: 'uk',
    university: 'University College London',
    programme: 'MSc Economics',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：UK £28,900/年；International £40,800/年',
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
        'Upper second-class 经济学本科荣誉学位，且含大量量化课程',
        '统计、数学、物理等其他量化专业也可被考虑',
      ],
      prerequisites: [
        '本科主要在英国以外完成的申请人必须提交 GRE，Quant 不低于 162',
      ],
      manualHardRequirements: [
        'Upper second-class 经济学本科，含大量量化内容；统计/数学/物理等量化专业可考虑',
        '本科主要在英国以外完成必须提交 GRE，Quant 162+',
        '英语 Level 2：IELTS 7.0（单项 6.5）或 TOEFL 96（R/W24, L/S22）',
        '所有申请人截止 2027-05-21 17:00 UK；2026-10-19 开放',
        '2027/28 学费：UK £28,900/年；International £40,800/年；海外押金 10%',
        '2 封推荐信 + 个人陈述；申请费 £90',
        '1 个日历年全日制，2027 年 9 月开学，伦敦 Bloomsbury',
        '每个申请季最多申请 2 个 UCL 研究生项目',
      ],
      experience: '不要求工作经验；个人陈述需说明数学、统计、编程或数据分析能力。',
      portfolio: '',
      other: [
        '课程含 8 门授课模块 + 研究论文；开学前需完成线上数学与统计基础模块',
        '官方页面 Key information 标注 Open，但页面底部同时有“closed for applications”文案；以截止日期为准，提交前再核对',
      ],
      sourceUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/economics-msc',
      sourceNote:
        '2026-12-08 核对 UCL Economics MSc 2027/28 官方课程页：1 个日历年、UK £28,900/年、International £40,800/年、2027-05-21 17:00 截止；Upper second 经济学/量化本科；非英国本科 GRE Q162+；2 封推荐信、个人陈述、£90 申请费；英语 Level 2。页面同时出现 Open 与 closed 文案，未据此宣称开放状态。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/economics-msc',
    sourceNote: '项目名、1 年、两档学费、2027-05-21 截止、GRE Q162+、推荐信与英语门槛均来自 UCL 官方 2027/28 页面；未使用 2026/27 旧页数据。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_mstrqd',
    kind: 'masters',
    region: 'uk',
    university: 'Imperial College London',
    programme: 'MSc Economics & Strategy for Business',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 12 个月',
    durationMonths: 12,
    tuitionText: '2027/28：£48,000（12 个月）',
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
        'First 或 upper second-class 本科，专业为经济学、商业或金融',
        '本科需含微观、宏观经济学入门课程，以及微积分、统计和线性代数',
      ],
      prerequisites: [
        '需在申请表中填写 Quantitative Experience Statement，列最多 5 门量化课程',
      ],
      manualHardRequirements: [
        'First 或 upper second-class 本科，专业为经济学/商业/金融',
        '本科含微观、宏观入门，以及微积分、统计、线性代数；需提交量化经历陈述',
        'GMAT 不强制：GMAT Focus 55th percentile 或 GMAT 600（当前平均 666）；GRE Quant 159 可加分',
        '英语 IELTS 7.0（单项 6.5）、TOEFL 100（单项 22）或 Duolingo 125（单项 115）',
        '2 位推荐人：2 位学术，或 1 位学术 + 1 位职业',
        '3 篇 essay（350/500/500 词）+ CV + 在线面试',
        '四轮截止：2026-09-29、2027-01-06、2027-03-10、2027-04-28',
        '2027/28 学费 £48,000；押金 £7,000；申请费 £125',
      ],
      experience: '不强制工作经验；相关实习或全职经验可增强申请。',
      portfolio: '',
      other: [
        '2027 年 8 月开学，12 个月全日制',
        '官方明确 2027 intake 申请已开放；四轮均为 23:59 UK time',
      ],
      sourceUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/admissions/',
      sourceNote:
        '2026-12-08 核对帝国理工商学院 MSc Economics & Strategy for Business 2027 官方项目/admissions/fees 页：12 个月、£48,000、押金 £7,000、申请费 £125；四轮 2026-09-29、2027-01-06、2027-03-10、2027-04-28；first/upper second 经济/商业/金融；GMAT Focus 55th percentile / GMAT 600；IELTS 7.0（6.5）、TOEFL 100（22）或 Duolingo 125（115）；2 封推荐信、3 篇 essay、面试。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.imperial.ac.uk/business-school/masters/economics-strategy-business/',
    sourceNote: '项目名、12 个月、£48,000、四轮、GMAT/英语门槛、推荐信、essays 与面试均来自帝国理工官方 2027 页面；未写官网未列的 16 个月选项。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
