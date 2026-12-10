import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国 CS PhD 第二批：Bristol、Warwick、Glasgow。
 *
 * 三校都只取 2027/28 官方课程页能逐条对上的内容。Warwick 2027 课程仍在
 * 学校审批中，页面明确提示申请前要复查；Glasgow 的 UK 学费尚未公布，
 * 只写国际生已公布金额，不拿 2026/27 数字冒充 2027/28。
 */
export const expandedAdmissionsProgrammes28: AdmissionsProgramme[] = [
  {
    key: 'p_uk_vgx8uf',
    kind: 'phd',
    region: 'uk',
    university: 'University of Bristol',
    programme: 'PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制最长 4 年（兼读最长 8 年）',
    durationMonths: 48,
    tuitionText:
      '2027/28 国际 £28,300/年；英国 £5,343/年；兼读减半；学费每年 review，可能按最高 8% 上调',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'Profile E：总分 6.5，各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 88,
          note: '2026-01-20 前考试：总分 88，阅读 20、听力 19、口语 22、写作 22',
        },
        {
          test: 'toefl',
          minimum: 4.5,
          note: '2026-01-21 起新版分制：总分 4.5，各单项不低于 4.5',
        },
      ],
      requiredBackground: [
        '相关学科硕士达到 Merit（或国际同等学历）',
        '没有硕士学位的申请者，若本科为一等荣誉学位，可按例外个案评估',
        '需要提供能证明具备研究型学位学习能力的证据',
      ],
      prerequisites: [
        '申请前联系潜在导师，讨论研究课题与可用项目',
        '提交 Supervisor Suitability Form，确认导师愿意支持申请',
        '研究提案应与导师研究方向一致，并说明研究问题、方法与可行性',
      ],
      manualHardRequirements: [
        '相关学科硕士 Merit，或一等荣誉本科按例外个案评估',
        '英语 Profile E：IELTS 6.5（单项 6.0）或 TOEFL 88（R20/L19/S22/W22）/新版 4.5（单项 4.5）',
        '2027 年 9 月入学；国际生申请截止 2027-07-31，英国生 2027-08-16',
        '申请前必须联系导师并提交 Supervisor Suitability Form',
        '通过 Bristol 在线申请系统提交申请，材料按 2027 入学申请系统要求准备',
        '2027/28 国际学费 £28,300/年，英国学费 £5,343/年，兼读减半',
        '学费每年 review，长学制预算需考虑每年最高 8% 的上调',
      ],
      experience: '不要求工作经验；硕士研究项目、论文、研究提案与导师匹配度是主要评估证据。',
      portfolio: '',
      other: [
        'PhD 全日制最长 4 年、兼读最长 8 年；2027 年 9 月起可入学',
        'School of Computer Science 研究覆盖智能系统、数字媒体、计算基础、个人系统、体系结构与设计',
        '2027 入学 Admissions Statement 在核对时仍标注“2026 版，2027 版秋季发布”，材料清单以申请系统为准',
        '国际生若需 ATAS，应额外预留签证与审查时间',
      ],
      sourceUrl: 'https://www.bristol.ac.uk/study/postgraduate/research/computer-science/',
      sourceNote:
        '2026-12-09 核对 Bristol PhD Computer Science 2027 entry 官方课程页：全日制最长 4 年/兼读 8 年；硕士 Merit 或一等本科例外；Profile E 英语 IELTS 6.5（单项 6.0）、TOEFL 88（R20/L19/S22/W22）/新版 4.5（单项 4.5）；2027/28 国际学费 £28,300、英国 £5,343；国际生截止 2027-07-31、英国生 2027-08-16；需先联系导师并提交 Supervisor Suitability Form。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.bristol.ac.uk/study/postgraduate/research/computer-science/',
    sourceNote:
      '项目名、2027 入学要求、学费与截止来自 Bristol 官方课程页；英语分数来自 Bristol Profile E 官方页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1qm2v98',
    kind: 'phd',
    region: 'uk',
    university: 'The University of Warwick',
    programme: 'Computer Science MPhil/PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年（兼读最长 7 年）',
    durationMonths: 36,
    tuitionText:
      '2027/28 国际 Band 2 £34,765/年；英国 £5,395/年（UKRI 估算）；兼读为全日制 60%',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'Band A：总分 6.5，各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '英国 2:1 荣誉学位（或国际同等学历）',
        '相关学科硕士优先，但不是硬性要求',
      ],
      prerequisites: [
        '申请前确定并联系潜在导师；没有导师接收通常不会被录取',
        '提交与导师研究方向一致的研究提案',
        '提交两位学术推荐人的邮箱，由学校联系推荐人',
      ],
      manualHardRequirements: [
        '2:1 荣誉学位（或国际同等学历），相关硕士优先',
        '英语 Band A：IELTS 6.5（单项 6.0）',
        '2027-10-04 开学；需要英国签证的申请者截止 2027-08-02',
        '必须先找到愿意接收的学术导师，没有导师通常不能录取',
        '提交研究提案，并先发给潜在导师确认方向',
        '提交两位学术推荐人信息',
        '2027/28 国际 Band 2 学费 £34,765/年，英国 £5,395/年（估算）',
      ],
      experience: '不强制工作经验；研究提案、本科/硕士成绩和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        'MPhil/PhD 全日制 3–4 年、兼读最长 7 年；2027-10-04 开学',
        'Warwick 2027 课程页明确提示“2027 entry 仍在学校审批中”，申请前必须复查最新页面',
        'Computer Science 属于国际生 Band 2；英国学费为 UKRI 费率估算，最终以 offer 为准',
        '逾期申请仍可能被接收，但学校不保证来得及完成签证与 CAS',
      ],
      sourceUrl: 'https://warwick.ac.uk/study/postgraduate/courses/phd-computer-science/',
      sourceNote:
        '2026-12-09 核对 Warwick Computer Science MPhil/PhD 2027 entry 官方课程页：全日制 3–4 年/兼读最长 7 年；2027-10-04 开学；2:1 学位、相关硕士优先；IELTS 6.5（单项 6.0）；两位学术推荐人；必须先联系导师并提交研究提案；需要签证者截止 2027-08-02。学费来自 Warwick PGR 2027/28 fee table：CS 为 Band 2，国际 £34,765、英国 £5,395（估算）。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://warwick.ac.uk/study/postgraduate/courses/phd-computer-science/',
    sourceNote:
      '项目名、学制、入学要求与截止来自 Warwick 官方 2027 entry 课程页；学费来自 Warwick PGR fee table 2027/28。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_3p4ruz',
    kind: 'phd',
    region: 'uk',
    university: 'University of Glasgow',
    programme: 'Computing Science PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年（兼读 6–8 年）',
    durationMonths: 36,
    tuitionText: '2027/28 International & EU £33,708/年；UK 待公布；兼读为全日制一半',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，各单项不低于 6.0；接受 IELTS One Skill Retake',
        },
        {
          test: 'toefl',
          minimum: 90,
          note: '2026-01-20 前考试：总分 90，阅读 20、听力 19、口语 19、写作 21',
        },
        {
          test: 'toefl',
          minimum: 92,
          note: '2026-01-21 起新版分制：总分 92，各单项不低于 4.5',
        },
        {
          test: 'pte',
          minimum: 65,
          note: 'PTE Academic：总分 65，阅读/听力/写作不低于 60，口语不低于 65',
        },
      ],
      requiredBackground: [
        '通常要求英国 2:1 荣誉学位（或国际同等学历）',
        '计算机科学或相关学科背景；硕士学历可作为加分项',
      ],
      prerequisites: [
        '申请前必须联系 School of Computing Science 的潜在导师，并获得学术支持',
        '提交研究提案，按学院模板说明研究问题、背景、方法与计划',
        '提交两位推荐人（至少一位学术推荐人）',
      ],
      manualHardRequirements: [
        '通常要求 2:1 荣誉学位（或国际同等学历）',
        '英语 IELTS 6.5（单项 6.0）或 TOEFL 90（R20/L19/S19/W21）/新版 92（单项 4.5）',
        '2027 年 10 月或之后入学；学生资助轮截止 2027-01-31',
        '申请前必须联系潜在导师，未获学院学术支持的申请很难成功',
        '提交成绩单、学位证、CV、研究提案和两位推荐人',
        '2027/28 国际生学费 £33,708/年；英国学费待公布',
        '普通入学可随时申请；申请资助者必须在 2027-01-31 前提交',
      ],
      experience: '不要求工作经验；研究提案、学术成绩与导师支持是主要评估证据。',
      portfolio: '',
      other: [
        'PhD 全日制 3–4 年、兼读 6–8 年；MSc (Research) 与 MPhil 为不同项目，本条只录 PhD',
        'School of Computing Science 研究分为 FATA、GIST、IDA、GLASS 等方向',
        '2027/28 国际生学费 £33,708；英国学费页面标注“待确认”',
        '学校为 2027 年 10 月入学的学生提供多项 studentship，申请截止 2027-01-31',
      ],
      sourceUrl: 'https://www.gla.ac.uk/postgraduate/research/computing/',
      sourceNote:
        '2026-12-09 核对 Glasgow Computing Science PhD 官方页：全日制 3–4 年/兼读 6–8 年；通常 2:1 学位；IELTS 6.5（单项 6.0）、TOEFL 90（R20/L19/S19/W21）/新版 92（单项 4.5）、PTE 65；需成绩单、学位证、CV、研究提案、两位推荐人，且必须先联系导师；2027/28 国际学费 £33,708。资助轮 2027-01-31 来自 School of Computing Science studentship 官方页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.gla.ac.uk/postgraduate/research/computing/',
    sourceNote:
      '项目名、学制、入学要求、英语与学费来自 Glasgow 官方 Computing Science 研究学位页；资助轮截止来自 School of Computing Science studentship 页。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1n3jr0z',
    kind: 'phd',
    region: 'uk',
    university: 'Queen Mary University of London',
    programme: 'PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 6–7 年',
    durationMonths: 36,
    tuitionText: '2027/28 国际生 PGR 学费待官网公布（当前只公布 2026/27 费率）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，写作、听力、阅读、口语均不低于 6.0（QMUL EECS Band 4）',
        },
      ],
      requiredBackground: [
        '英国本科 2:1 或海外同等学历；相关硕士学历不是硬性要求，但研究型项目通常更有竞争力',
        '计算机科学、电子工程、数学等相关背景；其他学历可按相关研究经历个案评估',
      ],
      prerequisites: [
        '申请前先确定 QMUL EECS 的研究组与潜在导师，并在申请中写明',
        '提交不超过 500 字的研究兴趣陈述（Statement of Research Interests）',
        '提交一篇文章/论文/毕业设计章节作为写作样本',
      ],
      manualHardRequirements: [
        '英国本科 2:1 或海外同等学历；相关硕士或研究经历可增强竞争力',
        '英语 QMUL EECS Band 4：IELTS 6.5（写作、听力、阅读、口语均 6.0）',
        '没有统一申请截止日期，全年接受申请；奖学金与学生资助按各自截止',
        '申请前联系研究组/导师；提交 500 字研究兴趣陈述、写作样本、CV、成绩单与两封推荐信',
        '研究学位通常全日制 3–4 年、兼读 6–7 年；通常 9 月入学',
        '2027/28 PGR 学费尚未公布；不要用 2026/27 金额替代',
      ],
      experience: '不要求工作经验；研究项目、硕士课题、论文与写作样本是主要评估证据。',
      portfolio: '',
      other: [
        'QMUL EECS 研究覆盖计算机科学、数据科学、网络、认知与创造性计算、AI 等方向',
        '多数博士生通过 QMUL 或 Doctoral Training Programme 的 studentship 获得资助',
        '官方申请不收取申请费；研究学位通常 9 月入学',
      ],
      sourceUrl: 'https://www.qmul.ac.uk/postgraduate/research/applying-for-a-research-degree/',
      sourceNote:
        '2026-12-10 核对 QMUL 官方 Applying for a Research Degree 页：通常全日制 3–4 年、兼读 6–7 年；没有固定申请截止日期，全年可申请；通常要求英国 2:1 或同等学历，相关硕士/研究经历增强竞争力；申请费为 0。EECS how-to-apply 页要求先联系研究组/导师，提交 500 字研究兴趣陈述、写作样本、CV、成绩单与两封推荐信。英语 Band 4 来自 QMUL 官方 English Language Requirements 页：IELTS 6.5，写作/听力/阅读/口语均 6.0。2027/28 PGR 学费未公布，保留待公布。',
      verifiedOn: '2026-12-10',
      isDemo: false,
    },
    officialUrl: 'https://www.qmul.ac.uk/eecs/phd/',
    sourceNote:
      '项目名、学制与研究方向来自 QMUL EECS 官方 Research degrees 页；申请流程、材料与截止说明来自 QMUL 研究学位申请页与 EECS how-to-apply 页。',
    verifiedOn: '2026-12-10',
    isDemo: false,
  },
  {
    key: 'p_singapore_6j4ajd',
    kind: 'phd',
    region: 'singapore',
    university: 'National University of Singapore',
    programme: 'PhD in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 4 年（最长 5 年）',
    durationMonths: 48,
    tuitionText: '2027/28 国际生研究型学费待 NUS 公布；官网当前只列 AY2026/27 费率',
    currency: 'SGD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.0,
          note: '总分不低于 6.0；TOEFL iBT 不低于 90；成绩两年内有效',
        },
        {
          test: 'toefl',
          minimum: 90,
          note: 'TOEFL iBT 最低 90；IELTS 最低 6.0；成绩两年内有效',
        },
      ],
      requiredBackground: [
        '相关计算机或相关学科的良好本科/硕士学历',
        '申请研究奖学金需本科至少二等一荣誉（2nd Class Upper）或同等学历',
      ],
      prerequisites: [
        '提交 Statement of Purpose 与 CV，均必须在申请时上传',
        '提交两封学术推荐信（在线 referee reports）',
        '提交学位证、完整成绩单与英语成绩；非英文材料需认证翻译',
        'GRE 不强制但建议提交；印度高校毕业生可用 GATE 替代',
      ],
      manualHardRequirements: [
        '研究奖学金申请者需本科至少二等一荣誉或同等学历',
        '国际申请者需 TOEFL iBT 90 或 IELTS 6.0；成绩两年内有效',
        '2027 年 8 月入学的申请截止为 2026-12-15',
        '提交 SOP、CV、两封学术推荐信、学位证与完整成绩单',
        '申请费 S$50（含 GST），每份申请单独缴纳',
      ],
      experience: '不要求工作经验；研究潜力、本科/硕士成绩与研究计划是主要评估依据。',
      portfolio: '',
      other: [
        '每年两次入学：8 月入学截止 12 月 15 日；1 月入学截止前一年 6 月 15 日',
        '所有研究生研究学生直接进入全日制项目；通过 Qualifying Examination 后继续博士',
        '研究奖学金申请者可能在 3 月中旬参加海外面试',
      ],
      sourceUrl: 'https://www.comp.nus.edu.sg/programmes/pg/phdcs/admissions/',
      sourceNote:
        '2026-12-10 核对 NUS Computing 官方 PhD in Computer Science 课程、Admission Requirements 与 Application Information 页：正常最低学历为相关良好本科/硕士；研究奖学金要求本科至少二等一荣誉；TOEFL iBT 90 或 IELTS 6.0；GRE 不强制、印度申请者可交 GATE；需 SOP、CV、两封推荐信、学位证、成绩单与英语成绩；申请费 S$50；8 月入学截止 12 月 15 日，1 月入学截止前一年 6 月 15 日；最长修业 5 年。2027/28 学费未公布，保留待公布。',
      verifiedOn: '2026-12-10',
      isDemo: false,
    },
    officialUrl: 'https://www.comp.nus.edu.sg/programmes/pg/phdcs/',
    sourceNote:
      '项目名称、结构、修业年限与研究领域来自 NUS Computing 官方 PhD in Computer Science 页；录取要求、材料与截止来自同站 Admission Requirements 与 Application Information 页。',
    verifiedOn: '2026-12-10',
    isDemo: false,
  },
  {
    key: 'p_singapore_msmhfv',
    kind: 'phd',
    region: 'singapore',
    university: 'Nanyang Technological University',
    programme: 'Doctor of Philosophy (Computing and Data Science)',
    subject: '计算机科学与数据科学',
    studyType: 'research',
    studyMode: '全日制 2–5 年；兼读 3–5 年',
    durationMonths: 24,
    tuitionText: '2027/28 国际生学费待 NTU 公布；官网当前只列 AY2026/27 费率',
    currency: 'SGD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '强本科荣誉学位，至少 Honours (Distinction) 或同等学历',
        '硕士学历按项目要求提交；计算机、数据科学或相关背景',
      ],
      prerequisites: [
        '提交研究计划（Research Proposal），展示研究潜力与动机',
        '提交简历、个人陈述与（如有）论文摘要',
        '提交两封学术推荐信，至少一封来自学术导师',
        'GRE/GMAT 可选；印度申请者可用 90 百分位以上 GATE 替代',
      ],
      manualHardRequirements: [
        '本科至少 Honours (Distinction) 或同等学历',
        '非英文授课背景需良好 TOEFL/IELTS，成绩两年内有效',
        '2027 年 8 月入学申请截止 2027-01-31',
        '提交研究计划、简历、个人陈述与两封学术推荐信',
        '申请费 S$50（净额），每份研究型申请单独缴纳',
      ],
      experience: '不要求工作经验；研究计划、学术成绩与研究经历是主要评估依据。',
      portfolio: '',
      other: [
        '每年两次入学：8 月入学申请期 10 月 1 日至 1 月 31 日；1 月入学申请期 6 月 1 日至 7 月 31 日',
        '博士全日制最短 2 年、最长 5 年；兼读最短 3 年、最长 5 年',
        '研究奖学金与入学申请同步开放，竞争性评选',
      ],
      sourceUrl: 'https://www.ntu.edu.sg/admissions/graduate/radmissionguide',
      sourceNote:
        '2026-12-10 核对 NTU 官方 Research Programmes Admission Guide 与 CCDS PhD Computing and Data Science 页：本科至少 Honours (Distinction)；非英文授课需良好 TOEFL/IELTS，成绩两年内；需研究计划、简历、个人陈述、两封学术推荐信；GRE/GMAT 可选，印度申请者可以 90 百分位 GATE 替代；申请费 S$50；8 月入学截止 2027-01-31；博士全日制 2–5 年、兼读 3–5 年。2027/28 学费未公布，保留待公布。',
      verifiedOn: '2026-12-10',
      isDemo: false,
    },
    officialUrl: 'https://www.ntu.edu.sg/education/graduate-programme/ccds-phd-computing-datascience',
    sourceNote:
      '项目名称、研究领域与修业年限来自 NTU CCDS 官方 PhD Computing and Data Science 页；录取要求、材料、申请费与截止来自 NTU Research Programmes Admission Guide。',
    verifiedOn: '2026-12-10',
    isDemo: false,
  },
];
