import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-11';

/**
 * SUTD 信息系统技术与设计博士（ISTD）。
 *
 * SUTD 的 PhD 按 pillar 授予，ISTD 是其中一个 pillar；官方 PhD 页面写明
 * 全日制 36–48 个月、兼读 36–60 个月，每年 1 月和 9 月两次入学。
 * 2027 年 9 月入学申请于 2026-11-23 开放、2027-03-31 截止。
 */
export const expandedAdmissionsProgrammes40: AdmissionsProgramme[] = [
  {
    key: 'p_singapore_1q7lxoj',
    kind: 'phd',
    region: 'singapore',
    university: 'Singapore University of Technology and Design',
    programme: 'Doctor of Philosophy (Information Systems Technology and Design)',
    subject: '信息系统',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 3–5 年',
    durationMonths: 48,
    tuitionText:
      'AY2026 国际生 S$33,250/年（含 GST，含 Graduate Assistantship Programme）；非补贴 S$54,082/年；2027 入学费率以 SUTD 公布为准',
    currency: 'SGD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'IELTS 总分 6.5；本科授课语言为英语可豁免',
        },
        {
          test: 'toefl',
          minimum: 90,
          note: 'TOEFL iBT 总分 90；本科授课语言为英语可豁免',
        },
      ],
      requiredBackground: [
        '计算机或相关学科的学士学位，或同等学历；也接受计算机相关硕士',
        '优秀学术成绩与明确的研究兴趣',
        '申请时需选择 ISTD pillar，并说明研究方向与目标导师',
      ],
      prerequisites: [
        '提交 3,000 字 Statement of Objectives',
        '提交 3 位学术推荐人的姓名、职称与机构邮箱',
        '提交本科/硕士成绩单、学位证明、CV、护照及作品集或论文链接',
        'GRE 不强制，但官方强烈建议提交',
        '非英语授课背景需在截止后 2 周内补交 IELTS/TOEFL',
        '申请费 S$21.80（含 GST），未缴费不处理',
      ],
      manualHardRequirements: [
        '计算机或相关学科优秀学士/硕士学历',
        'IELTS 6.5 或 TOEFL 90（英语授课学位可豁免）',
        '3,000 字 Statement of Objectives + 3 位学术推荐人',
        '2027 年 9 月入学申请截止 2027-03-31',
        '申请费 S$21.80；GRE 不强制但建议',
        'AY2026 国际生学费 S$33,250/年（含 GA Programme），非补贴 S$54,082/年',
      ],
      experience:
        '不强制工作经验；研究项目、论文、出版物或相关行业作品可作为研究潜力证明。',
      portfolio: '可提交学术或行业作品集、论文、奖项与出版物链接。',
      other: [
        'SUTD PhD 按 pillar 授予；本项目为 Information Systems Technology and Design (ISTD)',
        '全日制 36–48 个月；兼读 36–60 个月',
        '每年 1 月与 9 月两次入学；2027 年 9 月申请 2026-11-23 开放、2027-03-31 截止',
        'AY2026 国际生学费 S$33,250/年（含 GST，含 Graduate Assistantship Programme）',
        '非补贴学费 S$54,082/年；2027 入学费率待 SUTD 公布',
        '申请费 S$21.80；GRE 不强制但强烈建议',
      ],
      sourceUrl: 'https://www.sutd.edu.sg/istd/141-2/',
      sourceNote:
        '2026-12-11 核对 SUTD ISTD PhD Application Process 页与 SUTD PhD Programme Application 页：ISTD 接受计算机或相关学科优秀学士/硕士；IELTS 6.5 或 TOEFL 90，英语授课学位可豁免；GRE 不强制但建议；需 3,000 字 Statement of Objectives、3 位学术推荐人、成绩单、CV、护照等；申请费 S$21.80；2027 年 9 月入学申请 2026-11-23 开放、2027-03-31 截止；全日制 36–48 个月、兼读 36–60 个月。学费来自 SUTD PhD Tuition fees 页 AY2026：国际生含 Graduate Assistantship S$33,250/年，非补贴 S$54,082/年；2027 费率未公布。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.sutd.edu.sg/istd/141-2/',
    sourceNote:
      '项目名按 SUTD 的 PhD, Information Systems Technology and Design 写法；入学要求来自 ISTD 官方申请页；申请轮次与学费来自 SUTD PhD Programme Application / Tuition fees 页；未把 AY2026 学费写成 2027 已确认费率。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
