import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 第六批：Exeter、Liverpool。
 *
 * Exeter 的 2027/28 国际学费与 9 月国际生截止日都已公布，可以完整落 P1。
 * Liverpool 的 2027 课程页只把费用段停在 2026/27，因此学费写“待公布”，
 * 不拿旧学年数字冒充 2027/28；其余学制、英语、材料清单均可逐条核对。
 */
export const expandedAdmissionsProgrammes32: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1wulvji',
    kind: 'phd',
    region: 'uk',
    university: 'University of Exeter',
    programme: 'MPhil/PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制最长 4 年；可兼读',
    durationMonths: 48,
    tuitionText: '2027/28 国际 £29,700/年；英国学费待公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6,
          note: 'Profile A：总分 6.0，各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 87,
          note: '2026 年 1 月前考试：总分 87，写作/听力/阅读/口语均不低于 21；新版考试总分 4.0，单项不低于 4.0',
        },
        {
          test: 'pte',
          minimum: 64,
          note: 'PTE Academic：总分 64，各交际技能不低于 64',
        },
      ],
      requiredBackground: [
        '通常要求英国 2:1 荣誉学位或同等学历',
        '相关个人、专业或教育经历可作为补充证据；最终由院系评估',
      ],
      prerequisites: [
        '必须提交研究提案，说明明确的研究问题、目标、方法、创新点和时间计划',
        '强烈建议在正式申请前联系潜在导师，确认其能指导该课题',
        '申请材料含研究提案、学术 CV 与支持文件；多数项目不设面试',
      ],
      manualHardRequirements: [
        '通常要求英国 2:1 荣誉学位或同等学历',
        '英语 Profile A：IELTS 6.0（单项 6.0）或 TOEFL 87 / PTE 64 等等效成绩',
        '2027/28 学年入学；2027 年 9 月、1 月或 4 月开学',
        '拟 2027 年 9 月入学的国际生截止 2027-06-30',
        '必须提交研究提案；申请前强烈建议联系潜在导师',
        '2027/28 国际学费 £29,700/年；英国学费待公布',
      ],
      experience: '不强制工作经验；研究提案质量、本科成绩和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        'PhD 全日制最长 4 年，兼读按 0.5–0.9 FTE 折算',
        '研究领域含 AI、计算机视觉、网络安全、数据与网络科学、演化计算、HPC 与机器学习',
        '9 月截止后至 10 月 1 日前提交的申请会被转入 1 月入学考虑',
        '学校通常目标在收到完整申请后 20 个工作日内给出决定',
      ],
      sourceUrl: 'https://www.exeter.ac.uk/study/pg-research/degrees/computerscience/',
      sourceNote:
        '2026-12-09 核对 Exeter Computer Science 研究学位页、2027/28 学费段、Profile A 英语页和 research 申请页：MPhil/PhD Computer Science；全日制最长 4 年、可兼读；2027/28 国际 £29,700、英国待公布；通常 2:1；IELTS 6.0（单项 6.0）、TOEFL 87（21）、PTE 64（64）；9 月国际生截止 2027-06-30；需研究提案，强烈建议先联系导师。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.exeter.ac.uk/study/pg-research/degrees/computerscience/',
    sourceNote:
      '项目名、学制、开学时间、研究方向和 2027/28 国际学费来自 Exeter 官方研究学位页；英语门槛来自 Profile A；截止日与材料来自 research 申请页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_18rrz92',
    kind: 'phd',
    region: 'uk',
    university: 'University of Liverpool',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2–4 年（兼读 4–6 年）',
    durationMonths: 36,
    tuitionText: '2027/28 国际与英国学费待公布；以 offer 为准',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，各单项不低于 5.5',
        },
        {
          test: 'toefl',
          minimum: 88,
          note: '2026 年 1 月 20 日前考试：总分 88，听力 20、写作 20、阅读 20、口语 22；2026 年 1 月 21 日起新版总分 4.5，单项不低于 4.0',
        },
        {
          test: 'pte',
          minimum: 61,
          note: 'PTE Academic：总分 61，各单项不低于 59',
        },
      ],
      requiredBackground: [
        '计算机科学或相关学科 2:1 荣誉学位（或国际同等学历）',
      ],
      prerequisites: [
        '申请流程第一步是确定潜在导师；可联系系里协助匹配',
        '需提交研究提案、个人陈述、CV、成绩单与学位证',
        '申请材料列两名拟议导师联系方式与两位推荐人',
      ],
      manualHardRequirements: [
        '计算机科学或相关学科 2:1 荣誉学位',
        '英语 IELTS 6.5（单项 5.5）或 TOEFL 88 / PTE 61 等等效成绩',
        '2027/28 学年入学；全年可申请、全年可入学',
        '需提交研究提案、个人陈述、CV、成绩单和两位推荐人',
        '申请前需先确定潜在导师，并在材料中列两名拟议导师',
        '2027/28 国际与英国学费待公布，以 offer 为准',
      ],
      experience: '不强制工作经验；研究提案、本科成绩、推荐信和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        'PhD / MPhil 全日制 2–4 年、兼读 4–6 年',
        '研究强项含算法、人工智能、机器人、数据挖掘、AI 验证与跨学科计算',
        '设有 smARTLab 机器人实验室与 Software Lab',
        '课程页费用段仍写 2026/27，2027/28 金额尚未发布，因此不写入旧数字',
      ],
      sourceUrl: 'https://www.liverpool.ac.uk/courses/2027/computer-science-phd',
      sourceNote:
        '2026-12-09 核对 Liverpool 2027 入学 Computer Science PhD/MPhil 官方课程页：全日制 2–4 年、兼读 4–6 年；全年申请与入学；计算机或相关学科 2:1；IELTS 6.5（单项 5.5）、TOEFL 88/新版 4.5、PTE 61（单项 59）；申请需先找导师，提交研究提案、个人陈述、CV、成绩单、两名拟议导师和两位推荐人。课程页费用段仍为 2026/27，2027/28 未公布。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.liverpool.ac.uk/courses/2027/computer-science-phd',
    sourceNote:
      '项目名、学制、申请节奏、学术与英语要求、材料清单来自 Liverpool 2027 入学官方课程页；2027/28 学费未在该页发布，故只标待公布。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
