import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 第三批：Nottingham、Sheffield。
 *
 * Nottingham 的 2027 课程页把学制、学费、入学要求和申请流程写全，属于本轮最完整的一条。
 * Sheffield 的院系页没有单独的课程页，学制/费用取学校 PGR 官方页，学术门槛按学校
 * “由院系确定、通常 2:1、部分要求硕士”的原文保守记录，没有替它编一个统一均分。
 */
export const expandedAdmissionsProgrammes29: AdmissionsProgramme[] = [
  {
    key: 'p_uk_403fl',
    kind: 'phd',
    region: 'uk',
    university: 'University of Nottingham',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制最长 4 年（课程页顶部标兼读不开放）',
    durationMonths: 48,
    tuitionText: '2027/28 英国 £5,530/年；国际 £33,100/年；全日制',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '计算机科学或相关领域 2:1 荣誉学位，或相关硕士学历',
        '学校按个案评估，接受广泛的国际同等学历',
        '相关工作经验可作为补充证据',
      ],
      prerequisites: [
        '申请前联系潜在导师，讨论研究方向与可用课题',
        '与导师共同准备并确认研究提案，申请中写明导师姓名',
        '提交申请后，符合初筛的候选人会被邀请参加面试（通常视频，也可能线下）',
      ],
      manualHardRequirements: [
        '计算机科学或相关领域 2:1 学位，或相关硕士学历',
        '英语 IELTS 6.5（单项 6.0）；也接受 TOEFL、PTE 等等效成绩',
        '2027 年入学；课程页列多个开学时间，按所选开始日期申请',
        '必须先找到潜在导师，并在申请中填写导师姓名',
        '提交与导师确认过的研究提案',
        '通过初筛后参加面试（通常视频，也可能线下）',
        '2027/28 国际学费 £33,100/年，英国 £5,530/年',
      ],
      experience: '不强制工作经验；相关研究或工作经历可作为个案评估的补充证据。',
      portfolio: '',
      other: [
        'PhD 全日制最长 4 年；课程页顶部写“兼读不开放”，但费用段又提到兼读按比例收费，申请前需向学校确认',
        '研究主题包括 AI、计算优化、计算机视觉、网络安全、数据科学、函数式编程、HCI、机器学习与机器人',
        '2027 课程页最后更新于 2026-07-07，申请前应复查最新版本',
        '学校建议在申请中明确 funding 计划；部分项目由学院、UKRI DTP 或 CDT 资助',
      ],
      sourceUrl: 'https://www.nottingham.ac.uk/pgstudy/course/research/computer-science-phd',
      sourceNote:
        '2026-12-09 核对 Nottingham Computer Science PhD 2027 官方课程页：全日制最长 4 年；2027/28 英国 £5,530、国际 £33,100；2:1 或相关硕士；IELTS 6.5（单项 6.0）；需先联系导师、提交研究提案并在申请中写导师姓名；初筛后面试。课程页顶部标兼读不开放，费用段又写兼读按比例，页面存在自相矛盾，已在 other 标注。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.nottingham.ac.uk/pgstudy/course/research/computer-science-phd',
    sourceNote:
      '项目名、2027 学制、学费、入学要求、导师与面试流程均来自 Nottingham 官方 2027 课程页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1qx1rd7',
    kind: 'phd',
    region: 'uk',
    university: 'The University of Sheffield',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3.5 年学费缴纳期（总时限 4 年；兼读 6–8 年）',
    durationMonths: 42,
    tuitionText: '2027/28 国际 £31,870–£46,870/年（按项目 band）；英国待公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '学校通常要求 2:1 荣誉学位或一等荣誉学位（或国际同等学历）',
        '部分项目要求相关硕士学历，具体门槛由 Computer Science 院系按项目确定',
        '研究经历、硕士论文或相关工作可作为补充证据',
      ],
      prerequisites: [
        '申请前联系 Computer Science 院系，确认有合适导师与课题',
        '如自拟课题，需先获得院系对导师和研究的支持',
        '部分项目要求提交研究提案，按具体项目页与导师要求准备',
      ],
      manualHardRequirements: [
        '通常要求 2:1 或一等荣誉学位（或国际同等学历）；部分项目要求硕士',
        '英语 IELTS 6.5（单项 6.0），或学校认可的其他等效成绩',
        '2027 年入学；多数学生 9/10 月开学，也可与导师商定其他开始时间',
        '申请前必须联系院系确认导师与课题，自拟课题尤其需要提前沟通',
        '部分项目要求研究提案，按具体项目页准备',
        '2027/28 国际学费 £31,870–£46,870/年，具体 band 按项目确定',
        '英国学费 2027/28 尚未公布；学费缴纳期通常 3.5 年，总时限 4 年',
      ],
      experience: '不强制工作经验；研究提案、学位成绩与导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        'PhD 全日制通常 3–4 年、兼读 6–8 年；3.5 年是多数全日制项目的建议学费缴纳期',
        '学校建议秋季入学申请者尽量在 2027 年 1–2 月提交，但官方未列统一截止日期',
        'Computer Science 的研究涵盖语音与语言技术、机器学习、计算机视觉、机器人、软件工程等',
        '2027/28 国际学费按项目 band 落在 £31,870–£46,870，offer 会写明具体金额',
      ],
      sourceUrl: 'https://sheffield.ac.uk/postgraduate/phd/fees',
      sourceNote:
        '2026-12-09 核对 Sheffield 官方 PGR 页面：PhD 全日制通常 3–4 年、兼读 6–8 年，3.5 年为多数全日制建议学费缴纳期，总时限 4 年；2027/28 国际学费 £31,870–£46,870（按项目 band）；学术门槛由院系确定，学校说明通常 2:1/一等、部分要求硕士；英语 IELTS 6.5（单项 6.0）；申请前需联系院系确认导师，部分项目要研究提案。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://sheffield.ac.uk/postgraduate/phd/fees',
    sourceNote:
      '学制、学费缴纳期与 2027/28 国际学费来自 Sheffield 官方 PhD fees 页；申请流程与导师要求来自 PhD applying essentials；学术门槛与英语来自学校 PGR 入学要求页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
