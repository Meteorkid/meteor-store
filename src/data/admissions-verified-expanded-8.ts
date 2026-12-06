import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-06';

/**
 * 2027/28 澳门科技大学与新加坡社科大学批次。
 *
 * 只录官网能对上的正式名称：
 * - MUST 没有独立的 MSc Computer Science / MSc Data Science；
 *   官方硕士列表对应的是 MSc Information Technology、MSc Applied Mathematics and Data Science、
 *   MSc Artificial Intelligence。目录已改成前两个正式项目，AI 沿用已核验条目。
 * - SUSS 没有 plain MSc Data Science；2027 年 7 月入学的是
 *   Master of Science in Data Analytics and Visualisation（中文授课）。
 */
export const expandedAdmissionsProgrammes8: AdmissionsProgramme[] = [
  {
    key: 'p_macau_12hgo44',
    kind: 'masters',
    region: 'macau',
    university: '澳门科技大学',
    programme: 'MSc in Information Technology',
    subject: '计算机科学',
    studyType: 'taught',
    studyMode: '全日制 2 年（最长 3 年）',
    durationMonths: 24,
    tuitionText: '以澳门科技大学最新学费页为准',
    currency: 'MOP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '修读资讯科技或相关专业的学士学位',
        '色盲者不可报读',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '须提交英语能力证明；官网未设统一最低分',
      ],
      experience: '',
      portfolio: '',
      other: [
        '中文/英文授课，全日制 2 年，最长 3 年',
        '三个专业方向：计算机与资讯系统、通讯工程、太空资讯技术',
        '2027/2028 学年秋季入学第二轮：2026-11-17 至 2027-03-31；官方仅列日期',
        '面试按需要安排，具体以网上报名系统通知为准',
      ],
      sourceUrl: 'https://fie.must.edu.mo/id-1439/program/view/id-210.html?locale=zh_CN',
      sourceNote:
        '澳门科技大学创新工程学院理学硕士（资讯科技）官方课程页，以及研究生院 2027/2028 硕士课程列表：2 年、中文/英文、资讯科技或相关专业、色盲者不可报读、须提交英语能力证明；2027/2028 秋季第二轮为 2026-11-17 至 2027-03-31。官网未列统一英语最低分。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://fie.must.edu.mo/id-1439/program/view/id-210.html?locale=zh_CN',
    sourceNote: '原目录的 MSc in Computer Science 不是澳科大官方硕士名称；已替换为官方 MSc in Information Technology。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_macau_5ucevk',
    kind: 'masters',
    region: 'macau',
    university: '澳门科技大学',
    programme: 'MSc in Applied Mathematics and Data Science',
    subject: '数据科学',
    studyType: 'taught',
    studyMode: '全日制 2 年（最长 3 年）',
    durationMonths: 24,
    tuitionText: '以澳门科技大学最新学费页为准',
    currency: 'MOP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '数学、物理、计算机、工程、统计、经济、生物、医学或相关专业的学士学位',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '须提交英语能力证明；官网未设统一最低分',
      ],
      experience: '',
      portfolio: '',
      other: [
        '中文/英文授课，全日制 2 年，最长 3 年',
        '研究方向：应用数学、数据挖掘、机器学习',
        '必修数据科学中的数学方法、数值线性代数、数据科学开源工具、应用统计分析、数据挖掘、机器学习、时间序列分析',
        '2027/2028 学年秋季入学第二轮：2026-11-17 至 2027-03-31；官方仅列日期',
        '学院将按课程需要遴选合适申请者参加面试',
      ],
      sourceUrl: 'https://fie.must.edu.mo/id-1439/program/view/id-215.html',
      sourceNote:
        '澳门科技大学创新工程学院应用数学与数据科学硕士官方课程页，以及研究生院 2027/2028 硕士课程列表：2 年、中文/英文、数学/物理/计算机/工程/统计/经济/生物/医学等相关学士、须提交英语能力证明；2027/2028 秋季第二轮为 2026-11-17 至 2027-03-31。官网未列统一英语最低分。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://fie.must.edu.mo/id-1439/program/view/id-215.html',
    sourceNote: '原目录的 MSc in Data Science 不是澳科大官方硕士名称；已替换为官方 MSc in Applied Mathematics and Data Science。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_singapore_1guuftl',
    kind: 'masters',
    region: 'singapore',
    university: '新加坡社科大学',
    programme: 'Master of Science in Data Analytics and Visualisation',
    subject: '数据科学',
    studyType: 'taught',
    studyMode: '全日制 1 年（最长 1.5 年）',
    durationMonths: 12,
    tuitionText: '以 SUSS 官网学费页为准',
    currency: 'SGD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '官方认可的本科学士学位或同等资质',
        '相关工作经验和其他资质可按个别情况考虑',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '提交一份中文简历',
        '母语非中文且学位非中文院校授予：HSK 5 级 180 分或以上',
        '可能需要参加招生委员会面试',
      ],
      experience: '工作经验不是必需条件，但可以增加申请优势',
      portfolio: '',
      other: [
        '中文授课与考核；全日制 1 年完成，最长 1.5 年',
        '国际学生必须申请全日制速成轨 MSDAV-A',
        '2027 年 7 月入学；申请期 2026-10-16 至 2027-04-15',
        '修满 60 学分且 CGPA 至少 3.0；无学分豁免',
        '一年两次入学（1 月和 7 月）',
      ],
      sourceUrl: 'https://www.suss.edu.sg/programmes/detail/master-of-science-in-data-analytics-and-visualisation-chinese',
      sourceNote:
        'SUSS 官方 2027 年 7 月入学项目页：申请期 2026-10-16 至 2027-04-15；全日制 1 年、最长 1.5 年；国际学生必须全日制；认可学士学位；中文简历；非中文母语/非中文院校学位需 HSK 5 180；可能面试；60 学分、CGPA 3.0。学费金额未在项目页列出。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.suss.edu.sg/programmes/detail/master-of-science-in-data-analytics-and-visualisation-chinese',
    sourceNote: '原目录的 MSc in Data Science 不是 SUSS 2027 项目名称；已替换为官方中文授课 Master of Science in Data Analytics and Visualisation。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
