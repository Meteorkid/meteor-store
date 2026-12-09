import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲研究型博士第二批：ANU 计算学院、Adelaide University 计算机科学方向。
 *
 * 只取 2027 官方项目页/2027 国际学费页能逐条对上的信息：
 * - ANU 2027 program 9714XPHD 明确 4 年、192 units、A$58,925 指示性年费，
 *   并要求 School of Computing 导师愿意指导；HDR 英语按 Table 8。
 * - Adelaide University 2027 international PhD 页明确 4 年、1/7 月开学、
 *   IELTS 6.5（各 6.0），计算机科学所在学科组 2027 指示性年费 A$53,700。
 *   页面只说 applications are open，没有统一截止，因此不造日期。
 */
export const expandedAdmissionsProgrammes35: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1u3ldji',
    kind: 'phd',
    region: 'australia',
    university: 'Adelaide University',
    programme: 'Doctor of Philosophy',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 4 年',
    durationMonths: 48,
    tuitionText: '2027 国际生指示性年费 A$53,700（计算机科学所在学科组）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，阅读/听力/口语/写作各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '研究型硕士学位（AQF level 9）',
        '或授课型硕士/扩展硕士，总 WAM ≥ 65（7 分制 GPA ≥ 5.0），且至少 0.5 年全日制研究训练 WAM ≥ 75（GPA ≥ 6.0）',
        '或 4 年荣誉学士/研究生文凭，总 WAM ≥ 65（GPA ≥ 5.0），且至少 0.5 年全日制研究训练 WAM ≥ 75（GPA ≥ 6.0）',
        '或研究技能研究生证书，总 WAM ≥ 75（GPA ≥ 6.0）并有认可的专业经验',
        '或同等学历与经验的组合',
      ],
      prerequisites: [
        '申请前需确认有合适的导师/导师组和资源支持研究项目；录取以 supervisory panel 可用为前提',
        '研究方向需与所申请学科相关，除非获得 Pro Vice Chancellor Graduate Research Training 或其代表豁免',
        '按 Adelaide University 研究学位申请流程提交学历材料、研究经历与英语证明',
      ],
      manualHardRequirements: [
        '研究型硕士，或授课型硕士 WAM ≥ 65 且研究训练 WAM ≥ 75，或 4 年荣誉学士/研究生文凭 WAM ≥ 65 且研究训练 WAM ≥ 75',
        '或研究技能研究生证书 WAM ≥ 75 并有认可专业经验；或同等学历与经验组合',
        '英语 IELTS 6.5（阅读/听力/口语/写作各 6.0）',
        '录取取决于合适导师组与研究资源，不是达到分数即保证录取',
        '2027 国际生指示性年费 A$53,700（计算机科学所在学科组）',
      ],
      experience:
        '研究训练至少占 0.5 年全日制，且其中至少 50% 需围绕一个聚焦的研究主题；研究型硕士或含论文/研究项目的学历更直接匹配。',
      portfolio: '',
      other: [
        '2027 年 1 月、7 月两次开学',
        '官网写 applications are open，但未列统一申请截止；奖学金轮次另计',
        '国际生可申请 Adelaide University Research Scholarships；获得生活津贴奖学金者同时获得学费减免',
        '计算机科学属于 2027 年 A$53,700 指示性年费学科组',
        '校区包括 Adelaide City、Magill、Mawson Lakes、Mt Gambier、Roseworthy、Waite、Whyalla',
      ],
      sourceUrl: 'https://adelaide.edu.au/study/degrees/2027/doctor-of-philosophy/int/',
      sourceNote:
        '2026-12-09 核对 Adelaide University 2027 international Doctor of Philosophy 页面：4 年全日制、1/7 月开学、IELTS 6.5（各 6.0）、研究型硕士或 WAM 65 + 研究训练 WAM 75 等入学路径、录取取决于导师组与资源；2027 指示性年费 A$53,700 对应 Computer Science 所在学科组。页面未列统一截止，故只写 rolling/待公布。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://adelaide.edu.au/study/degrees/2027/doctor-of-philosophy/int/',
    sourceNote:
      '项目名、学制、开学月、英语与入学背景来自 Adelaide University 2027 国际博士项目页；学费来自同页 2027 Annual Fee 表。没有把“申请开放”写成具体截止日。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_1pjbq44',
    kind: 'phd',
    region: 'australia',
    university: 'Australian National University',
    programme: 'Doctor of Philosophy, School of Computing',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 4 年；192 units',
    durationMonths: 48,
    tuitionText: '2027 国际生指示性年费 A$58,925（48 units/年）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'HDR Table 8：总分 6.5，阅读/听力/写作/口语各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 81,
          note: '2027 年起 TOEFL iBT：总分 81，阅读 16、写作 19、听力 16、口语 19',
        },
        {
          test: 'pte',
          minimum: 64,
          note: '2027 年起 PTE Academic：总分 64，阅读/写作/听力/口语各 60',
        },
      ],
      requiredBackground: [
        '相关领域 4 年制本科学位，或含显著研究论文成分的研究生学历',
        '澳大利亚学士学位至少二等甲级荣誉（First Class Honours 通常更有竞争力），或国际同等学历',
        '或其他含显著研究/论文成分、可被评为同等资格的学位',
        '或学历、研究出版物和专业经验的组合，可被评为同等资格',
      ],
      prerequisites: [
        '必须先在 ANU School of Computing 找到愿意指导的导师，并明确研究项目',
        '按 ANU HDR 申请要求提交研究提案、成绩单、CV、英语证明和推荐人信息',
        '部分申请者会被要求先完成 School of Computing 的 self assessment，再进入 pre-application',
      ],
      manualHardRequirements: [
        '相关领域 4 年制本科或含显著研究论文成分的研究生学历',
        '至少二等甲级荣誉学士或国际同等学历；一等荣誉通常更有竞争力',
        '必须获得 ANU School of Computing 导师支持并明确研究项目',
        '英语 IELTS 6.5（各 6.0）或 TOEFL 81（R16/W19/L16/S19）或 PTE 64（各项 60）',
        '2027 国际生指示性年费 A$58,925（48 units/年）',
      ],
      experience:
        '研究经历、论文/研究项目、出版物和专业经验可作为同等资格的一部分；授课型硕士需有显著研究论文成分。',
      portfolio: '',
      other: [
        '2027 年 2 月、7 月两个主要入学节点',
        'ANU 2027 Round 1 国际奖学金已于 2026-08-31 截止；Round 2 国际生 2027-04-15 截止，2027-08-31 前入学',
        'Round 2 无需单独奖学金申请，提交 HDR 入学申请时选择考虑即可；截止前需完成推荐人报告',
        'School of Computing 学术联系人：Prof Antony Hosking',
        '项目要求提交不超过 100,000 字的博士论文并通过考试',
      ],
      sourceUrl: 'https://programsandcourses.anu.edu.au/program/9714XPHD',
      sourceNote:
        '2026-12-09 核对 ANU 2027 program 9714XPHD：4 年全日制、最少 192 units、二等甲级荣誉/含研究论文的研究生学历等入学路径、必须获得 School of Computing 导师支持；A$58,925 为页面 2027 国际生指示性年费。英语取自 ANU HDR Table 8（2027 年起 TOEFL 81 / PTE 64 口径）。Round 2 国际生 2027-04-15 截止来自 ANU University Research Scholarships 页面。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://programsandcourses.anu.edu.au/program/9714XPHD',
    sourceNote:
      '项目名、4 年学制、192 units、入学背景、导师要求与 2027 指示性年费均来自 ANU 官方 program 页；英语来自 ANU HDR Table 8；奖学金轮次来自 ANU Research Scholarships 页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
