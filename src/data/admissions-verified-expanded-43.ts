import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-12';
const english = [
  { test: 'ielts' as const, minimum: 6, note: '总分 6.0；6.0 需通过学院英语面试' },
  { test: 'toefl' as const, minimum: 79, note: '2026-01-21 前考试，网考 79' },
  { test: 'toefl' as const, minimum: 4, note: '2026-01-21 起新分制 4（需面试；79 分以上可豁免）' },
];
const commonOther = [
  '2027/28 申请期 2026-09-15 至 2027-05-31 23:59 HKT',
  '30 学分；工作日日间及晚间上课，可能含周六',
  '2027/28 学费待公布；按学分收费，金额以城大官方学费页为准',
];

/**
 * CityUHK 2027/28 商务信息系统两个方向。
 * 官方按 P05A/P05B 分列，本目录保留两个独立项目，避免把不同背景要求混成一条。
 */
export const expandedAdmissionsProgrammes43: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_12r8jat',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港城市大学',
    programme: 'MSc in Business Information Systems (Management of Intelligent Systems Stream)',
    subject: '商务信息系统',
    studyType: 'taught',
    studyMode: '全日制 1 年；兼读 2 年',
    durationMonths: 12,
    tuitionText: '2027/28 待公布（按学分收费）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english,
      requiredBackground: ['任何学科认可本科学位；最好不是信息系统或计算机科学相关专业'],
      prerequisites: [],
      manualHardRequirements: [
        '认可大学本科学位，任何学科；最好非信息系统/计算机科学背景',
        'IELTS 6.0，或 TOEFL 79（2026-01-21 前）/ 4（之后），或中国内地 CET-6 450',
        'IELTS 6.0 或 TOEFL 4 需通过学院英语面试；TOEFL 报告 79 分以上可豁免',
      ],
      experience: '面向非 IT 背景申请者；不强制工作经验。',
      portfolio: '',
      other: [
        ...commonOther,
        '智能系统管理方向：核心 15 学分（Python、数据库、电子商务基础、生成式 AI、商业智能、系统分析）+ 选修 15 学分',
        '2027/28 申请截止 2027-05-31 23:59 HKT；滚动审理，额满可能提前关闭',
      ],
      sourceUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05a',
      sourceNote: '2026-12-12 核对 CityUHK P05A MSc Business Information Systems (Management of Intelligent Systems Stream) 2027 项目页：任何学科本科、最好非 IS/CS、英语、30 学分与截止 2027-05-31 均来自该页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05a',
    sourceNote: '项目级要求来自 CityUHK P05A 2027 项目页；截止日期来自同页与 2027/28 programme list。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_1h7b6n9',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港城市大学',
    programme: 'MSc in Business Information Systems (Financial and Intelligent Technology Stream)',
    subject: '商务信息系统',
    studyType: 'taught',
    studyMode: '全日制 1 年；兼读 2 年',
    durationMonths: 12,
    tuitionText: '2027/28 待公布（按学分收费）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english,
      requiredBackground: [
        '认可大学本科学位，具备 IT/IS 或金融/会计的中级知识',
        '中级知识可通过本科基础课程或相关工作经验证明',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可大学本科学位 + IT/IS 或金融/会计中级知识（课程或工作经历证明）',
        'IELTS 6.0，或 TOEFL 79（2026-01-21 前）/ 4（之后），或中国内地 CET-6 450',
        'IELTS 6.0 或 TOEFL 4 需通过学院英语面试；TOEFL 报告 79 分以上可豁免',
      ],
      experience: '相关 IT/IS 或金融/会计工作经历可证明中级知识；非硬性年限。',
      portfolio: '',
      other: [
        ...commonOther,
        '金融与智能科技方向：核心 15 学分（商业 AI、区块链、商业数据分析、公司金融、财务会计、项目管理）+ 选修 15 学分',
        '2027/28 申请截止 2027-05-31 23:59 HKT；滚动审理，额满可能提前关闭',
      ],
      sourceUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05b',
      sourceNote: '2026-12-12 核对 CityUHK P05B MSc Business Information Systems (Financial and Intelligent Technology Stream) 2027 项目页：IT/IS 或金融/会计中级知识、英语、30 学分与截止 2027-05-31 均来自该页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05b',
    sourceNote: '项目级要求来自 CityUHK P05B 2027 项目页；截止日期来自同页与 2027/28 programme list。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
