import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 2。
 *
 * UWA 的 MPhil 是通用研究型学位，计算机方向以“有导师与资源接收”为前提；
 * 不把授课型 Master of Data Science 的日期或英语门槛套到这里。
 */
export const expandedAdmissionsProgrammes46: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1m35opw',
    kind: 'masters',
    region: 'australia',
    university: 'The University of Western Australia',
    programme: 'MPhil in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$55,300/年（标准 48 学分/年）',
    currency: 'AUD',
    requirements: {
      minimumGpa: 65,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: 'UWA HDR 英语要求：单项不低于 6.0；不接受 IELTS One Skill Retake 与 TOEFL Home Edition' },
      ],
      requiredBackground: [
        'UWA 荣誉学士或同等学历，最后一年研究成分至少占 25%',
        '或一年制 UWA 研究生学历，研究成分至少占一年总学分 25%',
        '或以第一/主要作者发表的同行评审论文、职业研究经验、作品集等等价研究准备',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '加权平均分至少 65，且研究成分成绩至少 65（UWA 百分制）',
        '必须有 UWA 导师及相应资源接收，研究计划需与导师确定',
        'IELTS 6.5（单项 6.0）或 UWA 认可的同等英语证明',
      ],
      experience: '',
      portfolio: '',
      other: [
        '研究型学位，全日制 2 年、96 学分，以论文答辩为唯一评估方式',
        '2027 国际生年费 A$55,300（课程代码 00710/IC-COMPSC，标准 48 学分/年）',
        'UWA 研究型学位全年可入学，具体轮次与导师接收时间以 Graduate Research School 为准',
        '申请奖学金通常要求 WAM 与研究成分均达到 80',
      ],
      sourceUrl: 'https://www.uwa.edu.au/study/courses/master-of-philosophy',
      sourceNote:
        '2026-12-12 复核 UWA Master of Philosophy 官方课程页与 UWA 2027 International Higher Degree Research 费用表：MPhil 为独立研究型学位，要求足够研究准备（荣誉学士/研究生学历研究成分至少 25%，或等价论文、职业经验、作品集）、WAM 与研究成分均至少 65、导师与资源接收；2027 国际生年费 A$55,300（课程代码 00710/IC-COMPSC，标准 48 学分/年）。英语采用 UWA HDR 要求 IELTS 6.5（单项 6.0）。官网未给固定申请截止日，未补造日期。',
      verifiedOn: '2026-12-12',
      isDemo: false,
    },
    officialUrl: 'https://www.uwa.edu.au/study/courses/master-of-philosophy',
    sourceNote: '项目级要求来自 UWA 官方 Master of Philosophy 课程页；2027 国际生年费来自 UWA 官方 HDR 费用表。',
    verifiedOn: '2026-12-12',
    isDemo: false,
  },
];
