import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 7。
 *
 * QUT 的 Master of Philosophy 是 IF80 校级研究型项目，Information Technology
 * 与 Data Science 是官方列出的两个 study area，不是两个不同课程代码。
 * 2027 国际生年费采用 QUT 2027 International Quick Guide 的 MPhil 项目数；
 * 课程页同时给出全校研究型区间，已在来源说明中保留，避免把区间上限当成项目价。
 */
export const expandedAdmissionsProgrammes51: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1idllsc',
    kind: 'masters',
    region: 'australia',
    university: 'Queensland University of Technology',
    programme: 'Master of Philosophy (Information Technology)',
    subject: '信息技术',
    studyType: 'research',
    studyMode: '全日制 2 年（可 1.5–2 年完成；兼读 4 年）',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$45,600/年',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '听力、阅读、写作、口语均不低于 6.0' },
        { test: 'toefl', minimum: 79, note: '听力 16、阅读 16、写作 19、口语 19' },
        { test: 'pte', minimum: 59, note: '听力 50、阅读 50、写作 51、口语 54' },
      ],
      requiredBackground: [
        '相关学科荣誉学士；或',
        '相关学科普通学士，GPA 至少 5.0/7，并具备院系认可的相关专业或研究经历',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '相关学科荣誉学士可直接满足学历门槛；无荣誉学士者需普通学士 GPA 5.0/7 加院系认可的相关专业/研究经历',
        '录取取决于拟研究项目是否有合适导师与院系资源',
        '完成时间型论文（time-based thesis）与 IFN006 Advanced Information Research Skills',
        '英语 IELTS 6.5（单项 6.0）或 QUT 认可的同等成绩',
      ],
      experience: '普通学士路径要求院系认可的相关专业和/或研究经历。',
      portfolio: '',
      other: [
        '课程代码 IF80；CRICOS 095410G；Gardens Point / Kelvin Grove / External',
        'QUT 官方将 Information Technology 列为 Science 学部的 MPhil study area',
        '国际生 CRICOS 注册学制 2 年，官方写明可在 18 个月–2 年完成',
        '全年可入学（Start any time）；奖学金有独立轮次',
      ],
      sourceUrl: 'https://www.qut.edu.au/courses/master-of-philosophy?international',
      sourceNote:
        '2026-12-14 复核 QUT 官方 Master of Philosophy 国际生页：IF80、CRICOS 095410G、国际生 2 年、全年可入学；入学要求为相关荣誉学士，或普通学士 GPA 5.0/7 加相关专业/研究经历；5.0/7 仅适用于非荣誉学士路径，未把它写成所有申请人的统一门槛；IELTS 6.5（单项 6.0）、TOEFL 79（L16/R16/W19/S19）、PTE 59（L50/R50/W51/S54）。2027 国际生学费采用 QUT 2027 International Quick Guide 的 MPhil A$45,600/年；课程页同时列全校研究型区间 A$39,100–A$47,400，未把区间上限写成项目价。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://www.qut.edu.au/courses/master-of-philosophy?international',
    sourceNote: 'QUT 官方 MPhil 国际生页与 2027 International Quick Guide；Information Technology 为官方 study area。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
  {
    key: 'p_australia_11d4kee',
    kind: 'masters',
    region: 'australia',
    university: 'Queensland University of Technology',
    programme: 'Master of Philosophy (Data Science)',
    subject: '数据科学',
    studyType: 'research',
    studyMode: '全日制 2 年（可 1.5–2 年完成；兼读 4 年）',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$45,600/年',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '听力、阅读、写作、口语均不低于 6.0' },
        { test: 'toefl', minimum: 79, note: '听力 16、阅读 16、写作 19、口语 19' },
        { test: 'pte', minimum: 59, note: '听力 50、阅读 50、写作 51、口语 54' },
      ],
      requiredBackground: [
        '相关学科荣誉学士；或',
        '相关学科普通学士，GPA 至少 5.0/7，并具备院系认可的相关专业或研究经历',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '相关学科荣誉学士可直接满足学历门槛；无荣誉学士者需普通学士 GPA 5.0/7 加院系认可的相关专业/研究经历',
        '录取取决于拟研究项目是否有合适导师与院系资源',
        '完成时间型论文（time-based thesis）与 IFN006 Advanced Information Research Skills',
        '英语 IELTS 6.5（单项 6.0）或 QUT 认可的同等成绩',
      ],
      experience: '普通学士路径要求院系认可的相关专业和/或研究经历。',
      portfolio: '',
      other: [
        '课程代码 IF80；CRICOS 095410G；Gardens Point / Kelvin Grove / External',
        'QUT 官方将 Data Science 列为 Science 学部的 MPhil study area',
        '国际生 CRICOS 注册学制 2 年，官方写明可在 18 个月–2 年完成',
        '全年可入学（Start any time）；奖学金有独立轮次',
      ],
      sourceUrl: 'https://www.qut.edu.au/courses/master-of-philosophy?international',
      sourceNote:
        '2026-12-14 复核 QUT 官方 Master of Philosophy 国际生页：Data Science 是官方列出的 study area；IF80、CRICOS 095410G、国际生 2 年、全年可入学；入学与英语要求同 MPhil 校级标准。2027 国际生学费采用 QUT 2027 International Quick Guide 的 MPhil A$45,600/年；课程页全校研究型区间为 A$39,100–A$47,400。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://www.qut.edu.au/courses/master-of-philosophy?international',
    sourceNote: 'QUT 官方 MPhil 国际生页与 2027 International Quick Guide；Data Science 为官方 study area。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
];
