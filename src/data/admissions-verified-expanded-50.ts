import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 6。
 *
 * RMIT 的 Master of Science (Computer Science) 是 MR221 研究型项目，
 * 不是授课型 Master of Computer Science。2027 国际生年费、入学要求、
 * 研究计划与导师前置要求均来自 RMIT 官方项目页，未用第三方或旧年份数字。
 */
export const expandedAdmissionsProgrammes50: AdmissionsProgramme[] = [
  {
    key: 'p_australia_vzwnpr',
    kind: 'masters',
    region: 'australia',
    university: 'RMIT University',
    programme: 'Master of Science (Computer Science)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年；兼读 4 年',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$40,320/年',
    currency: 'AUD',
    requirements: {
      minimumGpa: 60,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0；RMIT 不接受 at-home / online 成绩' },
        { test: 'toefl', minimum: 79, note: '阅读 13、听力 12、口语 18、写作 21' },
        { test: 'pte', minimum: 58, note: '交际单项不低于 50' },
      ],
      requiredBackground: [
        '相关学科四年制荣誉学士，且包含至少占一学年 25% 的论文、研究项目或研究方法课程',
        '最后一年达到 credit average（RMIT 口径 60% 及以上）',
        '或提供学术资格/研究经历证明，经 Associate Deputy Vice-Chancellor (Research Training and Development) 认可具备研究潜力',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '提交 2–5 页研究计划，包含题目、研究问题、意义、方法及所需资源',
        '申请前必须与拟任 senior / associate supervisor 讨论课题，并在申请中填写导师姓名；未讨论不受理',
        '完成 research integrity、copyright and intellectual property 模块及研究 methods 课程',
        'IELTS 6.5（单项 6.0）或认可同等成绩；不接受家庭版/在线考试',
      ],
      experience: '相关研究经历可作为学历路径之外的补充证据，但是否认可由 RMIT 研究生院评估。',
      portfolio: '研究计划 2–5 页；需说明研究问题、文献背景、意义、方法和资源需求。',
      other: [
        '项目代码 MR221；CRICOS 079697J；Melbourne City 校区',
        '研究方向含人工智能、机器学习、数据科学与分析、分布式系统与网络、启发式优化、信息检索与网络搜索、软件工程',
        '可选 project mode 或 thesis mode，须在申请前与导师讨论',
        '连续申请、滚动入学；奖学金有独立截止日期',
      ],
      sourceUrl: 'https://www.rmit.edu.au/study-with-us/levels-of-study/research-programs/masters-by-research/master-of-science-computer-science-mr221',
      sourceNote:
        '2026-12-13 复核 RMIT 官方 Master of Science (Computer Science) 项目页：MR221、2 年全日制/4 年兼读、2027 国际生 A$40,320/年、IELTS 6.5（单项 6.0）、四年制荣誉学士且研究成分至少 25%、最后一年 credit average（60%），并要求 2–5 页研究计划及申请前联系导师。项目页明确国际生可全年申请、连续入学；奖学金截止日另计。未把授课型 Master of Computer Science 或第三方 2026 费用混入。',
      verifiedOn: '2026-12-13',
      isDemo: false,
    },
    officialUrl: 'https://www.rmit.edu.au/study-with-us/levels-of-study/research-programs/masters-by-research/master-of-science-computer-science-mr221',
    sourceNote: '项目级要求与 2027 国际生年费来自 RMIT 官方 MR221 项目页；滚动入学，官网未给统一课程截止日。',
    verifiedOn: '2026-12-13',
    isDemo: false,
  },
];
