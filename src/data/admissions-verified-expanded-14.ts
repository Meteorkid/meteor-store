import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';
const OFFICIAL_URL = 'https://www.ucl.ac.uk/study/prospective-students/graduate/courses/artificial-intelligence-and-data-engineering-msc';

/**
 * UCL 2027/28 授课型硕士最后一个 CS/DS P1 缺口。
 *
 * 2026-12-08 核对 UCL 新版 2027/28 课程页：学费、申请窗口、学术门槛、
 * 英语等级、推荐信与申请费均来自同一页面。UCL 只给英语 Level 2，
 * 不在本页给具体分数，因此不把 2026/27 或其他 UCL 项目的分数硬填进来。
 */
export const expandedAdmissionsProgrammes14: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1lb2sb8',
    kind: 'masters',
    region: 'uk',
    university: 'University College London',
    programme: 'MSc in Artificial Intelligence and Data Engineering',
    subject: '人工智能',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：UK £21,500/年；International £44,400/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '计算机科学、计算或软件工程本科',
        '本科阶段具备数据系统、人工智能与数学基础',
      ],
      prerequisites: [
        '数据系统、人工智能和数学课程基础',
      ],
      manualHardRequirements: [
        '英国 upper second-class 荣誉学士或国际同等学历',
        '本科专业须为计算机科学、计算或软件工程；相关工作经验也会被考虑',
        '英语要求 UCL Level 2；具体分数以 UCL 英语语言要求页为准，本课程页未列分数',
        '需要 2 封推荐信；申请费 £90',
        '同一申请季最多可提交 2 个研究生项目申请（法学 LLM 除外）',
        '国际生押金为第一年学费的 10%；英国学生为 2.5%',
        '需签证申请者：2026-10-19 至 2027-03-22 17:00 UK；不需签证者至 2027-08-27 17:00 UK',
      ],
      experience: '相关工作经验会被考虑，但官网未说明最低年限。',
      portfolio: '',
      other: [
        '2027/28 学费：UK £21,500/年；International £44,400/年',
        '1 calendar year，2027 年 9 月开学',
        '申请状态为 Open；官方明确逾期申请不予考虑',
        '个人陈述需说明：为何在研究生阶段读该项目、为何选 UCL、课程吸引点、学术与职业背景如何匹配、编程经历、职业目标',
        '若在本科最后一年申请，建议上传最后一年课程列表',
        '竞争激烈，建议尽早申请；奖学金申请者尤其应提前',
      ],
      sourceUrl: OFFICIAL_URL,
      sourceNote:
        '2026-12-08 核对 UCL 2027/28 官方课程页：1 calendar year、2027 年 9 月开学；2027/28 学费 UK £21,500、International £44,400；需签证申请者 2026-10-19 至 2027-03-22 17:00 UK，不需签证者至 2027-08-27 17:00 UK；学术门槛为计算机科学/计算/软件工程 upper second-class 或国际同等学历，含数据系统、AI 与数学背景；英语 Level 2；2 封推荐信、£90 申请费、最多 2 个项目。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: OFFICIAL_URL,
    sourceNote: '项目级要求、2027/28 学费与申请窗口均来自 UCL 官方 2027/28 课程页；未使用 2026/27 学费或截止日期，也未把英语 Level 2 猜成具体分数。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
