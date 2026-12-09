import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 剑桥 PhD in Computer Science 2027/28。
 *
 * 2027 Michaelmas 入学最终截止 2027-05-13；2026-12-08 是课程资助考虑截止，
 * 已过。两个日期用途不同，不能合并成一个“已截止”的结论。
 */
export const expandedAdmissionsProgrammes24: AdmissionsProgramme[] = [
  {
    key: 'p_uk_12g7b79',
    kind: 'phd',
    region: 'uk',
    university: 'University of Cambridge',
    programme: 'PhD in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年',
    durationMonths: 36,
    tuitionText: '2027/28 学费按剑桥大学研究生学费表执行（Home / Overseas 分档）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7.5, note: '总分 7.5，听力/写作/阅读/口语均不低于 7.0' },
        { test: 'toefl', minimum: 107, note: '总分 107，听力/写作/阅读/口语均不低于 25' },
      ],
      requiredBackground: [
        '英国 first-class 荣誉学位或国际同等学历',
        '硕士或其他研究生阶段经历高度优先，但不是硬性门槛',
        '需具备计算机科学或密切相关领域的扎实技术背景',
      ],
      prerequisites: [
        '申请前必须联系潜在导师，讨论研究计划，并在申请中确认导师同意被列为导师',
        '需提交研究计划、1 份学术写作样本、1,500 字符申请理由和最多 200 字符的拟议导师名单',
      ],
      manualHardRequirements: [
        '英国 first-class 荣誉学位或国际同等学历；硕士经历高度优先',
        '英语：IELTS 7.5（单项 7.0）或 TOEFL 107（单项 25）',
        '2 位推荐人，推荐信须在课程截止前提交',
        '必须提前联系导师并取得同意，申请中需列明拟议导师',
        '提交研究计划、学术写作样本、CV、成绩单和 1,500 字符申请理由',
        '2026-12-08 为课程资助考虑截止（已过）；2027-05-13 为 2027 Michaelmas 最终申请截止',
        '获得 offer 后办理签证需要 ATAS 认证；不要提前申请 ATAS',
        '申请材料不完整（含推荐信未到）不会被评估',
      ],
      experience: '不要求工作经验；研究经历、论文或高质量研究计划是核心竞争力。',
      portfolio: '',
      other: [
        '2027-10-01 开学；全日制 3–4 年，兼读 4–7 年',
        'Lent 2027 入学轮已于 2026-10-01 截止，当前应看 Michaelmas 2027',
        '课程可能提前满位；官网建议尽早申请，最终截止前仍需预留推荐信与材料时间',
        'Gates Cambridge 美国轮截止 2026-10-14；课程资助轮截止 2026-12-08',
        '研究计划写作与导师匹配指引见剑桥计算机系 PhD research proposal 页面',
      ],
      sourceUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/cscspdpcs',
      sourceNote:
        '2026-12-09 核对剑桥 PhD in Computer Science 2027/28 官方课程页与 requirements/apply 子页：全日制 3–4 年、2027-10-01 开学；2027 Michaelmas 最终截止 2027-05-13，课程资助截止 2026-12-08；first-class 荣誉学位、硕士经历高度优先；IELTS 7.5（单项 7.0）、TOEFL 107（单项 25）；2 位推荐人、研究计划、写作样本、1,500 字符理由、导师同意；offer 后需 ATAS。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/cscspdpcs',
    sourceNote: '剑桥 PhD Computer Science 2027/28 最终截止 2027-05-13；2026-12-08 只是资助考虑截止。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
