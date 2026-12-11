import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-11';

/**
 * University of Melbourne 工程与信息技术博士（DR-PHILEIT）。
 *
 * 学校没有单独命名为 Computer Science PhD 的学位；2027 Handbook 把
 * Computer and Information Systems 列为 DR-PHILEIT 的 school/discipline 之一。
 * 因此这里录的是官方博士路径，不另造一个“计算机科学博士”。
 */
export const expandedAdmissionsProgrammes41: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1xriceo',
    kind: 'phd',
    region: 'australia',
    university: 'The University of Melbourne',
    programme: 'Doctor of Philosophy - Engineering and IT',
    subject: '计算机与信息系统',
    studyType: 'research',
    studyMode: '全日制 4 年；兼读 8 年',
    durationMonths: 48,
    tuitionText:
      'CRICOS 056957F 总课程费用 A$314,846（208 周）；多数国际研究型学生获学费减免，未获减免者按 International fee place 年费计',
    currency: 'AUD',
    requirements: {
      minimumGpa: 75,
      gpaScale: 100,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'Level 1：总分 6.5，单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 81,
          note: 'Level 1：总分 81，写作/口语 19，阅读 16，听力 16',
        },
        {
          test: 'pte',
          minimum: 64,
          note: 'Level 1：总分 64，单项不低于 60',
        },
      ],
      requiredBackground: [
        '相关学科四年制荣誉学士，研究成分至少占一年全日制 25%，WAM 至少 75%',
        '或相关学科硕士，研究成分至少占一年全日制 25%，WAM 至少 75%',
        '或学历与专业/研究经验经遴选委员会认定为同等水平',
        'Computer and Information Systems 是 DR-PHILEIT 官方列出的研究方向之一',
      ],
      prerequisites: [
        '提交 CV，列教育、研究经历、出版物、学术项目与贡献',
        '提交不超过 500 词的研究计划，含课题、目标与拟论文题目',
        '提交拟任导师姓名、职称与支持确认（supervisor endorsement）',
        '提交推荐人联系方式与 referee reports',
        '参加面试；所有材料齐备才进入评审',
        '英语 Level 1：IELTS 6.5（单项 6.0）/ TOEFL 81 / PTE 64',
      ],
      manualHardRequirements: [
        '相关学科四年制荣誉学士或硕士，研究成分≥1 年全日制 25%',
        'WAM 至少 75%（按 Melbourne 评分标准折算）',
        '500 词研究计划 + 导师支持确认 + 推荐信 + 面试',
        'IELTS 6.5（单项 6.0）或 TOEFL 81 或 PTE 64（Level 1）',
        '2027 奖学金 Round 3 截止 2027-01-17；Round 4 截止 2027-04-25',
      ],
      experience:
        '研究型硕士、毕业论文、出版物、研究助理或相关专业经验可补足学术背景；最终由遴选委员会按同等学历评估。',
      portfolio: 'CV、成绩单、研究计划、出版物或写作样本；无需作品集。',
      other: [
        '学位官方名称为 Doctor of Philosophy - Engineering and IT（DR-PHILEIT），不是单独的 Computer Science PhD',
        '全日制 4 年、兼读 8 年；Parkville 校区；可全年入学，需先与导师商定',
        '国际生自动考虑 Graduate Research Stipend and Fee Offset Scholarships；另有 MRS 与 CIS PhD Scholarship',
        '2027 奖学金 Round 1/2 已截止；Round 3/4 分别 2027-01-17、2027-04-25',
        'CRICOS 056957F 总课程费用 A$314,846（208 周），年费以官方 International fee table 与录取通知为准',
      ],
      sourceUrl:
        'https://handbook.unimelb.edu.au/2027/courses/dr-phileit/entry-participation-requirements',
      sourceNote:
        '2026-12-11 核对 Melbourne 2027 Handbook：DR-PHILEIT 为 4 年全日制 / 8 年兼读，Parkville 校区，Computer and Information Systems 为官方列出的 school/discipline；入学要求为相关学科四年制荣誉学士或硕士，研究成分至少占一年全日制 25%，WAM 至少 75%，或经遴选委员会认定为同等学历；英语要求为 University Level 1。选拔材料包括 CV、不超过 500 词研究计划、拟任导师支持确认、推荐人联系方式与 referee reports，并需面试。2027 奖学金表列 Round 3 截止 2027-01-17、Round 4 截止 2027-04-25；国际生可获 MRS 与 CIS PhD Scholarship 考虑。CRICOS 056957F 总课程费用 A$314,846（208 周）来自 CRICOS 官方课程页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl:
      'https://study.unimelb.edu.au/find/courses/graduate/doctor-of-philosophy-engineering-and-it/',
    sourceNote:
      '项目名按 Melbourne 官方课程名 Doctor of Philosophy - Engineering and IT；CS/IT 方向来自 2027 Handbook 的 Computer and Information Systems 学科列表；入学要求来自 2027 Handbook；奖学金轮次来自官方 Fees & scholarships 页；总课程费用来自 CRICOS 056957F。未把 2026 费率写成 2027 已确认年费。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
