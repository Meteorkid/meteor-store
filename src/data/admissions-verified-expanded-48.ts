import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 4。
 *
 * Adelaide University 的 MPhil 是全校统一的研究型学位（MRPHL），
 * 计算机科学是其中可选的学科方向；不把它改名成不存在的 “MPhil in Computer Science”。
 */
export const expandedAdmissionsProgrammes48: AdmissionsProgramme[] = [
  {
    key: 'p_australia_w9sywx',
    kind: 'masters',
    region: 'australia',
    university: 'Adelaide University',
    programme: 'Master of Philosophy',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$53,700/年（官网指示性年费）',
    currency: 'AUD',
    requirements: {
      minimumGpa: 65,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: '阅读、听力、口语、写作均不低于 6.0' },
      ],
      requiredBackground: [
        '授课型硕士（AQF 9），WAM ≥ 65 或 7 分制 GPA ≥ 5.0，且含至少 0.5 年全日制研究训练、该部分 WAM ≥ 75 或 GPA ≥ 6.0',
        '或 4 年荣誉学士 / 研究生文凭（AQF 8），WAM ≥ 65 或 GPA ≥ 5.0，且含至少 0.5 年全日制研究训练、该部分 WAM ≥ 75 或 GPA ≥ 6.0',
        '或研究技能研究生证书（AQF 8），WAM ≥ 75 或 GPA ≥ 6.0，并有认可的专业经验',
        '或同等学历与研究经验的组合',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '前置学历须与拟研究领域相关，除非获 Pro Vice Chancellor 豁免',
        '必须有合适的导师组和资源接收，研究计划需与导师确认',
        '英语 IELTS 6.5（阅读/听力/口语/写作均 6.0）',
      ],
      experience: '',
      portfolio: '',
      other: [
        '100% 研究型，96 学分，核心为 Research Project（AUXX7001），无论文课程',
        '2027 年 1 月、7 月两次入学；官网未给统一申请截止日',
        '2027 国际生指示性年费 A$53,700；计算机科学属于该费率档',
        '项目代码 MRPHL，CRICOS 116009E',
      ],
      sourceUrl: 'https://adelaide.edu.au/study/degrees/master-of-philosophy/',
      sourceNote:
        '2026-12-13 复核 Adelaide University 官方 Master of Philosophy 2027 国际生页面：2 年全日制、96 学分、100% 研究型；入学要求为授课型硕士或 4 年荣誉学士/研究生文凭，整体 WAM ≥ 65（或 GPA ≥ 5.0），且至少 0.5 年全日制研究训练、该部分 WAM ≥ 75（或 GPA ≥ 6.0），或研究技能研究生证书 WAM ≥ 75 加专业经验；英语 IELTS 6.5（各项 6.0）；2027 国际生指示性年费 A$53,700（计算机科学费率档）；1 月、7 月入学，项目代码 MRPHL，CRICOS 116009E。官网未给统一截止日，未补造日期。',
      verifiedOn: '2026-12-13',
      isDemo: false,
    },
    officialUrl: 'https://adelaide.edu.au/study/degrees/master-of-philosophy/',
    sourceNote: '项目级要求与 2027 国际生年费来自 Adelaide University 官方 Master of Philosophy 页面。',
    verifiedOn: '2026-12-13',
    isDemo: false,
  },
];
