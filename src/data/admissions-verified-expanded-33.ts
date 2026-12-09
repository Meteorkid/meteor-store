import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 英国第七批：Leeds 计算机博士、QMUL 计算机科学研究硕士。
 *
 * Leeds 的 2027/28 国际 PGR 学费已按 School of Computing 档位公布；英国学费仍待定。
 * QMUL 的 Computer Science by Research MSc 是正式研究型硕士，课程页已发布
 * 2027 年 9 月入学的学费、学制、2:1 门槛和 Band 4 英语要求，正好补上研究型硕士缺口。
 */
export const expandedAdmissionsProgrammes33: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1uas2u7',
    kind: 'phd',
    region: 'uk',
    university: 'University of Leeds',
    programme: 'PhD Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3 年；兼读 5 年',
    durationMonths: 36,
    tuitionText: '2027/28 国际 £33,000/年；英国学费待公布',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: '总分 6.5，写作不低于 6.5，听力/阅读/口语不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 88,
          note: 'TOEFL iBT：总分 88，听力 19、阅读 20、口语 22、写作 22',
        },
      ],
      requiredBackground: [
        '英国 2:1 荣誉学士学位或同等学历',
        '或相关硕士课程取得良好成绩',
        '相关工业或学术经历也会被认可',
      ],
      prerequisites: [
        '自拟课题需先联系潜在导师，讨论研究方向和可行性',
        '自拟课题需提交研究提案；直接资助项目或已列出的项目机会不要求另交研究提案',
        '所有申请需提交学位证、完整成绩单、英语证明、推荐人和 CV',
        '国际生可能需要 ATAS 证书，录取后由学校进一步确认',
      ],
      manualHardRequirements: [
        '英国 2:1 荣誉学士学位或同等学历，或相关硕士课程良好成绩',
        '英语 IELTS 6.5（写作 6.5，其他 6.0）或 TOEFL 88（L19/R20/S22/W22）',
        '2027/28 学年入学；全年接受申请，官网未设统一截止',
        '自拟课题需先联系导师并提交研究提案',
        '申请材料含学位证、成绩单、英语证明、推荐人和 CV',
        '2027/28 国际学费 £33,000/年；英国学费待公布',
      ],
      experience: '不强制工作经验；相关工业或学术经历可作为补充证据，最终由学院评估。',
      portfolio: '',
      other: [
        'Leeds 博士典型学制为全日制 3 年、兼读 5 年；CS 学院页面未另列更短或更长年限',
        '奖学金、直接资助项目和项目机会各有自己的截止日期，需逐项查看',
        '自拟课题的录取取决于导师匹配、研究提案质量和可用名额',
        '国际生可能需要 ATAS，学校会在录取后告知具体办理要求',
      ],
      sourceUrl: 'https://eps.leeds.ac.uk/computing-research-degrees/doc/entry-requirements',
      sourceNote:
        '2026-12-09 核对 Leeds School of Computer Science 研究学位页、入学要求页、申请页和 2027/28 PGR 学费表：PhD Computer Science；典型全日制 3 年/兼读 5 年；2:1 或相关硕士良好成绩；IELTS 6.5（写作 6.5，其他 6.0）、TOEFL 88（L19/R20/S22/W22）；2027/28 国际 £33,000、英国待公布；全年接受申请，无统一截止；自拟课题需研究提案。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://eps.leeds.ac.uk/computing-research-degrees',
    sourceNote:
      '项目名、入学要求、英语门槛和材料清单来自 Leeds School of Computer Science 官方研究学位页；2027/28 国际学费来自学校 PGR 学费表的 School of Computing 档位；英国学费仍标 To be confirmed。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_1jv5svy',
    kind: 'masters',
    region: 'uk',
    university: 'Queen Mary University of London',
    programme: 'Computer Science by Research MSc',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 1 年；非全日制 2 年',
    durationMonths: 12,
    tuitionText: '2027/28 国际 £33,150/年；英国 £13,550/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'Band 4：总分 6.5，写作/听力/阅读/口语均不低于 6.0',
        },
      ],
      requiredBackground: [
        '相关学科英国 2:1 荣誉学士学位或同等学历',
      ],
      prerequisites: [
        '录取取决于是否提交合适的研究提案',
        '研究提案必须明确拟进行研究项目及 intended research project supervisor',
        '国际生可能需要 ATAS 证书',
      ],
      manualHardRequirements: [
        '相关学科 2:1 荣誉学士学位或同等学历',
        '英语 Band 4：IELTS 6.5（各单项 6.0）',
        '2027 年 9 月入学；全日制 1 年、非全日制 2 年',
        '必须提交研究提案，并明确拟指导该项目的导师',
        '国际生可能需要 ATAS 证书',
        '2027/28 国际学费 £33,150/年；英国 £13,550/年',
      ],
      experience: '不强制工作经验；本科成绩、研究提案质量和导师匹配度是主要评估依据。',
      portfolio: '',
      other: [
        '课程结构为 4 门选修课 + 10,000 字研究项目',
        '考核为 50% 课程模块、50% 研究项目；项目通过论文、展示和 viva 评估',
        '研究方向含计算机视觉、数字音乐、认知科学、风险与信息管理、计算机理论、游戏 AI、计算创意',
        '项目预期至少产出一篇会议论文',
        '全日制学费每年 £33,150（国际）/ £13,550（英国）；非全日制每年 £16,600（国际）/ £7,000（英国）',
        '有条件押金 £2,000',
      ],
      sourceUrl:
        'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/computer-science-by-research-msc/',
      sourceNote:
        '2026-12-09 核对 QMUL Computer Science by Research MSc 2027 年 9 月入学课程页：全日制 1 年/非全日制 2 年；2027/28 国际 £33,150、英国 £13,550；相关学科 2:1；Band 4 IELTS 6.5（各单项 6.0）；研究提案必须明确拟指导导师；可能需 ATAS；课程为 4 门选修 + 10,000 字项目。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl:
      'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/computer-science-by-research-msc/',
    sourceNote:
      '项目名、学制、2027/28 学费、2:1 门槛、Band 4 英语要求、研究提案与导师要求均来自 QMUL 官方课程页；该页未列统一申请截止日期，因此不写具体日期。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
