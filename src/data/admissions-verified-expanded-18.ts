import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * 香港三校会计硕士 2027/28 P1。
 *
 * 只录官网项目页能逐条对上的字段：
 * - 港大 Master of Accounting 官方项目页明确写 Full-time、Expected Duration 2 years、
 *   四轮截止（含 2027-02-26 R3），学费仍写 To be updated；
 * - 中大 Master of Accountancy 2027/28 招生页写全日制 1 年、HK$420,000、2027-03-31；
 * - 港科大 MSc in Accounting 2027/28 课程页写 1 年、HK$428,000、2027-04-01。
 */
export const expandedAdmissionsProgrammes18: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_ea0d9j',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港大学',
    programme: 'Master of Accounting',
    subject: '会计学',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027/28：官网项目页仍写 To be updated，未公布金额',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6, note: '总分 6.0；单项不低于 5.5' },
        { test: 'toefl', minimum: 80, note: '2026-01-21 前考试；网考' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起新版 TOEFL 总分 4.5' },
      ],
      requiredBackground: [
        '认可大学学士学位或同等学历',
        '官网未设最低 GPA，也未限定本科专业',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位或同等学历；官网未设最低 GPA',
        '需要 2 封推荐人陈述（statements from two referees）',
        '英语 IELTS 6.0（单项不低于 5.5）或 TOEFL 80（2026-01-21 前）/ 4.5（之后）',
        '2027 intake 四轮：2026-07-24、2026-09-28、2026-12-04、2027-02-26，均为 HKT 12:00',
        '全日制 2 年；单方向 12 门课，双方向 14 门课',
        '三个方向：Accounting Analytics and Big Data、Financial Reporting and Valuation、ESG and Strategic Management',
        '2027/28 学费在官方项目页仍为 To be updated，不能写成已公布金额',
      ],
      experience: '',
      portfolio: '',
      other: [
        '课程获 ACCA、CPA Australia、CIMA、HKICPA 认证',
        'GMAT/GRE 不强制；良好成绩、商科学位或会计相关工作经验会被有利考虑',
        '最多可从商学院其他授课型硕士选 2 门选修',
      ],
      sourceUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-accounting-hkubs',
      sourceNote:
        '2026-12-08 核对港大 Master of Accounting 官方项目页：Full-time、Expected Duration 2 years；2027 intake 四轮 2026-07-24、2026-09-28、2026-12-04、2027-02-26（HKT 12:00）；2 封推荐人陈述；IELTS 6.0（单项 5.5）或 TOEFL 80 / 新版 4.5；学费 To be updated。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-accounting-hkubs',
    sourceNote: '项目名、2 年学制、四轮截止、推荐人与英语门槛均来自港大官方项目页；学费保留官网 To be updated，未用第三方金额补齐。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_1x2sdse',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港中文大学',
    programme: 'Master of Accountancy',
    subject: '会计学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$420,000（全日制全程，分 3 期）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '学术类；总分 6.5' },
        { test: 'toefl', minimum: 79, note: '网考 / 家庭版；满分 120' },
        { test: 'toefl', minimum: 4.5, note: '新版 TOEFL；满分 6' },
      ],
      requiredBackground: [
        '认可大学学士学位，通常不低于 Second Class honours 或平均 B',
        '或具备与学士学位同等的专业资格',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位，通常不低于 Second Class honours 或平均 B；或同等专业资格',
        '英语 IELTS 6.5 / TOEFL 79（新版 4.5）或 GMAT Verbal 21',
        '2027/28 全日制截止 2027-03-31；兼读制 2027-04-30',
        '滚动审理，额满可能提前关闭；官方建议尽早申请',
        '全日制 1 年；兼读制 2 年；2027 年 9 月开学',
        '2027/28 全日制学费 HK$420,000，分 3 期各 HK$140,000',
        'GMAT/GRE 不强制；良好成绩会增强申请',
      ],
      experience: '全日制不要求工作经验；兼读制偏好具备相关全职工作经验。',
      portfolio: '',
      other: [
        '2027/28 兼读制学费 HK$360,000',
        '官网允许以同等专业资格申请，并优先考虑具备相关 post-qualification 全职经验者',
      ],
      sourceUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/macc/',
      sourceNote:
        '2026-12-08 核对中大 Master of Accountancy 官方 2027/28 招生页（live，带查询串）：全日制 1 年、兼读制 2 年；全日制学费 HK$420,000（3 期各 140,000）；全日制截止 2027-03-31、兼读制 2027-04-30，滚动至额满；英语要求来自中大商学院官方 admission-requirements 页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/macc/',
    sourceNote: '项目名、学制、学费、截止与滚动规则来自中大官方 2027/28 招生页；英语门槛来自中大商学院官方统一要求页；未使用旧年份或搜索缓存日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_15cxnpz',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港科技大学',
    programme: 'MSc in Accounting',
    subject: '会计学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$428,000（全程）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '学术类；总分 6.5，单项不低于 5.5' },
        { test: 'toefl', minimum: 80, note: '2026-01-21 前考试；网考' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起新版 TOEFL 总分 4.5' },
      ],
      requiredBackground: [
        '认可机构学士学位或同等学历',
        '商科本科优先；非商科需满足统计课程、CPA 财务报告/会计科目或 2 年会计相关全职经验之一',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位或同等学历',
        '英语 IELTS 6.5（单项 5.5）或 TOEFL 80（2026-01-21 前）/ 4.5（之后）',
        '商科学位优先；非商科需满足以下之一：本科统计课程合格、通过认可 CPA 考试的财务报告/财务会计科目、2 年毕业后会计相关全职经验',
        '2027/28 全日制（本地与非本地）截止 2027-04-01',
        '滚动审理；商学院优先轮 2026-07-02 至 2026-08-15',
        '2027/28 学费 HK$428,000；30 credits（核心 12 + 选修 18）',
        '申请费 HK$800',
        'GMAT/GRE 不强制；有成绩会被考虑，工作经验会增加权重',
      ],
      experience: '非商科申请者可用 2 年毕业后会计相关全职经验满足项目特定条件；一般工作经验会增加录取权重。',
      portfolio: '',
      other: [
        'HKICPA QP 为可选路径；需补足六门基础科目，缺超过两门者不获录取',
        '补修本科基础课程每门另收 HK$10,000，且不计入项目学分',
      ],
      sourceUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-acct',
      sourceNote:
        '2026-12-08 核对港科大 2027/28 MSc in Accounting 官方课程页：全日制 1 年；HK$428,000；30 credits（核心 12 + 选修 18）；英语 IELTS 6.5（单项 5.5）或 TOEFL 80 / 新版 4.5；2027/28 全日制截止 2027-04-01；优先轮 2026-07-02 至 2026-08-15；申请费 HK$800。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-acct',
    sourceNote: '项目名、学制、学费、学分、英语门槛、截止与优先轮均来自港科大 2027/28 官方课程页；未写入官网未列的最低 GPA 或推荐信数量。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
