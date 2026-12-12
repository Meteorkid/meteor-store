import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-12';
const english = [
  { test: 'ielts' as const, minimum: 6, note: '总分 6.0；6.0 需通过学院英语面试' },
  { test: 'toefl' as const, minimum: 79, note: '2026-01-21 前考试，网考 79' },
  { test: 'toefl' as const, minimum: 4, note: '2026-01-21 起新分制 4（需面试；79 分以上可豁免）' },
];

/**
 * CityUHK 2027/28 数据类项目：生物统计、数字健康。
 * P84 商业与数据分析已在 expanded-5 中，本轮更新其英语与背景要求，不重复收录。
 */
export const expandedAdmissionsProgrammes44: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_vewbe8',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港城市大学',
    programme: 'MSc in Biostatistics',
    subject: '生物统计',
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
        '认可本科学位，课程需包含数学或生物医学科学内容',
        '鼓励修过微积分、线性/矩阵代数、入门统计；数学统计训练不足者也会被考虑',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可大学本科学位，含数学或生物医学课程；微积分、线性代数、统计为加分项',
        'IELTS 6.0，或 TOEFL 79（2026-01-21 前）/ 4（之后），或中国内地 CET-6 450',
        'IELTS 6.0 或 TOEFL 4 需通过学院英语面试；TOEFL 报告 79 分以上可豁免',
        '有相关工作经验者优先考虑',
      ],
      experience: '相关工作经验非硬性要求，但会优先考虑。',
      portfolio: '',
      other: [
        '2027/28 申请期 2026-09-15 至 2027-01-31 23:59 HKT',
        '30 学分：核心 18 学分（流行病学与 One Health、概率、统计计算、高级生物统计、统计推断、项目研究）+ 选修 12 学分',
        '课程多在工作日晚上和/或周六；全日制 1 年、兼读 2 年',
        '2027/28 学费待公布；按学分收费，金额以城大官方学费页为准',
        '滚动审理，额满可能提前关闭',
      ],
      sourceUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-biostatistics/p97',
      sourceNote: '2026-12-12 核对 CityUHK P97 MSc Biostatistics 2027 项目页：数学/生物医学背景、30 学分、18 核心 + 12 选修、晚间/周六上课与 2027-01-31 截止均来自该页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-biostatistics/p97',
    sourceNote: '项目级要求来自 CityUHK P97 2027 项目页；截止日期来自同页与 2027/28 programme list。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_d5dysq',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港城市大学',
    programme: 'Master of Digital Health',
    subject: '数字健康',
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
        '认可本科学位，专业为生物、计算机科学、医学、兽医、生物工程、数据科学、公共卫生或相关学科',
        '优先考虑本科覆盖统计、细胞生物学、生物化学、生理、病理、传染病、药理、食品工程、病人护理、医学、动物科学或商业的申请者',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可大学本科学位，生物/计算机/医学/兽医/生物工程/数据科学/公共卫生或相关学科',
        'IELTS 6.0，或 TOEFL 79（2026-01-21 前）/ 4（之后），或中国内地 CET-6 450',
        'IELTS 6.0 或 TOEFL 4 需通过学院英语面试；TOEFL 报告 79 分以上可豁免',
        '健康领域训练较少者会被额外关注，需能跟上课程进度',
      ],
      experience: '不强制工作经验；优先考虑有跨学科健康知识背景的申请者。',
      portfolio: '',
      other: [
        '2027/28 申请期 2026-11-06 至 2027-04-30 23:59 HKT（官方页面显示 11 月 6 日开放）',
        '30 学分：核心 21 学分（数字健康原理、商业化、临床研究意识与数据学习环境、项目研究、数字健康中的 AI）+ 选修 9 学分',
        '工作日晚上及周六上课，必要时安排工作日日间课程',
        '2027/28 学费待公布；按学分收费，金额以城大官方学费页为准',
        '滚动审理，额满可能提前关闭',
      ],
      sourceUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-biomedicine/college-of-biomedicine/p87',
      sourceNote: '2026-12-12 核对 CityUHK P87 Master of Digital Health 2027 项目页：生物/计算机/医学等背景、30 学分、21 核心 + 9 选修、2026-11-06 开放与 2027-04-30 截止均来自该页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-biomedicine/college-of-biomedicine/p87',
    sourceNote: '项目级要求来自 CityUHK P87 2027 项目页；截止日期来自同页与 2027/28 programme list。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
