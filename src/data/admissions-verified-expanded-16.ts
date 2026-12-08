import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * 香港三校经济学硕士 2027/28 P1。
 *
 * 只收官网能逐条对上的项目：港大 Master of Economics、中大 MSc in Economics、
 * 港科大 MSc in Economics。港大官网学费与开学日期仍为 To be updated，
 * 不拿 2026/27 或其他来源的数字补空。
 */
export const expandedAdmissionsProgrammes16: AdmissionsProgramme[] = [
  {
    key: 'p_hong_kong_1112k6w',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港大学',
    programme: 'Master of Economics',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2027/28：官网待更新',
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
        '全日制 2 年；2027/28 学费与开学日期官网仍写 To be updated',
        '共 10 门课，可选 Data Analysis、Policy Analysis、Theory and Advanced Research 三个 stream',
        '最多可从商学院其他授课型硕士选 2 门选修',
      ],
      experience: '',
      portfolio: '',
      other: [
        '官网明确该项目可为 PhD 学习打基础；Theory and Advanced Research stream 可衔接海外 PhD',
        '2027/28 学费与 expected start date 当前均为 To be updated',
        '2026-12-08 核对时，2027 intake 已列到 R3（2027-02-26）',
      ],
      sourceUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
      sourceNote:
        '2026-12-08 核对港大 Master of Economics 官方项目页：全日制 2 年、10 门课、3 个 stream；2027 intake 四轮 2026-07-24、2026-09-28、2026-12-04、2027-02-26，均为 HKT 12:00；学术门槛为认可学士学位；2 封推荐人陈述；IELTS 6.0（单项 5.5）或 TOEFL 80 / 新版 4.5；学费与开学日期官网写 To be updated。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://portal.hku.hk/tpg-admissions/programme-details?programme=master-of-economics-hkubs',
    sourceNote: '项目级要求与 2027 intake 四轮均来自港大官方项目页；未补写官网尚未公布的 2027/28 学费或开学日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_6scip',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港中文大学',
    programme: 'MSc in Economics',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$358,000（全程，27 units）',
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
        '有良好的数学或统计学背景会优先考虑',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位，通常 Second Class honours 或平均 B',
        '英语 IELTS 6.5，或 TOEFL 79 / 新版 4.5，或 GMAT Verbal 21',
        '需要 2 封学术推荐信（confidential recommendations）',
        '2026-09-01 开放申请；三轮截止 2026-10-12、2026-12-14、2027-02-22',
        '滚动审理，额满即止；入围者可能被要求面试',
        '2027/28 学费 HK$358,000（27 units，待大学批准），分 2 期支付',
        '需提交成绩单、学位证/毕业证、英语成绩、2 封推荐信、身份证/护照、简历',
        '内地院校学位需提供教育部学历证书电子注册备案表',
      ],
      experience: '工作经验不是必需；评估会综合学术记录、工作经历、推荐信和语言能力。',
      portfolio: '',
      other: [
        '全日制 1 年；通常 8 月开课、次年 5 月结束',
        '27 units：12 units 必修 + 15 units 选修',
        '所有课程 3 units；最多可从经济学本科或其他相关课程选 3 units',
        '2026-12-08 核对时，下一轮为 2026-12-14',
      ],
      sourceUrl: 'https://admission.econ.cuhk.edu.hk/pg/master-economics/',
      sourceNote:
        '2026-12-08 核对中大 MSc Economics 官方 2027/28 招生页：1 年全日制、27 units（12 必修 + 15 选修）；2027/28 学费 HK$358,000，分 2 期；2026-09-01 开放，三轮 2026-10-12、2026-12-14、2027-02-22，滚动审理；学术门槛 Second Class / B，数学或统计背景优先；IELTS 6.5 / TOEFL 79 / 新版 4.5 / GMAT Verbal 21；2 封学术推荐信。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://admission.econ.cuhk.edu.hk/pg/master-economics/',
    sourceNote: '项目级要求、2027/28 学费与三轮截止均来自中大经济系官方招生页；未使用研究生院旧年份页面。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_c4homg',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港科技大学',
    programme: 'MSc in Economics',
    subject: '经济学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：HK$350,000（全程）',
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
        '认可机构学士学位或同等学历',
        '非经济学/商科背景需具备较强定量能力，并致力于学术学习与研究',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '认可学士学位；官网未设最低 GPA',
        '英语 IELTS 6.5（单项不低于 5.5）或 TOEFL 80（2026-01-21 前）/ 4.5（之后）',
        '2027/28 全日制非本地生截止 2027-02-15；本地生同为 2027-02-15',
        '商学院优先轮 2026-07-02 至 2026-08-15',
        '申请费 HK$800；滚动审理',
        '2027/28 学费 HK$350,000；30 credits，其中核心 14 credits、选修至少 16 credits',
        '可选 AI and Data Analytics、Economic Policy、Financial Economics 三个专业方向',
        'Research Preparation 方向需追加一学期、至少 36 credits，其中 6 credits 为 PhD 级课程',
      ],
      experience: '全日制不要求工作经验；相关经历会在评估中加分。',
      portfolio: '',
      other: [
        '全日制 1 年；Research Preparation 方向延长一个学期',
        '课程上限 34 credits；可选 MSc Project（2 credits）',
        '2026-12-08 核对时，下一轮为 2027-02-15',
      ],
      sourceUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-econ',
      sourceNote:
        '2026-12-08 核对港科大 2027/28 MSc Economics 官方课程页：全日制 1 年、HK$350,000、30 credits（核心 14 + 选修至少 16）；非本地/本地全日制截止均为 2027-02-15，优先轮 2026-07-02 至 2026-08-15，滚动审理；IELTS 6.5（单项 5.5）或 TOEFL 80 / 新版 4.5；申请费 HK$800；三个专业方向与 Research Preparation 追加学期均来自同页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-econ',
    sourceNote: '项目级要求、2027/28 学费与截止均来自港科大官方 2027/28 课程页；未把 2026/27 数据套入。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
