import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 两条主线：Manchester 与 KCL。
 *
 * 两校都只录 2027 entry 官方页面能逐条对上的内容：
 * Manchester 用 2027 课程页的 3.5 年学制、Band A–E 学费与滚动申请；
 * KCL 用 Informatics 2027/28 研究学位页的 15 January 2027 资助轮与 Band D 英语。
 */
export const expandedAdmissionsProgrammes27: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1k2mqin',
    kind: 'phd',
    region: 'uk',
    university: 'The University of Manchester',
    programme: 'PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3.5 年（兼读 7 年；页头写 3–4 年）',
    durationMonths: 42,
    tuitionText:
      '2027/28 International £31,400–£63,800/年（Band A–E）；UK Band B–E £8,100–£37,900/年，Band A 待 UKRI 确认',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5；写作与听力不低于 6.0，其余单项不低于 5.5',
        },
        {
          test: 'toefl',
          minimum: 4.5,
          note: '新版 TOEFL iBT 总分 4.5，各单项不低于 4.5；不接受 MyBestScore',
        },
      ],
      requiredBackground: [
        '英国 2:1 荣誉学位，且学科与拟研究课题直接相关；或 2:1 荣誉学位 + 相关硕士 merit',
        '其他学历组合与研究/工作经历可按个案评估，需联系招生团队确认',
      ],
      prerequisites: [
        '申请前确定 advertised project、CDT 或自拟课题，并与拟任导师讨论可行性',
        '需要提交 1–2 页 supporting statement，说明研究动机、相关经历与研究技能',
      ],
      manualHardRequirements: [
        '英国 2:1 荣誉学位（相关学科）或 2:1 + 相关硕士 merit；其他组合个案评估',
        '英语 IELTS 6.5（W6.0/L6.0/R5.5/S5.5）或新版 TOEFL 4.5（单项 4.5）',
        '申请时必须填写研究项目/课题、拟任导师、资助情况与两位学术推荐人',
        '提交 CV、成绩单、英语证明与 1–2 页 supporting statement',
        '所有入围申请者必须参加面试',
        '全年滚动申请，无固定截止；有 1 月/9 月等四个入学点，建议尽早提交以预留 ATAS/签证时间',
        '2027/28 学费按 Band A–E 计，具体 project 的 Band 由实验/设备成本决定',
      ],
      experience: '不要求工作经验；研究经历、论文、工程项目与硕士论文是主要评估证据。',
      portfolio: '',
      other: [
        'PhD 全日制 3.5 年、兼读 7 年；页头同时写 3–4 年，以项目说明的 3.5 年为学习时长',
        'Department of Computer Science 是英国规模最大的计算机系之一，研究组覆盖从处理器到文本挖掘',
        '可申请 advertised project、CDT 或自带资助的自拟课题；无指定项目时需先联系导师',
        '2027 入学学费按 Band A–E 分档，国际生 £31,400–£63,800/年，英国生 Band B–E £8,100–£37,900/年',
      ],
      sourceUrl:
        'https://www.manchester.ac.uk/study/postgraduate-research/programmes/list/02954/phd-computer-science/all-content/?year=2027',
      sourceNote:
        '2026-12-09 核对 Manchester PhD Computer Science 2027 entry 官方课程页：3.5 年全日制/7 年兼读（页头写 3–4 年）；2:1 相关学位或 2:1 + 硕士 merit；IELTS 6.5（W/L 6.0，其他 5.5）、新版 TOEFL 4.5（单项 4.5）；2027/28 国际学费 Band A–E £31,400–£63,800/年；滚动申请、四个入学点、无申请截止；需研究项目/导师、supporting statement、CV、成绩单、2 位推荐人、面试。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl:
      'https://www.manchester.ac.uk/study/postgraduate-research/programmes/list/02954/phd-computer-science/?year=2027',
    sourceNote:
      '项目名、2027 入学要求与学费来自 Manchester 官方 2027 entry 课程页；截止与入学点来自 Manchester CS 官方 How to apply 页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1mofdtj',
    kind: 'phd',
    region: 'uk',
    university: "King's College London",
    programme: 'Computer Science Research MPhil/PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年（兼读 6–7 年）',
    durationMonths: 36,
    tuitionText: '2027/28 PGR 学费待 KCL 官方学费页公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'KCL Band D：总分 6.5，各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 92,
          note: '2026-01-21 前考试：总分 92，写作 23、其余单项 20',
        },
        {
          test: 'toefl',
          minimum: 4.5,
          note: '2026-01-21 起新版分制：总分 4.5，各单项不低于 4.0',
        },
      ],
      requiredBackground: [
        '计算机科学本科或硕士；也接受工程、数学、统计、物理等与课题相关的学科',
        '资助型 studentship 竞争激烈，通常要求 first-class 本科或硕士 distinction',
        '其他学历与相关经历可按个案评估',
      ],
      prerequisites: [
        '申请前联系潜在导师，讨论课题与 suitability',
        '提交 3–4 页 research statement，说明问题、文献缺口、研究思路与方法',
      ],
      manualHardRequirements: [
        '相关学科本科或硕士；资助型项目通常要求 first-class 或硕士 distinction',
        '英语 KCL Band D：IELTS 6.5（单项 6.0）或 TOEFL 92（W23，其他 20）/新版 4.5（单项 4.0）',
        '2027/28 资助型 PhD 截止 2027-01-15；之后视项目与资助余额滚动考虑',
        '提交 CV、成绩单、2 位推荐人（至少 1 位学术）、personal statement（最多 4,000 字符/2 页）',
        '提交 3–4 页 research statement；申请时填写拟任导师与项目',
        '有 October、February、June 三个入学点；入围者需面试',
        '自费申请者同样可申，系里提供 Research and Training Support Grant',
      ],
      experience: '不要求工作经验；研究项目、论文、硕士课题与编程/数学能力是主要评估证据。',
      portfolio: '',
      other: [
        'PhD 全日制 3–4 年、兼读 6–7 年；Department of Informatics 研究覆盖 AI、数据科学、网络安全、系统与 HCI',
        '2027/28 有多个全额资助 PhD 机会，截止 2027-01-15；逾期只在项目与资金仍开放时滚动考虑',
        '所有 PhD 学生（含自费）每年获 Research and Training Support Grant，用于会议与培训',
        '2027/28 PGR 学费未在课程页展开，卡片保留“待官网公布”，不拿 2026/27 金额冒充',
      ],
      sourceUrl: 'https://www.kcl.ac.uk/informatics/study-with-us/research-degrees',
      sourceNote:
        '2026-12-09 核对 KCL Informatics 2027/28 research degrees 官方页：Computer Science Research PhD 全日制 3–4 年/兼读 6–7 年；2027/28 资助轮截止 2027-01-15，之后滚动；相关学科本科/硕士，资助型通常 first-class 或 distinction；需先联系导师、CV、2 位推荐人、personal statement、3–4 页 research statement、面试。英语 Band D 来自 KCL 2027/28 PGR English 页：IELTS 6.5（6.0）、TOEFL 92（W23/其他20）或新版 4.5（4.0）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.kcl.ac.uk/study/postgraduate-research/areas/computer-science-research-mphil-phd',
    sourceNote:
      '项目名与学制来自 KCL 官方 Computer Science Research PhD 课程页；2027/28 截止、学术背景与材料来自 KCL Informatics research degrees 页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
