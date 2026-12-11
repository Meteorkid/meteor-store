import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-06';

/**
 * 英国 / 澳大利亚 / 新加坡 2027 入学：CS、AI、IT 授课型项目。
 *
 * 这一批同时修正了目录里几个与官网对不上的占位名：
 * - KCL 没有单独的 MSc Computer Science，对应 Advanced Computing MSc；
 * - UNSW 的 Computer Science 旧名已归并，当前可核验的是 Master of Information Technology；
 * - ANU 的 Data Science 是 Master of Computing 的方向，不是独立硕士；
 * - Monash 的 Master of Computer Science（C6008）只在线兼读，不适合作为线下留学目标；
 * - UWA 的 Master of Computer Science 只对已入读学生开放，新生走 Master of Information Technology；
 * - SMU 的 MSc Data Science 在官网没有独立项目，对应 Master of Science in Computing。
 *
 * 只写官网能逐条对上的字段；没有公开的截止日期不补造轮次。
 */
export const expandedAdmissionsProgrammes6: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1lfmgr6',
    kind: 'masters',
    region: 'uk',
    university: "King's College London",
    programme: 'MSc in Advanced Computing',
    subject: '计算机科学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28 国际生 £42,900/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: 65,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 7, note: 'Band B：总分 7.0，单项不低于 6.5' },
      ],
      requiredBackground: ['计算机科学或相关定量学科（数学、统计、物理、自然科学、电子/通用工程、运筹学等）'],
      prerequisites: [
        '扎实的数学基础（微积分、三角、线性代数、向量与矩阵）',
        '编程能力相当于计算机科学本科第一年',
      ],
      manualHardRequirements: [
        '英国高 2:1（65%）或同等国际学历；中国院校按 KCL 名单换算',
        '1 封学术推荐信；毕业 5 年以上可接受职业推荐信',
        '个人陈述需回答 3 个固定问题，每问不超过 250 词',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027/28 国际生学费 £42,900/年',
        '申请费 £130',
        '无固定截止日期，招满即止；建议尽早提交',
      ],
      sourceUrl: 'https://www.kcl.ac.uk/study/postgraduate-taught/courses/advanced-computing-msc/requirements',
      sourceNote:
        'KCL Advanced Computing MSc 2027/28 官方 Requirements 与 Fees 页：高 2:1（65%）、英语 Band B、1 封学术推荐信、个人陈述 3 个固定问题；国际生 £42,900/年、申请费 £130。项目页明确无固定截止日期，招满即止。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.kcl.ac.uk/study/postgraduate-taught/courses/advanced-computing-msc',
    sourceNote: '目录原名“MSc in Computer Science”与 KCL 官网不符，已改为官网正式名 Advanced Computing MSc。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_1p658y6',
    kind: 'masters',
    region: 'australia',
    university: 'UNSW Sydney',
    programme: 'Master of Information Technology',
    subject: '信息技术',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2026 国际生指示性首年 A$63,000；2027 费率以官网为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: 65,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0' },
        { test: 'toefl', minimum: 90, note: '写作 23，阅读/听力/口语 22' },
        { test: 'pte', minimum: 64, note: '单项不低于 54' },
      ],
      requiredBackground: ['相关学科的本科学位（AQF 7 或同等），WAM 至少 65%'],
      prerequisites: [],
      manualHardRequirements: ['WAM 65% 或同等；低于 65% 不保证录取'],
      experience: '',
      portfolio: '',
      other: [
        '2 年全日制，96 UOC，悉尼 Kensington 校区',
        'Term 1 / Term 2 / Term 3 入学；不是所有 Term 都开放',
        '可选 AI、数据库、网络安全、软件工程、网络等 specialisation',
        '2027 Term 2 国际生申请截止 2027-02-25（官网仅列日期）',
      ],
      sourceUrl: 'https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8543',
      sourceNote:
        'UNSW 2027 Handbook Program 8543：2 年全日制、96 UOC、相关学科 WAM 65%；英语要求取自 UNSW 研究生通用标准。2027 Term 2 国际生截止 2027-02-25 见 UNSW Closing Dates 页。学费为 2026 指示性首年，未把旧费率写成 2027 已确认。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.unsw.edu.au/study/postgraduate/master-of-information-technology',
    sourceNote: '目录原名“Master of Computer Science”已不再对应 2027 新生项目；按官网当前项目改为 Master of Information Technology。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_1edo7qh',
    kind: 'masters',
    region: 'australia',
    university: 'The Australian National University',
    programme: 'Master of Computing (Advanced)',
    subject: '计算机科学',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生指示性 A$57,640/年',
    currency: 'AUD',
    requirements: {
      minimumGpa: 6,
      gpaScale: 7,
      english: [
        { test: 'ielts', minimum: 6.5, note: 'ANU 研究生通用要求，单项不低于 6.0；项目页未单列更高要求' },
      ],
      requiredBackground: ['计算机科学、软件工程或相关学科本科学位', '其他 IT / 理学背景（主修计算）按个案评估'],
      prerequisites: [],
      manualHardRequirements: [
        'GPA 6.0/7.0；或相关荣誉学士 GPA 5.0/7.0 / 2A Honours',
        '第二年 COMP8800 高级计算研究项目需提前获得导师批准',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2 年全日制，96 units，含 24 units 高级计算研究项目',
        '7 个 specialisation：AI、Data Science、Cyber Security、Software Engineering 等',
        '2027 国际生指示性 A$57,640/年',
        'GPA 未达 6.0/7.0 会按学期自动转入 Master of Computing',
      ],
      sourceUrl: 'https://programsandcourses.anu.edu.au/2027/program/7722XVCOMP',
      sourceNote:
        'ANU 2027 Program 7722XVCOMP：2 年、96 units、GPA 6.0/7.0，含 COMP8800 研究项目；未达门槛自动转入 Master of Computing。项目页未单列更高英语要求，英语分按 ANU 研究生通用标准标注。学费为 2027 指示性总年费。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://programsandcourses.anu.edu.au/2027/program/7722XVCOMP',
    sourceNote: '目录原名“Master of Data Science”在 ANU 是 Master of Computing 的方向而非独立硕士；按官网改为 Master of Computing (Advanced)。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_l4m30u',
    kind: 'masters',
    region: 'australia',
    university: 'Monash University',
    programme: 'Master of Artificial Intelligence',
    subject: '人工智能',
    studyType: 'taught',
    studyMode: '全日制 1.5–2 年',
    durationMonths: 18,
    tuitionText: '2027 国际生 A$60,040/48 学分（标准全日制年负荷）',
    currency: 'AUD',
    requirements: {
      minimumGpa: 60,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0（Monash Level A）' },
      ],
      requiredBackground: [
        'Entry level 1：任何学科本科学位，平均分至少 60%',
        'Entry level 2（1.5 年）：IT 相关背景，或工程/理学且完成 Python、算法、数据库、计算机体系结构、操作系统、网络、微积分、线性代数、概率统计',
      ],
      prerequisites: [
        '1.5 年制需要上述编程、离散数学/算法、数据库、系统与网络、数学基础',
      ],
      manualHardRequirements: [
        '本科平均分至少 60%（Monash credit）',
        '1.5 年制需相关背景与先修课，否则按 2 年制入学',
      ],
      experience: '',
      portfolio: '',
      other: [
        'Clayton 校区全日制 1.5 或 2 年；2 月 / 7 月开学',
        '2027 国际生 A$60,040/48 学分（标准全日制年负荷）',
        '课程获 Australian Computer Society（ACS）认证',
        '目录不采用纯在线兼读的 Master of Computer Science（C6008）替代本条目',
      ],
      sourceUrl: 'https://www.monash.edu/study/courses/find-a-course/artificial-intelligence-c6007',
      sourceNote:
        'Monash 2027 Master of Artificial Intelligence（C6007）官方课程页：Clayton 线下全日制，1.5 年（相关背景）或 2 年；Entry level 1 平均分 60%，Entry level 2 需指定 IT 先修课；英语 Monash Level A（IELTS 6.5，单项 6.0）；2027 国际生 A$60,040/48 学分。',
      verifiedOn: '2026-12-11',
      isDemo: false,
    },
    officialUrl: 'https://www.monash.edu/study/courses/find-a-course/artificial-intelligence-c6007',
    sourceNote: '目录原名“Master of Computer Science”对应 C6008，但该课程仅在线兼读、不面向国际学生签证；改为线下可读的 Master of Artificial Intelligence（C6007）。',
    verifiedOn: '2026-12-11',
    isDemo: false,
  },
  {
    key: 'p_australia_uzkf3b',
    kind: 'masters',
    region: 'australia',
    university: 'The University of Western Australia',
    programme: 'Master of Information Technology',
    subject: '信息技术',
    studyType: 'taught',
    studyMode: '全日制 1.5–2 年',
    durationMonths: 18,
    tuitionText: '按学分计费；2027 国际生费率以 UWA fee calculator 为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: 65,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0' },
      ],
      requiredBackground: ['本科学位，WAM 至少 65%', '非相关背景需完成最多 24 points conversion units'],
      prerequisites: ['Mathematics Methods ATAR 或同等数学课程'],
      manualHardRequirements: [
        'WAM 65% 或同等',
        '或完成 UWA College Pre-Masters Program 且 WAM 50%',
      ],
      experience: '',
      portfolio: '',
      other: [
        '1.5 年全日制（非相关背景可能 2 年），96 points',
        'Perth Crawley 校区，2 月 / 7 月入学',
        '3 个 specialisation：Applied Computing、AI、Software Systems',
        '学费按学分计，2027 国际生费率以 UWA fee calculator 为准',
      ],
      sourceUrl: 'https://www.uwa.edu.au/study/courses/master-of-information-technology',
      sourceNote:
        'UWA 2027 Master of Information Technology（62510）官方课程页：1.5 年全日制、96 points，WAM 65%；非相关背景需 conversion units；英语 IELTS 6.5（单项 6.0）；数学 Methods ATAR 先修。学费按学分计，未写未核实的总额。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.uwa.edu.au/study/courses/master-of-information-technology',
    sourceNote: '目录原名“Master of Computer Science”仅对已入读学生开放，2027 新生不可申请；改为官网当前开放的 Master of Information Technology。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_singapore_1ecjt75',
    kind: 'masters',
    region: 'singapore',
    university: '新加坡管理大学',
    programme: 'Master of Science in Computing',
    subject: '计算机科学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28 国际生 S$21,800（含 GST；另收年度杂费）',
    currency: 'SGD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: ['相关学科的良好荣誉学士学位'],
      prerequisites: [],
      manualHardRequirements: [
        'GRE 或 GMAT；SMU / NUS / NTU / SUTD 毕业生可豁免',
        '至少 2 封学术推荐信',
        '入围者可能参加面试',
      ],
      experience: '',
      portfolio: '',
      other: [
        '全日制 1 年；兼读 2 年仅限极强申请人',
        '2027/28 国际生学费 S$21,800（含 GST）；2027 年 8 月起另收年度杂费',
        '3 个 track：Data Science & Engineering、Cybersecurity、Software & Cyber-Physical Systems',
        'AY2027-28 Term 1（2027 年 8 月）申请期 2026-11-01 至 2027-04-30',
      ],
      sourceUrl: 'https://computing.smu.edu.sg/mscomputing/admissions-fees-scholarships',
      sourceNote:
        'SMU School of Computing 官方 MSc Computing 招生与学费页：1 年全日制；相关学科良好荣誉学位；GRE/GMAT（SMU/NUS/NTU/SUTD 可豁免）；2 封学术推荐信；2027/28 国际生 S$21,800（含 GST），2027 年 8 月起另收年度杂费。官网未设 TOEFL/IELTS 最低分，非英语授课学位仍需提交成绩。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://computing.smu.edu.sg/mscomputing',
    sourceNote: '目录原名“MSc in Data Science”在 SMU 官网没有独立项目；按官网改为 Master of Science in Computing。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
