import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 第四批：St Andrews、Bath。
 *
 * 两校都能把 2027/28 学费、学制、英语门槛和申请动作逐条对上，因此本轮只收这两所，
 * 不再为了凑数量加入只有旧年份学费或课程页打不开的学校。
 */
export const expandedAdmissionsProgrammes30: AdmissionsProgramme[] = [
  {
    key: 'p_uk_c0lo7x',
    kind: 'phd',
    region: 'uk',
    university: 'University of St Andrews',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年',
    durationMonths: 36,
    tuitionText: '2027/28 国际 £28,140/年；英国学费待 UKRI 公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 7,
          note: 'Profile 3-D：总分 7.0，各单项不低于 6.5',
        },
        {
          test: 'toefl',
          minimum: 91,
          note: '总分 91，听力 19、阅读 19、写作 23、口语 22',
        },
        {
          test: 'pte',
          minimum: 79,
          note: 'PTE Academic：总分 79，各单项不低于 76',
        },
      ],
      requiredBackground: [
        '相关学科良好本科学位（good BSc）或国际同等学历',
        '学校按个案判断本科专业是否适合拟研究课题，不强制要求硕士',
        '许多申请者持有硕士学历，但 MSc 不是 PhD 的硬性前置',
      ],
      prerequisites: [
        '先写一份初步研究提案，说明研究问题、背景与方法',
        '联系潜在导师，并与其共同把提案打磨到可申请状态',
        '提交申请前必须与导师确认提案；没有提案的申请会被拒',
      ],
      manualHardRequirements: [
        '相关学科良好本科学位（或国际同等学历），不强制硕士',
        '英语 Profile 3-D：IELTS 7.0（单项 6.5）或 TOEFL 91（L19/R19/W23/S22）',
        '2027/28 学年入学；无统一申请截止，资助轮按各项目公告',
        '必须先联系导师并确认研究提案，未附提案的申请会被拒',
        '导师同意是录取与资助分配的前提，没有导师支持不会分配名额',
        '通过面试后，学校通常在面试一个月内发出正式结果',
        '2027/28 国际学费 £28,140/年；英国学费待 UKRI 公布',
      ],
      experience: '不强制工作经验；研究提案质量、本科成绩、导师匹配度与面试表现是主要评估依据。',
      portfolio: '',
      other: [
        'PhD 为 3–4 年全日制研究学位，无授课模块，以论文与 viva 答辩结束',
        'School of Computer Science 另有 EngD、MSc (Res) 与 MPhil，本条只录 PhD',
        '研究主题包括 AI 与符号计算、计算机系统、HCI、编程语言、健康信息学、负责任与可持续计算',
        '学校不保证录取即附带资助；studentship 会在 School blog 与 FindAPhD 单独公告',
        '非资助轮申请可能按个案处理，也可能被要求撤回后在下一年度轮次重投',
      ],
      sourceUrl: 'https://www.st-andrews.ac.uk/computer-science/prospective/pgr/',
      sourceNote:
        '2026-12-09 核对 St Andrews School of Computer Science PGR 官方页：PhD 3–4 年；良好本科学位即可、不强制硕士；英语 Profile 3-D 为 IELTS 7.0（单项 6.5）、TOEFL 91（L19/R19/W23/S22）、PTE 79（单项 76）；必须先联系导师并确认研究提案，未附提案会被拒；导师同意是录取与资助前提；2027/28 国际学费 £28,140 来自学校 Postgraduate tuition fees 页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.st-andrews.ac.uk/computer-science/prospective/pgr/',
    sourceNote:
      '项目名、学制、学术门槛、导师与提案要求来自 St Andrews School of Computer Science PGR 页；英语来自 Profile 3-D；2027/28 学费来自学校 Postgraduate tuition fees。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1mjxb0x',
    kind: 'phd',
    region: 'uk',
    university: 'University of Bath',
    programme: 'Computer Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制通常 4 年（最短 2 年，最长 4 年）',
    durationMonths: 48,
    tuitionText: '2027/28 国际 £31,350/年；英国学费待 UKRI 费率公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 90,
          note: '2026-01-20 前考试：总分 90，各单项不低于 21',
        },
        {
          test: 'toefl',
          minimum: 4.5,
          note: '2026-01-21 起新版分制：总分 4.5，各单项不低于 4.0',
        },
      ],
      requiredBackground: [
        '相关学科一等或二等一荣誉学位（first or upper second class）',
        '或相关学科硕士达到 Merit（或国际同等学历）',
        '部分由学术人员主导的项目会额外要求特定背景，以项目公告为准',
      ],
      prerequisites: [
        '查看 Department of Computer Science 的研究组，直接与导师讨论项目与资助',
        '提交两位推荐人，至少一位是最近就读院校的学术推荐人',
        '如拟研究课题涉及受 ATAS 管控的方向，国际生需预留 ATAS 审查时间',
      ],
      manualHardRequirements: [
        '相关学科一等/二等一荣誉学位，或硕士 Merit（或国际同等学历）',
        '英语 IELTS 6.5（单项 6.0）或 TOEFL 90（单项 21）/新版 4.5（单项 4.0）',
        '可随时入学，多数学生 9 月开学；国际生需在开学前 3 个月申请',
        '提交两位推荐人，至少一位为最近院校的学术推荐人',
        '国际生可能需要 ATAS 证书，需额外预留审查时间',
        '2027/28 国际学费 £31,350/年；英国学费待 UKRI 公布',
        '拟 2027 年 9 月入学的国际生，申请截止为 2027-06-30',
      ],
      experience: '不强制工作经验；学位成绩、推荐信与研究课题匹配度是主要评估依据。',
      portfolio: '',
      other: [
        '全日制通常 4 年完成，最短 2 年、最长通常 4 年；另有 part-time 0.5/0.6/0.8 FTE 版本',
        '可随时开始，绝大多数学生选择 9 月入学；导师会持续跟踪学术进度与福祉',
        '研究主题包括 AI、HCI、计算数学基础与视觉计算',
        '该 PhD 受英国 ATAS 管制，国际生可能需申请 ATAS 证书',
        '2027/28 国际学费 £31,350；学费每年可能按最高 8% 上调',
      ],
      sourceUrl: 'https://www.bath.ac.uk/courses/postgraduate-research/phd-computer-science-full-time/',
      sourceNote:
        '2026-12-09 核对 Bath Computer Science PhD 官方课程页：全日制通常 4 年、最短 2 年、最长 4 年；一等/二等一荣誉学位或硕士 Merit；IELTS 6.5（单项 6.0）、TOEFL 90（单项 21）/新版 4.5（单项 4.0）；两位推荐人且至少一位学术；可随时入学，多数 9 月；国际生开学前 3 个月截止；需注意 ATAS。2027/28 国际学费 £31,350 来自 Bath Faculty of Science PGR 2027/28 fee page。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.bath.ac.uk/courses/postgraduate-research/phd-computer-science-full-time/',
    sourceNote:
      '项目名、学制、入学要求、推荐信、截止规则与 ATAS 来自 Bath 官方课程页；2027/28 国际学费来自 Faculty of Science PGR fee page。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
