import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-10';

/**
 * UTS 计算机科学博士。
 *
 * 课程页写明 4 年全日制 / 8 年兼读、入学要求与英语门槛；申请全年开放，
 * 奖学金另按 UTS 公布截止日。2027 国际生费率按研究学期天数计费，
 * 课程页当前默认展示 domestic 视图，因此不把页面金额直接写成国际生预算。
 */
export const expandedAdmissionsProgrammes37: AdmissionsProgramme[] = [
  {
    key: 'p_australia_6oga14',
    kind: 'phd',
    region: 'australia',
    university: 'University of Technology Sydney',
    programme: 'Doctor of Philosophy (PhD Thesis: Computer Science)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 4 年；兼读 8 年',
    durationMonths: 48,
    tuitionText:
      '2027 国际生按 UTS 研究学期天数计费；CRICOS 110083K 列总课程费用 AU$195,400（学费 AU$190,600 + 非学费 AU$4,800），课程页国际生费率待切换确认',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'IELTS Academic：总分 6.5，写作 6.0',
        },
        {
          test: 'toefl',
          minimum: 79,
          note: 'TOEFL iBT：总分 79，写作 21',
        },
        {
          test: 'pte',
          minimum: 58,
          note: 'PTE Academic：总分 58，写作 50',
        },
      ],
      requiredBackground: [
        'UTS 认可的研究型硕士，或一等/二等一级荣誉学士，或同等或更高学历',
        '研究潜力、研究经历、研究计划质量、与 UTS 研究战略及学院方向的匹配度',
        '满足入学要求不等于一定获得 offer；学院还需能提供合适导师',
      ],
      prerequisites: [
        '申请前必须取得学院导师对研究课题与指导安排的同意',
        '提交研究计划，说明研究问题、方法、贡献与可行性',
        '提交成绩单、英语成绩、护照及 UTS 要求的其他证明文件',
        '研究学位全年可申请；如申请奖学金，须按 UTS 公布的奖学金截止日提交',
        '入读后需完成 Research Foundations 与 Research Methods 两门研究训练课',
        '国际生 2027 Research Session 2 奖学金截止 2026-10-07 已过；下一轮 2028 Session 1 为 2027-06-02',
      ],
      manualHardRequirements: [
        'UTS 认可的研究型硕士，或一等/二等一级荣誉学士，或同等学历',
        'IELTS 6.5（写作 6.0）或 TOEFL 79（写作 21）或 PTE 58（写作 50）',
        '申请前取得导师同意，并提交研究计划',
        '全日制 4 年，兼读 8 年；City campus',
        '申请全年开放；奖学金另按 UTS 截止日，2027 国际生轮已于 2026-10-07 截止',
        '2027 国际生学费按研究学期天数计费，金额待课程页国际生视图确认',
      ],
      experience:
        '不强制工作经验；研究经历、论文或研究项目、研究计划与导师方向匹配是主要评估依据。',
      portfolio: '',
      other: [
        '课程代码 C02096 (version 2)，CRICOS 110083K',
        '全日制 4 年，兼读 8 年；City campus',
        '全年可提交申请；奖学金申请另按 UTS 公布轮次截止',
        '2027 国际生 Research Session 2 奖学金截止为 2026-10-07，已过',
        '2028 Research Session 1 国际生奖学金截止为 2027-06-02',
        '2027 国际生学费按研究学期天数计费；不用 domestic 视图金额代替',
      ],
      sourceUrl: 'https://www.uts.edu.au/courses/doctor-of-philosophy-phd-thesis-computer-science',
      sourceNote:
        '2026-12-10 核对 UTS 官方 Doctor of Philosophy (PhD Thesis: Computer Science) 课程页与 Scholarship and application deadlines 页：课程代码 C02096、CRICOS 110083K；全日制 4 年/兼读 8 年；入学要求为 UTS 认可的研究型硕士或一等/二等一级荣誉学士；英语 IELTS 6.5（写作 6.0）/TOEFL 79（写作 21）/PTE 58（写作 50）；申请全年开放，奖学金另按截止日；2027 国际生 Session 2 奖学金截止 2026-10-07，2028 Session 1 为 2027-06-02。课程页默认 domestic 视图，2027 国际生费率未直接写入预算；CRICOS 110083K 列总课程费用 AU$195,400（学费 AU$190,600 + 非学费 AU$4,800）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.uts.edu.au/courses/doctor-of-philosophy-phd-thesis-computer-science',
    sourceNote:
      '项目名、学制、入学要求、英语与申请节奏来自 UTS 官方课程页；奖学金截止来自 UTS Scholarship and application deadlines 页；2027 国际生学费金额未用 domestic 视图代替。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
