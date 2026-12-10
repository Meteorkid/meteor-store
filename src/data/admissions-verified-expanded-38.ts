import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-11';

/**
 * Monash 信息技术博士（Faculty of Information Technology）。
 *
 * 2027 Handbook 0190 明确 4 年全日制 / 8 年兼读、3–4 年等效全日制；
 * 课程页写明全年可申请。入学门槛、英语与申请流程取自 Monash IT
 * Graduate Research Course Guide；学费只写 CRICOS 041045C 的总课程费用，
 * 不拿第三方年费或旧年份金额代替 2027 国际生费率。
 */
export const expandedAdmissionsProgrammes38: AdmissionsProgramme[] = [
  {
    key: 'p_australia_15buugt',
    kind: 'phd',
    region: 'australia',
    university: 'Monash University',
    programme: 'Doctor of Philosophy (Faculty of Information Technology)',
    subject: '信息技术',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 6–8 年',
    durationMonths: 48,
    tuitionText:
      'CRICOS 041045C 列总课程费用 AU$250,403（208 周）；2027 年国际生费率以 Monash 录取通知为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: 70,
      gpaScale: 100,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'IELTS Academic：总分 6.5，单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 79,
          note: 'TOEFL iBT：总分 79，写作 21、阅读 13、听力 12、口语 18',
        },
        {
          test: 'pte',
          minimum: 58,
          note: 'PTE Academic：总分 58，沟通分不低于 50',
        },
      ],
      requiredBackground: [
        '四年制相关学科本科，含第四年研究成分，达到一等荣誉或二等一级荣誉（H2A，通常 70% 以上）',
        '或相关学科硕士，含至少相当于一学年 25% 的研究成分，论文/项目达到 H2A 或同等水平',
        '或 Monash Graduate Research Committee 认可的同等或更高资格',
        '所有申请者都需证明具备独立开展研究的能力与训练',
      ],
      prerequisites: [
        '申请前先联系拟指导导师，确认研究方向、导师名额与校区设施',
        '向 Faculty of Information Technology 提交 Expression of Interest（EOI）',
        'EOI 评估通过并收到 invitation to apply 后，才能在 myApp 提交正式申请',
        '准备研究计划、成绩单、英语成绩与院系要求的其他材料',
        '英语考试须在拟入学日期前两年内取得',
        '奖学金与课程申请通常在同一个 myApp 申请中一并提交',
        '2027 国际生奖学金日期在不同奖学金页有差异，申请前按目标奖学金页核对',
      ],
      manualHardRequirements: [
        '四年制相关本科 H2A（通常 70% 以上），或含研究成分的硕士 H2A 或同等资格',
        'IELTS 6.5（单项 6.0）或 TOEFL 79（写作 21）或 PTE 58（沟通分 50）',
        '申请前取得导师同意，提交 EOI 并收到 invitation to apply',
        '全日制 3–4 年，兼读 6–8 年；全年可申请，视导师名额',
        '2027 国际生奖学金轮次按目标奖学金页核对，不把不同奖学金的截止日混为一个',
        '2027 年国际生费率以 Monash 录取通知为准；不拿第三方年费代替',
      ],
      experience:
        '需要独立研究经历；荣誉论文、研究型硕士论文、出版物或等效研究项目是主要评估依据。',
      portfolio: '',
      other: [
        'CRICOS 041045C；标准全日制 4 年，兼读 8 年，等效全日制 3–4 年',
        '校区：Clayton、Caulfield、Malaysia、Indonesia',
        '研究方向覆盖计算机科学、软件工程、信息系统、信息与知识管理',
        '2027 国际生奖学金：MGS/MITS 页面列 2 月 28 日与 8 月 31 日；RTP 页面列 3 月 31 日与 7 月 31 日，申请前按目标奖学金页核对',
        '课程页写明全年可申请，但需先取得导师同意与院系邀请',
      ],
      sourceUrl:
        'https://www.monash.edu/__data/assets/pdf_file/0005/1047983/IT-Graduate-Research-Course-Guide-English.pdf',
      sourceNote:
        '2026-12-11 核对 Monash 2027 Handbook 0190（Faculty of Information Technology，4 年全日制/8 年兼读，CRICOS 041045C）、Monash 官方 Doctor of Philosophy (Information Technology) 课程页（全年可申请、3–4 年全日制/6–8 年兼读）与 Monash IT Graduate Research Course Guide（H2A 70%+、IELTS 6.5/6.0、TOEFL 79/W21、PTE 58/50、EOI 与 invitation to apply）。学费只写 CRICOS 041045C 总课程费用 AU$250,403（208 周）；2027 国际生年费以录取通知为准。奖学金页存在差异：MGS/MITS 列 2 月 28 日与 8 月 31 日，RTP 列 3 月 31 日与 7 月 31 日，故不写单一截止日。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl:
      'https://www.monash.edu/study/courses/find-a-course/information-technology-0190',
    sourceNote:
      '项目名、学制与校区来自 Monash 2027 Handbook 0190 与官方课程页；入学门槛、英语和 EOI 流程来自 Monash IT Graduate Research Course Guide；学费来自 CRICOS 041045C；2027 国际生奖学金日期在不同奖学金页有差异，未合并成单一截止。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
