import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 牛津 DPhil in Economics 2027/28。
 *
 * 这是研究型博士，不是 MPhil。官网当前仍开放，最终截止为
 * 2027-01-26 12:00 UK；同一天也是奖学金考虑截止。
 */
export const expandedAdmissionsProgrammes23: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1s3437l',
    kind: 'phd',
    region: 'uk',
    university: 'University of Oxford',
    programme: 'DPhil in Economics',
    subject: '经济学',
    studyType: 'research',
    studyMode: '全日制 3–4 年',
    durationMonths: 36,
    tuitionText: '2027/28 每年：Home £12,780；Overseas £32,690（后续可能上调）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7.5, note: 'Higher level：总分 7.5，单项不低于 7.0' },
        { test: 'toefl', minimum: 110, note: 'Higher level：听力 22、阅读 24、口语 25、写作 24' },
      ],
      requiredBackground: [
        '经济学或数学等相关本科，first-class 或 strong upper second-class 荣誉学位',
        '严谨的经济学硕士，且硕士阶段表现突出；录取通常以硕士达到 distinction 为条件',
        '硕士必须覆盖微观、宏观、计量等核心经济学内容；发展研究、公共管理、金融等硕士不算充分背景',
      ],
      prerequisites: [
        '申请时需具备至少一门编程语言的工作知识',
        'strong quantitative preparation；数学背景不足会直接削弱竞争力',
      ],
      manualHardRequirements: [
        '经济学/数学等相关本科 first-class 或 strong 2:1；美国本科通常要求 GPA 3.6/4.0',
        '严谨经济学硕士且表现突出；offer 通常条件为硕士 distinction',
        '硕士必须覆盖核心经济学；发展研究、公共管理、金融等硕士不被视为充分背景',
        '非英国/爱尔兰本科必须提交 GRE，且成绩在 5 年内；多数成功申请者 V160 / Q164 / AW4.5',
        '英语 Higher：IELTS 7.5（单项 7.0）或 TOEFL 110（L22/R24/S25/W24）',
        '3 位推荐人；至少 2 封在截止前到位才会开始评估',
        'Research proposal 最多 1,500 词；另交 1 篇最多 2,000 词的学术写作样本',
        '2027-01-26 12:00 UK 最终截止；奖学金考虑与申请截止同日',
      ],
      experience: '不要求工作经验；发表不是必需，但需展示研究潜力与量化准备。',
      portfolio: '',
      other: [
        '2027-10-07 开学；全日制 c. 25 个名额，近三年平均 193 人申请/年',
        '兼读制 6–8 年也开放，同一截止日期；兼读需证明每年至少 30 天在牛津参与',
        '申请费 £20；可申请费用减免',
        'TOEFL iBT 自 2026-01-21 改版后，牛津暂不接受新版成绩，直至完成复核；英语成绩需在开学前 2 年内取得',
        '若硕士经济学背景不足但本科极强，官网建议改申 joint MPhil+DPhil in Economics',
        '所有学生先以 Probationer Research Student 身份入学，通过 Qualifying Examinations 与 Transfer of Status 后进入 DPhil',
      ],
      sourceUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-economics',
      sourceNote:
        '2026-12-09 核对牛津 DPhil in Economics 2027/28 官方课程页：全日制 3–4 年、2027-10-07 开学、2027-01-26 12:00 UK 最终截止；Home £12,780/年、Overseas £32,690/年；经济学/数学 first-class 或 strong 2:1、GPA 3.6/4；严谨经济学硕士且通常要求 distinction；非英国/爱尔兰本科 GRE 必需，多数成功者 V160/Q164/AW4.5；英语 Higher 7.5（7.0）/TOEFL 110（L22/R24/S25/W24）；3 位推荐人、1,500 词研究计划、2,000 词写作样本、£20 申请费；c.25 个全日制名额，193 人申请/年。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-economics',
    sourceNote: '牛津 DPhil Economics 是博士项目；2027/28 仍开放，最终截止 2027-01-26 12:00 UK。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
