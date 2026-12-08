import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * LSE 经济学研究型路径。
 *
 * 官网没有独立的 MPhil in Economics：LSE 经济系的研究型入口是
 * MRes/PhD Economics，先读 2 年 MRes，再进入 3–4 年 PhD。
 * 目录里此前的 MPhil in Economics 是错误占位，本批次一并删除。
 *
 * 2027/28 申请截止 2026-12-03，按核验日已经截止；不伪造 2028/29 日期。
 */
export const expandedAdmissionsProgrammes22: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1jt2009',
    kind: 'phd',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programme: 'MRes/PhD Economics',
    subject: '经济学',
    studyType: 'research',
    studyMode: '5–6 年（2 年 MRes + 3–4 年 PhD）',
    durationMonths: 60,
    tuitionText: '2027/28 首年：Home £5,368；Overseas £25,300（后续每年可能上调）',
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
        'Upper second-class（2:1）荣誉学位或同等学历，不限本科专业',
        '需要经济学准备、扎实数学背景和可证明的研究潜力；不只看学位等级',
      ],
      prerequisites: [],
      manualHardRequirements: [
        'Upper second-class（2:1）荣誉学位或同等学历，不限本科专业',
        '具备经济学准备、强数学背景与研究潜力；官网明确三者缺一不可',
        'GRE 必须提交，2027-10-01 时不超过 5 年，三项均需完整分数与百分位',
        '多数成功申请者 GRE Quantitative 166+（官方描述，不是最低线）',
        '英语 Standard：IELTS 7.0（单项 6.5）或 TOEFL 100（R23/L22/W24/S22）',
        '提交 Research Statement（代替 Outline Research Proposal）；无需单独写作样本',
        '提交学术目的陈述、推荐信与 CV；推荐信数量按 LSE 申请系统要求',
        '2027/28 截止 2026-12-03，已截止；奖学金截止与申请截止同日',
      ],
      experience: '不要求工作经验；录取重点是可证明的研究潜力与经济学、数学准备。',
      portfolio: '',
      other: [
        '5–6 年：前 2 年 MRes，顺利完成后再进入 3–4 年 PhD',
        '2027 年 8 月开始数学与统计先修课；第一年配学术导师，第二年选择主导师',
        '2027/28 首年学费：Home £5,368、Overseas £25,300；后续每年可能按 4% 上调',
        'LSE 经济系没有独立 MPhil in Economics，不要把它当成另一条硕士入口',
      ],
      sourceUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/mresphd-economics',
      sourceNote:
        '2026-12-09 核对 LSE MRes/PhD Economics 2027/28 官方项目页：5–6 年（2 年 MRes + 3–4 年 PhD）、2027 年 8 月数学统计先修、2:1 不限专业但需经济学准备/强数学/研究潜力、GRE 全员要求且 2027-10-01 时不超过 5 年、多数成功者 Q166+、英语 Standard、Research Statement 代替研究计划且无需写作样本、2027/28 截止 2026-12-03（已截止）、首年学费 Home £5,368 / Overseas £25,300。官网无独立 MPhil in Economics。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.lse.ac.uk/study-at-lse/graduate/mresphd-economics',
    sourceNote:
      'LSE 官方研究型经济学入口是 MRes/PhD Economics，不是 MPhil；2027/28 已于 2026-12-03 截止，未写 2028/29 尚未公布的日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
