import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-07';

/**
 * 2027/28 CS/DS 收尾批次。
 *
 * 只补官网已经发布 2027/28 页面、且项目名能逐条对上的三个项目：
 * - HKUST MSc in Financial Technology：项目页明确 2027/28 学费与两轮截止；
 * - 澳门城市大学 Master of Management Analytics：2027/28 招生简章与项目页均可对上；
 * - 澳门旅游大学 MSc in Digital Marketing and Analytics：2027/28 官方课程表使用此名，
 *   旧目录里的 MSc in Data Analytics 不是该校 2027/28 正式项目名。
 *
 * UCL AI and Data Engineering 与 Manchester Advanced Computer Science 的官网仍只显示
 * 旧入学年，因此本批不写入，不用相近专业或旧年份硬填。
 */
export const expandedAdmissionsProgrammes10: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_bdrh35',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港科技大学',
    programme: 'MSc in Financial Technology',
    subject: '金融科技',
    studyType: 'taught',
    studyMode: '全日制 1 年；兼读制 2 年',
    durationMonths: 12,
    tuitionText: '2027/28 秋季入学 HK$405,000（全日制/兼读制同价）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '学术类总分 6.5，单项不低于 5.5；须为同一次考试' },
        { test: 'toefl', minimum: 80, note: '2026-01-21 前网考 80；此后新版 TOEFL 4.5；纸考 550；不接受家考' },
      ],
      requiredBackground: [],
      prerequisites: [],
      manualHardRequirements: [
        '英语须达到 HKUST 研究生院最低要求；不接受 TOEFL/IELTS 家考成绩',
      ],
      experience: '全日制申请者无最低工作经验要求；兼读制建议至少 2 年全职工作经验，但非强制。',
      portfolio: '',
      other: [
        '须持有认可大学学士学位或同等学历',
        '2027/28 秋季（2027 年 9 月）入学；第一轮 2026-12-01，第二轮 2027-03-01',
        '全日制 1 年；兼读制 2 年；30 学分',
        '编程与数学背景优先，但官网未列为硬性门槛',
        'GMAT/GRE 强烈建议提交，但非强制',
        '课程由商学院、工学院、理学院联合开设；须完成至少 4 次 enrichment activities',
      ],
      sourceUrl: 'https://seng.hkust.edu.hk/academics/taught-postgraduate/msc-fintech',
      sourceNote:
        'HKUST 工学院 MSc FinTech 2027/28 项目页：2027/28 秋季全日制 1 年/兼读制 2 年学费 HK$405,000、两轮截止 2026-12-01 与 2027-03-01、30 学分、编程与数学背景优先、GMAT/GRE 非强制；HKUST 霍英东研究生院招生要求页：IELTS 6.5（单项 5.5）或 TOEFL iBT 80（2026-01-21 起新版 4.5），不接受家考。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://seng.hkust.edu.hk/academics/taught-postgraduate/msc-fintech',
    sourceNote: '2027/28 项目页可直接对上项目名、学费与两轮截止；未用 2026/27 旧学费。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_macau_1g0gkcd',
    kind: 'masters',
    region: 'macau',
    university: '澳门城市大学',
    programme: 'Master of Management Analytics',
    subject: '数据科学',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: 'HKD 125,000/年（2027/2028 非本地生标准）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6, note: '总分 6.0；官网未列单项最低分' },
        { test: 'toefl', minimum: 67, note: '网考 67；纸考 517；官网未列单项最低分' },
      ],
      requiredBackground: [],
      prerequisites: [],
      manualHardRequirements: [
        '须参加澳门城市大学组织的入学考试，按成绩择优录取',
        '内地往届本科毕业生（含成人教育、自考、网络教育）须参加 2027 年全国硕士研究生招生考试，初试达到国家 A 线；MBA 除外',
      ],
      experience: '',
      portfolio: '',
      other: [
        '须持有认可大学学士学位或同等学历',
        '管理、金融、经济、统计、工程、应用科学等相关背景优先，但官网未列为硬性门槛',
        '内地申请者可用 CET-4 425 分及以上替代雅思/托福；无法提供英语证明者须参加学校英语测试',
        '2027/2028 第一轮申请：2026-09-01 至 2027-04-30；面试 2026-09 至 2027-05 分批线上进行',
        '正常学制 2 年；37 学分；中文/英文授课',
        '须完成项目报告并通过口头答辩方可毕业',
      ],
      sourceUrl: 'https://fob.cityu.edu.mo/en/master/983',
      sourceNote:
        '澳门城市大学商学院 Master of Management Analytics 官方项目页：2 年、37 学分、中文/英文、管理/金融/经济/统计/工程/应用科学背景优先、须参加入学考试、IELTS 6.0 或 TOEFL iBT 67（内地可用 CET-4 425）、项目报告与口头答辩；2027/2028 内地全日制硕博招生简章：第一轮 2026-09-01 至 2027-04-30、非本地生学费 HKD 125,000/年、往届内地本科生须达考研 A 线（MBA 除外）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://fob.cityu.edu.mo/en/master/983',
    sourceNote: '2027/28 项目页与招生简章均可对上；未使用旧目录里的泛化“数据科学”要求。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_macau_1idnynt',
    kind: 'masters',
    region: 'macau',
    university: '澳门旅游大学',
    programme: 'MSc in Digital Marketing and Analytics',
    subject: '数据分析',
    studyType: 'taught',
    studyMode: '全日制 2 年（中文授课，日间）',
    durationMonths: 24,
    tuitionText: 'MOP 94,000/年（内地、香港、台湾学生，2027/2028）',
    currency: 'MOP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [],
      prerequisites: [],
      manualHardRequirements: [
        '内地非应届本科毕业生（含自考/网络教育）须提交 2027 年全国硕士研究生招生考试准考证及初试成绩，并达到国家一区线；MBA 除外',
        '中文授课；非中文授课学位申请者须作中文能力自评，学校可要求中文能力面试',
      ],
      experience: '',
      portfolio: '',
      other: [
        '须持有认可大学学士学位或同等学历；应届生须在开学前取得学位',
        '2027/2028 申请期：2026-10-20 至 2027-05-15；2027 年 8 月底开课',
        '中文授课，日间上课；正常学制 2 年，最长 4 年',
        '30 学分；核心课含智能营销、数字内容创作、数字消费者行为、数据分析与可视化、奢侈品零售、大数据分析',
        '毕业路径为项目报告，或 600 小时实习及报告',
        '申请材料：学位证/成绩单/语言证明；推荐信可选；学校可按需安排面试',
        '中文能力证明可选 HSK 6 级 180 分；无证明者可先自评，必要时参加中文能力面试',
      ],
      sourceUrl: 'https://www.utm.edu.mo/admission/en/postgraduate_programmes/master-degree/index.html',
      sourceNote:
        '澳门旅游大学 2027/2028 硕士招生要求页：认可学士学位、内地非应届须提交 2027 考研准考证及一区线成绩、中文授课项目须中文能力自评/可面试/HSK6 180 可选、申请期 2026-10-20 至 2027-05-15、8 月底开课；官方 MSc Digital Marketing and Analytics 课程简介：30 学分、中文授课、日间、2 年，核心课含数据分析与可视化/大数据分析，毕业为项目报告或 600 小时实习及报告；2027/2028 学费页：内地、香港、台湾学生 MOP 94,000/年。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.utm.edu.mo/stm/filemanager/common/MSc%20DMA%20(Eng).pdf',
    sourceNote: '原目录 MSc in Data Analytics 不是澳门旅游大学 2027/28 正式项目名；已替换为官方 MSc in Digital Marketing and Analytics。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
