import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 英国研究型补强批次 1。
 *
 * Cambridge 的 MPhil in Engineering 是研究型学位（12 个月全日制），
 * 官方 Requirements 页给出荣誉等级、背景偏好与英语小分，Overview 页给出
 * 2027 申请开放日、截止日、开学日与课程奖学金截止。学费表由前端脚本渲染，
 * 抽取不到具体数字，因此不写金额。
 */
export const expandedAdmissionsProgrammes54: AdmissionsProgramme[] = [
  {
    key: 'p_uk_8gn6ax',
    kind: 'masters',
    region: 'uk',
    university: 'University of Cambridge',
    programme: 'MPhil in Engineering',
    subject: '工程学',
    studyType: 'research',
    studyMode: '全日制 12 个月；兼读 24 个月',
    durationMonths: 12,
    tuitionText: '',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7.0, note: '听力 7.0、写作 7.0、口语 7.0、阅读 6.5' },
        { test: 'toefl', minimum: 100, note: '听、说、读、写各项均不低于 25' },
      ],
      requiredBackground: [
        '英国二等一级荣誉学位（Good II.i Honours）或同等学历',
        '多数成功申请者来自工程、自然科学，或计算机科学、数学等相关背景',
        '其他背景（如管理学、医学）并非一律不接受，但须先与潜在导师确认课题是否匹配',
      ],
      prerequisites: [
        '申请前需联系潜在导师，确认研究课题可行且导师有接收名额（官方 Overview 明确要求）',
        '录取后办理签证需要 ATAS 认证，CAH3 代码会写进录取通知',
      ],
      manualHardRequirements: [
        '研究型学位，必须提前套磁并确认导师',
        '需满足英国二等一级荣誉学位或同等学历',
        '国际生需 ATAS 认证才能申请签证',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027 年 Michaelmas 入学：2026-09-09 开放申请，2027-05-13 截止，2027-10-01 开学',
        '课程奖学金截止 2026-12-08（已过）；Gates Cambridge 美国轮截止 2026-10-14',
        '官网提示部分课程可能提前关闭申请，建议尽早提交',
      ],
      sourceUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmeg/requirements',
      sourceNote:
        '2026-12-14 复核 Cambridge 官方 MPhil in Engineering 页面：Requirements 页写明 Good II.i Honours、工程/自然科学/计算机/数学等背景偏好，IELTS 7.0（听 7.0、写 7.0、说 7.0、读 6.5），TOEFL 100（各项 25）；Overview 页写明 12 个月全日制、24 个月兼读、2026-09-09 开放、2027-05-13 截止、2027-10-01 开学、课程奖学金 2026-12-08 截止；需 ATAS。学费表由脚本渲染，未能抽取具体金额，因此未写学费。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmeg',
    sourceNote:
      'Cambridge 官方课程页（Requirements / Overview）：荣誉等级、背景偏好、英语小分、2027 申请与奖学金日期均可逐条核对；学费表为脚本渲染，未写金额。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
];