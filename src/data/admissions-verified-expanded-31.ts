import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 第五批：Birmingham、York。
 *
 * 两校都已发布 2027/28 国际学费，因此本轮可以完整记录学费、学制、英语门槛和
 * 申请动作。York 的 UK 学费仍是待 UKRI 确认的暂定值，已在 tuitionText 和 other 标注。
 */
export const expandedAdmissionsProgrammes31: AdmissionsProgramme[] = [
  {
    key: 'p_uk_qhsx82',
    kind: 'phd',
    region: 'uk',
    university: 'University of Birmingham',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制通常 3 年',
    durationMonths: 36,
    tuitionText: '2027/28 国际 £30,780/年；英国 £5,400/年；英国兼读 £2,700/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6,
          note: '总分 6.0，各单项不低于 5.5',
        },
        {
          test: 'toefl',
          minimum: 80,
          note: '2026 年 1 月前考试：总分 80，阅读 19、听力 19、口语 21、写作 19',
        },
        {
          test: 'pte',
          minimum: 64,
          note: 'PTE Academic：总分 64，各单项不低于 59',
        },
      ],
      requiredBackground: [
        '计算机科学或与拟研究课题相关的学科 2:1 荣誉学位',
        '相关学科示例包括数学、物理；学校按具体课题评估适配度',
      ],
      prerequisites: [
        '自拟课题必须提交研究提案，说明研究问题、方法和潜在影响',
        '建议先联系一至两位潜在导师；非强制，但导师匹配度会影响录取',
        '广告制 PhD 按项目自己的截止日期申请；自拟课题全年可申请',
      ],
      manualHardRequirements: [
        '计算机科学或相关学科 2:1 荣誉学位（或国际同等学历）',
        '英语 IELTS 6.0（单项 5.5）或 TOEFL 80 / PTE 64 等等效成绩',
        '2027/28 学年入学；自拟课题全年接受申请',
        '拟 2027 年 9 月入学，学校建议 2027-06-01 前提交，之后仍可申请',
        '自拟课题必须提交研究提案；广告制项目按其截止日期',
        '国际生需要 ATAS 证书，收到 offer 后应尽快申请',
        '2027/28 国际学费 £30,780/年，英国 £5,400/年',
      ],
      experience: '不强制工作经验；研究提案、本科成绩和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        'PhD 通常 3 年全日制，以独立研究和论文答辩为主',
        '研究主题包括 AI for Science、计算理论、网络安全与隐私、社会技术系统、感知语言与行动',
        '学校建议申请资助者尽早提交，多数资助截止在早春',
        '页面标注 2027 年 Complete University Guide 计算机科学英国第 6',
      ],
      sourceUrl: 'https://www.birmingham.ac.uk/study/postgraduate/subjects/computer-science-and-data-science-courses/computer-science-phd?location=China',
      sourceNote:
        '2026-12-09 核对 Birmingham Computer Science PhD 官方课程页（国际生视图）：全日制通常 3 年；2027 入学国际学费 £30,780、英国 £5,400；计算机或相关学科 2:1；IELTS 6.0（单项 5.5）、TOEFL 80、PTE 64；自拟课题需研究提案、建议联系导师；全年接受申请，9 月入学建议 6 月 1 日前提交；国际生需 ATAS。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.birmingham.ac.uk/study/postgraduate/subjects/computer-science-and-data-science-courses/computer-science-phd',
    sourceNote:
      '项目名、学制、学费、学术与英语要求、研究提案和申请节奏来自 Birmingham 官方课程页；国际学费与英语要求取页面的 China 视图。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1t26yf',
    kind: 'phd',
    region: 'uk',
    university: 'University of York',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3 年（兼读 6 年；另可远程）',
    durationMonths: 36,
    tuitionText: '2027/28 国际 £32,030/年；英国 £5,421/年（UKRI 待确认）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6,
          note: '总分 6.0，各单项不低于 5.5',
        },
        {
          test: 'toefl',
          minimum: 79,
          note: '2026 年 1 月前考试：总分 79，听力 17、阅读 18、口语 20、写作 17',
        },
        {
          test: 'pte',
          minimum: 52,
          note: 'PTE Academic：听力 46、阅读 47、口语 53、写作 50',
        },
      ],
      requiredBackground: [
        '计算机科学或相关领域 2:1 或一等荣誉学位（或海外同等学历）',
        '不符合典型背景但能证明足够计算机知识与经验者可按个案考虑',
      ],
      prerequisites: [
        '自拟课题需先找到研究方向匹配的导师，并提交研究提案',
        '申请材料含个人陈述、推荐信、成绩单；具体以申请系统为准',
        '入围后参加面试；海外申请人通常通过 Zoom',
      ],
      manualHardRequirements: [
        '计算机科学或相关领域 2:1 或一等荣誉学位',
        '英语 IELTS 6.0（单项 5.5）或 TOEFL 79 / PTE 52 等等效成绩',
        '2027/28 学年入学；2027 年 2 月或 9 月开学',
        '无统一申请截止，建议至少开学前 3 个月提交',
        '自拟课题需先联系导师并准备研究提案',
        '入围后参加面试；海外申请人通常线上进行',
        '2027/28 国际学费 £32,030/年，英国 £5,421/年',
      ],
      experience: '不强制工作经验；研究提案、本科成绩、推荐信和面试表现是主要评估依据。',
      portfolio: '',
      other: [
        'PhD 全日制 3 年、兼读 6 年，另提供 distance learning',
        '研究组覆盖 AI、实时与分布式系统、软件工程、网络安全、量子计算等',
        '学校明确不建议使用生成式 AI 撰写申请材料，可能撤销 offer',
        '英国生学费为 2027/28 暂定值，仍待 UKRI 确认',
      ],
      sourceUrl: 'https://www.york.ac.uk/computer-science/study/postgraduate-research/phd-computer-science/',
      sourceNote:
        '2026-12-09 核对 York PhD in Computer Science 官方课程页与 2027/28 费用/英语页：全日制 3 年、兼读 6 年、可远程；计算机或相关领域 2:1 或一等；IELTS 6.0（单项 5.5）、TOEFL 79、PTE 52；2027/28 国际学费 £32,030、英国 £5,421（待 UKRI 确认）；无统一截止，建议开学前 3 个月申请；自拟课题需导师与研究提案，入围后面试。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.york.ac.uk/computer-science/study/postgraduate-research/phd-computer-science/',
    sourceNote:
      '项目名、学制、开学时间、学术要求与申请流程来自 York 计算机系官方课程页；学费来自 2027/28 国际与英国 PGR 费用页；英语来自 2027/28 研究学位英语要求页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
