import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 3。
 *
 * 悉尼大学没有单独的“MPhil in Computer Science”课程代码：
 * 计算机科学是 Master of Philosophy (Engineering) 下的研究方向之一，
 * 因此项目名必须用官网的 MPhil (Engineering)，不能改写成不存在的 CS 学位。
 */
export const expandedAdmissionsProgrammes47: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1ik1dlk',
    kind: 'masters',
    region: 'australia',
    university: 'The University of Sydney',
    programme: 'Master of Philosophy (Engineering)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 1–2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$61,300/年（官方指示性年费）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0' },
        { test: 'toefl', minimum: 85, note: '阅读/听力/口语不低于 17，写作不低于 19' },
        { test: 'pte', minimum: 64, note: '单项不低于 60' },
      ],
      requiredBackground: [
        '与拟研究领域相关的荣誉学士学位',
        '或包含独立研究成分（论文、学位论文或研究项目）的授课型硕士学位',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '必须先联系潜在导师并提交 EOI，获邀后才能递交正式申请',
        '计算机科学方向候选人须在第一学期完成 INFO5993 Research Methods in IT',
        '英语 IELTS 6.5（单项 6.0）或同等认可成绩',
      ],
      experience: '',
      portfolio: '',
      other: [
        '研究型学位，全日制 1–2 年；共 4 个研究入学季：1 月、3 月、7 月、10 月',
        '2027 国际生指示性年费 A$61,300；CRICOS 061790D',
        '可选研究方向包含 computer science、data science and computer engineering、robotics and intelligent systems 等',
        '奖学金申请有单独截止日期，需在课程申请之外另行关注',
      ],
      sourceUrl: 'https://www.sydney.edu.au/courses/courses/pr/master-of-philosophy-engineering.html?studentType=international',
      sourceNote:
        '2026-12-13 复核悉尼大学 Master of Philosophy (Engineering) 官方 2027 国际生页面：1–2 年研究型，2027 指示性年费 A$61,300，CRICOS 061790D；入学要求为相关领域荣誉学士或含独立研究成分的授课型硕士；英语 IELTS 6.5（单项 6.0）/ TOEFL 85（R/L/S 17、W 19）/ PTE 64（单项 60）；四个研究入学季为 1 月、3 月、7 月、10 月，需先联系导师并提交 EOI。官网明确 computer science 为研究方向之一，并规定计算机科学候选人完成 INFO5993。官网未给统一申请截止日，未补造日期。',
      verifiedOn: '2026-12-13',
      isDemo: false,
    },
    officialUrl: 'https://www.sydney.edu.au/courses/courses/pr/master-of-philosophy-engineering.html?studentType=international',
    sourceNote: '项目级要求来自悉尼大学官方 2027 国际生 MPhil (Engineering) 页面；计算机科学为官网列出的研究方向。',
    verifiedOn: '2026-12-13',
    isDemo: false,
  },
];
