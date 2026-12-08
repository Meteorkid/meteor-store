import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * 香港三校金融硕士 2027/28 P1。
 *
 * 港大正式项目名是 Master of Finance，学制 2 年；官网项目页学费仍写
 * To be updated，2027 intake 的 HK$508,000 来自港大商学院官方招生页。
 * 中大官网当前 2027/28 只列全日制最终截止 2027-03-31，未把旧早轮日期写回。
 */
export const expandedAdmissionsProgrammes17: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_f52wew',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港大学',
    programme: 'Master of Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027/28：HK$508,000（全程）；押金 HK$169,000',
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
        '需要 2 封推荐人陈述；至少 1 封来自已毕业或将毕业院校的学术推荐人，并附院校官网个人主页或目录链接',
        '英语 IELTS 6.0（单项不低于 5.5）或 TOEFL 80（2026-01-21 前）/ 4.5（之后）',
        '2027 intake 三轮：2026-07-24、2026-09-28、2026-12-04，均为 HKT 12:00',
        '全日制 2 年；单方向 12 门课，双方向 14 门课',
        '方向：Corporate Finance、Financial Engineering、Risk Management，最多选两个',
        '2027 intake 学费 HK$508,000，押金 HK$169,000；申请费 HK$780',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027/28 学费为 proposed fee，须经大学最终批准',
        '最多可从商学院其他授课型硕士选 2 门选修',
        'GMAT/GRE 不强制，良好成绩会被有利考虑',
        '一般无需面试，但可能被邀请录制并上传额外的 mandatory admission video',
        '课程与 CFA Institute、GARP 有合作，覆盖 CFA / FRM 考试内容',
      ],
      sourceUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-finance-hkubs',
      sourceNote:
        '2026-12-08 核对港大 Master of Finance 官方项目页与商学院招生页：全日制 2 年；单方向 12 门 / 双方向 14 门；三个方向；2027 intake 三轮 2026-07-24、2026-09-28、2026-12-04（HKT 12:00）；2 封推荐人陈述，至少 1 封学术推荐；IELTS 6.0（单项 5.5）或 TOEFL 80 / 新版 4.5；2027 intake 学费 HK$508,000、押金 HK$169,000、申请费 HK$780。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-finance-hkubs',
    sourceNote: '项目名、2 年学制、三轮截止与学术门槛来自港大官方项目页；2027 intake 学费与押金来自港大商学院官方招生页，未把项目页的 To be updated 当成免费或空值。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_pairpd',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港中文大学',
    programme: 'MSc in Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$460,000（全程，全日制）',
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
        '认可学士学位，通常 Second Class honours 或平均 B；或同等专业资格',
        '英语 IELTS 6.5，或 TOEFL 79 / 新版 4.5，或 GMAT Verbal 21',
        'GMAT/GRE 不强制，但良好成绩会增强申请',
        '需要 2 位推荐人提交推荐信',
        '2027/28 全日制截止 2027-03-31；滚动审理，额满可能提前关闭',
        '2027/28 学费 HK$460,000（待大学批准），分 3 期：HK$160,000 押金 + HK$150,000 + HK$150,000',
        '申请费 HK$500',
      ],
      experience: '全日制不要求工作经验；兼读制优先考虑具备 2 年毕业后全职工作经验的申请者。',
      portfolio: '',
      other: [
        '全日制 1 年；2027 年 9 月开学',
        '全日制最低 36 units',
        '未入选某一轮的申请会自动进入后续轮次继续评估，直到招生关闭',
        '若最后截止后约 2 个月仍未收到通知，可按未获录取处理；官方不接受邮件或电话查询结果',
      ],
      sourceUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/mscfin/admissions/',
      sourceNote:
        '2026-12-08 核对中大 MSc Finance 官方 2027/28 招生页（live 页面）：全日制 1 年、2027 年 9 月开学；2027/28 学费 HK$460,000，分 3 期；全日制截止 2027-03-31，滚动审理；学术门槛 Second Class / B；2 位推荐人；英语与 GMAT 要求按商学院研究生通用要求；未使用旧早轮 2026-07-31。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://masters.bschool.cuhk.edu.hk/programmes/mscfin/admissions/',
    sourceNote: '2027/28 学费、全日制截止与录取规则来自中大商学院金融硕士官方招生页；英语分数按该页链接的商学院研究生通用要求填写。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_yuh6eg',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港科技大学',
    programme: 'MSc in Finance',
    subject: '金融',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$460,000（全程）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '学术类；单项不低于 5.5' },
        { test: 'toefl', minimum: 80, note: '2026-01-21 前考试；网考' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起新版 TOEFL 总分 4.5' },
      ],
      requiredBackground: [
        '认可机构学士学位或同等学历，学术表现良好',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位；官网未设最低 GPA',
        '英语 IELTS 6.5（单项不低于 5.5）或 TOEFL 80（2026-01-21 前）/ 4.5（之后）',
        '全日制不要求工作经验；有相关经验会加分；兼读制要求 1 年毕业后全职工作经验',
        '2027/28 全日制四轮：2026-10-11、2026-11-29、2027-01-10、2027-02-28',
        '商学院优先轮：2026-07-02 至 2026-08-15',
        '申请费 HK$800；入围者需参加面试',
        '2027/28 学费 HK$460,000；30 credits（核心 12 + 选修 18）；四个方向：Investment Management、Financial Analysis、Digital Finance、Green Finance',
        '需要 2 封学术推荐信；个人陈述与带照片简历',
      ],
      experience: '全日制不要求工作经验，有相关经验会加分；兼读制要求 1 年毕业后全职工作经验。',
      portfolio: '',
      other: [
        '全日制 1 年；兼读制 2 年',
        'GMAT/GRE 不强制，但强分会增强申请；没有最低分数要求',
        '2026-12-08 核对时，下一轮为 2027-01-10',
      ],
      sourceUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-fina',
      sourceNote:
        '2026-12-08 核对港科大 2027/28 MSc Finance 官方课程页：全日制 1 年、HK$460,000、30 credits（核心 12 + 选修 18）；四轮 2026-10-11、2026-11-29、2027-01-10、2027-02-28，优先轮 2026-07-02 至 2026-08-15；IELTS 6.5（单项 5.5）或 TOEFL 80 / 新版 4.5；申请费 HK$800；四个方向；全日制不要求工作经验，兼读制要求 1 年。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-fina',
    sourceNote: '项目级要求、2027/28 学费、四轮截止与优先轮来自港科大官方 2027/28 课程页；面试、2 封推荐信与材料清单来自同项目官方招生页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
