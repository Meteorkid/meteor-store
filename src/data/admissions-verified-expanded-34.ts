import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲第一批研究型博士：悉尼大学工程学博士、UNSW 计算机科学与工程博士。
 *
 * 两校都已发布 2027 年入学页面和 2027 国际学费口径：
 * - 悉尼大学课程页明确 3–4 年全日制、四个研究期、IELTS 6.5（单项 6.0），
 *   学校 2027 国际学费指南给工程与计算机科学研究型 A$61,300/年。
 * - UNSW 2027 handbook 给 144 UOC、3–4 年；2027 国际学费表按工程 PhD
 *   192 UOC 给 A$265,849，页面同时说明按 UOC 计费，因此这里保留两个口径，
 *   不把总学费硬拆成“每年”以免误导。
 */
export const expandedAdmissionsProgrammes34: AdmissionsProgramme[] = [
  {
    key: 'p_australia_z20wnz',
    kind: 'phd',
    region: 'australia',
    university: 'The University of Sydney',
    programme: 'Doctor of Philosophy (Engineering)',
    subject: '工程学',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读约 7 年（国际学生签证持有者不可兼读）',
    durationMonths: 42,
    tuitionText: '2027 国际研究型 A$61,300/年（工程与计算机科学）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，听力/阅读/写作/口语各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 85,
          note: 'TOEFL iBT：总分 85，阅读/听力/口语不低于 17，写作不低于 19',
        },
        {
          test: 'pte',
          minimum: 64,
          note: 'PTE Academic：总分 64，各单项不低于 60',
        },
      ],
      requiredBackground: [
        '相关领域一级荣誉学士学位或同等学历',
        '或相关领域研究型硕士学位',
        '或授课型硕士含独立研究成分（论文、学位论文或研究项目），且总评达到 Distinction 平均',
        '或能证明研究经验、卓越表现与研究能力的同等资格',
      ],
      prerequisites: [
        '申请前需先联系并确认至少一位潜在导师，研究提案需与导师共同完善',
        '提交研究提案，官方建议最多 2,000 字，说明目标、意义、方法与研究背景',
        '提交学位证、完整成绩单、英语证明、CV、推荐人信息',
        '国际申请者需支付 A$150 申请处理费；学生签证持有者不可选择兼读',
      ],
      manualHardRequirements: [
        '相关领域一级荣誉学士学位，或研究型硕士，或含独立研究成分且达到 Distinction 平均的授课型硕士',
        '英语 IELTS 6.5（各单项 6.0）或 TOEFL 85（R/L/S 17、W 19）或 PTE 64（各项 60）',
        '申请前需获得潜在导师支持，并提交研究提案',
        '2027 年四个研究期（1/3/7/10 月）均可入学；官网未列统一课程截止',
        '2027 国际工程与计算机科学研究型学费 A$61,300/年',
        '国际申请费 A$150；学生签证持有者不可兼读',
      ],
      experience: '不强制工作经验；研究经历、论文/研究项目、出版物和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        '四个研究期开学：Research Period 1（1 月）、2（3 月）、3（7 月）、4（10 月）',
        'RTP 与悉尼大学国际奖学金另有轮次截止，需在课程申请之外单独勾选/提交',
        '课程包含 12 个学分的 HDR  coursework，具体单元由学院安排',
        '国际学生签证持有者不能以兼读身份注册',
      ],
      sourceUrl: 'https://www.sydney.edu.au/courses/courses/pr/doctor-of-philosophy-engineering.html',
      sourceNote:
        '2026-12-09 核对悉尼大学 Doctor of Philosophy (Engineering) 2027 课程页：3–4 年全日制、四个研究期、一级荣誉/研究型硕士/含独立研究成分的授课型硕士、IELTS 6.5（单项 6.0）、TOEFL 85、PTE 64；研究提案最多 2,000 字并要求导师支持。2027 国际学费 A$61,300/年来自悉尼大学 2027 国际学生学费指南的 Engineering and computer science / Postgraduate research 档。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.sydney.edu.au/courses/courses/pr/doctor-of-philosophy-engineering.html',
    sourceNote:
      '项目名、学制、入学背景、英语要求、研究提案和开学研究期均来自悉尼大学官方课程页；学费来自学校 2027 国际学费指南。课程页未列统一截止日期，因此不写具体日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_x3gwb4',
    kind: 'phd',
    region: 'australia',
    university: 'UNSW Sydney',
    programme: 'Doctor of Philosophy (Computer Science and Engineering)',
    subject: '计算机科学与工程',
    studyType: 'research',
    studyMode: '全日制 3–4 年；144 UOC',
    durationMonths: 48,
    tuitionText: '2027 国际工程 PhD 学费表 A$265,849（192 UOC，约 4 年）；本项目 handbook 为 144 UOC，按 UOC 计费',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '工程学部 postgraduate research：总分 6.5，各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '适当学科的一级或二级甲等荣誉学士学位，或同等学历',
        '或包含大量研究成分的授课型硕士学位',
        '或完成一年研究型硕士课程并经学院 Higher Degree Committee 批准',
        '或学院认可的同等专业资格与研究能力',
      ],
      prerequisites: [
        '申请前需联系并确认至少一位潜在导师，研究兴趣需与导师方向匹配',
        '提交研究提案、CV、完整成绩单、英语证明和推荐人信息',
        '国际申请者需在申请表填写奖学金与资金来源，并证明有能力承担学费和生活费',
        '部分学院要求先提交 Expression of Interest（EOI），再转为正式申请',
      ],
      manualHardRequirements: [
        '一级或二级甲等荣誉学士学位，或含大量研究成分的硕士，或经学院批准的同等资格',
        '工程学部 postgraduate research 英语：IELTS 6.5（各单项 6.0）',
        '申请前需获得潜在导师支持，并提交研究提案',
        '2027 年 Summer Term 与 Term 1/2/3 均有开学节点；2027-01-15 是本地生 Term 2 2027 奖学金轮次截止，国际生不适用',
        '2027 国际工程 PhD 学费表 A$265,849（192 UOC，约 4 年）',
        '国际申请者需证明学费与生活费支付能力，并满足 Genuine Student 要求',
      ],
      experience: '不强制工作经验；研究经历、论文/项目、出版物和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        '2027 学年 Summer Term 开学 2026-12-14，Term 1 开学 2027-02-15，Term 2 开学 2027-05-31，Term 3 开学 2027-09-13',
        'UNSW 2027 国际生常规资助轮：Term 1 轮 2026-04-17 截止；Term 2/3 轮 2026-08-14 截止；Term 1 2028 轮 2027-04-16 截止',
        '2027-01-15 是本地生 Term 2 2027 轮次截止；中国 CSC 2027 也在 2027-01-15 截止，但仅限中国籍、Term 3 2027/2028 入学，是另一轮',
        '项目 handbook 标注 144 UOC、3–4 年；学费表按 192 UOC 列博士总学费，实际按注册 UOC 计费',
        '部分方向可能要求额外课程或面试，录取后由学院确认',
      ],
      sourceUrl: 'https://www.unsw.edu.au/research/hdr/application',
      sourceNote:
        '2026-12-09 核对 UNSW 2027 Handbook（program 1650：144 UOC、3–4 年）、UNSW HDR 申请页（导师支持、研究提案、资金证明、Genuine Student）、UNSW 2027 英语要求表（Engineering postgraduate research IELTS 6.5，单项 6.0）和 UNSW 2027 HDR 学费页（Engineering PhD 192 UOC A$265,849）。UNSW HDR 申请页明确区分：本地生 Term 2 2027 轮次 2027-01-15 截止；国际生 Term 2/3 2027 常规资助轮 2026-08-14 已截止；CSC 2027 同日截止但仅限中国籍、Term 3 2027/2028 入学，是独立轮次。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.handbook.unsw.edu.au/research/programs/2027/1650',
    sourceNote:
      '项目名、144 UOC 和 3–4 年来自 UNSW 2027 Handbook program 1650；英语、申请材料、导师支持和奖学金轮次来自 UNSW HDR 官方申请页；学费来自 UNSW 2027 HDR 费用页。学费表按 192 UOC 列总价，handbook 为 144 UOC，页面已同时保留两个口径。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
