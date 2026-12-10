import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-11';

/**
 * UWA 计算机科学博士。
 *
 * UWA 官方 Doctor of Philosophy 页面按研究方向授予 PhD，CRICOS 003314B
 * 对应 Computer Science；学制 3–4 年全日制、6–8 年兼读，课程申请全年开放
 * （12 月与 1 月不能入学）。2027 国际生奖学金轮已于 2026-09-15 截止，
 * 2028 轮次尚未公布，因此不写一个不存在的“下一轮”日期。
 */
export const expandedAdmissionsProgrammes39: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1oxriet',
    kind: 'phd',
    region: 'australia',
    university: 'The University of Western Australia',
    programme: 'Doctor of Philosophy (Computer Science)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 6–8 年',
    durationMonths: 48,
    tuitionText:
      'CRICOS 003314B 列总课程费用 AU$222,744（学费 AU$221,200 + 非学费 AU$1,544，208 周）；2027 国际生年费以 UWA fee calculator 为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: 70,
      gpaScale: 100,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'IELTS Academic：总分 6.5，单项不低于 6.0',
        },
        {
          test: 'pte',
          minimum: 64,
          note: 'PTE Academic：总分 64，单项不低于 60',
        },
      ],
      requiredBackground: [
        'UWA 荣誉学士或同等学历，研究成分至少占最后一年总学术权重的 25%',
        '或一年制 UWA 硕士/同等学历，研究成分至少占一学年总学术权重的 25%',
        '加权平均分与研究成分均达到 UWA distinction（70）',
        '也接受出版物、职业研究经历、创意作品集等等效研究准备证明',
        '申请奖学金通常需达到 WAM 80 与研究成分 80 的竞争水平',
      ],
      prerequisites: [
        '申请前确定并联系潜在导师；研究方向与导师匹配是录取必要条件',
        '提交研究计划、成绩单、英语成绩及 HDR 申请要求的其他材料',
        '课程申请全年开放，但 12 月和 1 月不能入学',
        '2027 国际生奖学金轮 2026-09-15 已截止；2028 轮次尚未公布',
      ],
      manualHardRequirements: [
        'UWA 荣誉学士/硕士或同等学历，研究成分至少 25%，WAM 与研究成分均达 70',
        'IELTS 6.5（单项 6.0）或 PTE 64（单项 60）',
        '申请前取得导师同意，并提交研究计划',
        '全日制 3–4 年；兼读 6–8 年',
        '2027 国际生奖学金轮 2026-09-15 已截止',
        'CRICOS 003314B 总课程费用 AU$222,744（208 周）',
      ],
      experience:
        '不强制工作经验；出版物、职业研究经历或研究型学位可作为研究准备的补充证明。',
      portfolio: '创意实践申请者需提交作品集；计算机科学申请通常不需要。',
      other: [
        'UWA 课程代码 00810；CRICOS 003314B（Computer Science）',
        '全日制 3–4 年；兼读 6–8 年；Perth Crawley、Albany、Kalgoorlie',
        '全年可入学，但 12 月与 1 月不开放；需先确定导师',
        '2027 国际生奖学金轮 2026-08-01 开放、2026-09-15 截止，已结束',
        '课程申请本身无统一截止；奖学金与课程申请分开竞争',
        'CRICOS 003314B 总课程费用 AU$222,744（学费 AU$221,200 + 非学费 AU$1,544，208 周）',
        '2027 国际生年费以 UWA fee calculator 为准；官方课程页按年计费，不写死未核实的年费',
      ],
      sourceUrl: 'https://www.uwa.edu.au/study/courses/doctor-of-philosophy',
      sourceNote:
        '2026-12-11 核对 UWA 官方 Doctor of Philosophy 课程页与 HDR 英语要求页：PhD 可在各学科方向修读，课程代码 00810，CRICOS 列表包含 003314B（Computer Science）；全日制 3–4 年、兼读 6–8 年；入学需荣誉学士/硕士含至少 25% 研究成分，WAM 与研究成分均达 70，奖学金竞争线为 80；HDR 英语 IELTS 6.5（单项 6.0）、PTE 64（单项 60）；全年可入学，但 12 月和 1 月不开放；2027 国际生奖学金轮 2026-08-01 开放、2026-09-15 截止，2028 轮次未公布。CRICOS 003314B 列总课程费用 AU$222,744（学费 AU$221,200 + 非学费 AU$1,544，208 周）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.uwa.edu.au/study/courses/doctor-of-philosophy',
    sourceNote:
      '项目名与 CRICOS 003314B 来自 CRICOS 课程页；学制、入学要求、英语与申请节奏来自 UWA 官方 Doctor of Philosophy 页和 HDR 英语要求页；2027 国际生奖学金轮日期来自 UWA HDR scholarships 页；年费没有用第三方数字代替。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
