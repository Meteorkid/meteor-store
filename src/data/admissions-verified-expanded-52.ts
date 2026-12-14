import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 8。
 *
 * UOW 的 Master of Philosophy (Computer Science) 挂在工程与信息科学学部（EIS），
 * 2027 国际生按学期计费：A$22,320/学期，两年四个学期合计 A$89,280；
 * 官方项目页同时给出 2027 学年，费用与入学季均可逐条核对。
 */
export const expandedAdmissionsProgrammes52: AdmissionsProgramme[] = [
  {
    key: 'p_australia_trlyiw',
    kind: 'masters',
    region: 'australia',
    university: 'University of Wollongong',
    programme: 'Master of Philosophy - Faculty of Engineering and Information Sciences (Computer Science)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年；可兼读',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$44,640/年（A$22,320/学期；两年合计 A$89,280）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '阅读、写作、听力、口语均不低于 6.0' },
      ],
      requiredBackground: [
        '荣誉学士，且达到二等二级（2nd Class Division 2）或以上；或',
        '授课型硕士，平均分 60+ 或 GPA 2.8/4；研究与专业经历也会纳入评估',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '申请前须联系潜在导师讨论研究项目',
        '由相关研究生学习负责人根据学术成绩、研究经历和专业经历批准入学',
        '同一学科的授课型硕士或四年制荣誉学士，可能获得最多 24 学分的高级学分（advanced standing）',
      ],
      experience: '研究相关经历和专业经历会纳入评估；不满足标准学历路径时由研究生学习负责人个案判断。',
      portfolio: '',
      other: [
        'CRICOS 078366C；UOW 课程代码 1352；Wollongong 校区',
        '2027 年 Autumn 与 Spring 两季开课',
        '课程结构为 24 学分课程作业 + 72 学分论文',
        '国际生申请截止按 UOW 当年 key dates，项目页未给单一课程截止日',
      ],
      sourceUrl: 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44179&students=international&year=2027',
      sourceNote:
        '2026-12-14 复核 UOW 官方 Master of Philosophy - EIS (Computer Science) 2027 国际生页：2 年全日制，Wollongong，CRICOS 078366C / UOW 1352；入学为荣誉学士二等二级以上，或授课型硕士平均分 60+ / GPA 2.8/4，研究与专业经历纳入评估，申请前需联系导师；IELTS 6.5（各项 6.0）；2027 国际生 A$22,320/学期、两年合计 A$89,280（官网按学期列费，年费为两学期折算）。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44179&students=international&year=2027',
    sourceNote: 'UOW 官方 2027 国际生项目页：计算机科学方向 MPhil，学费、入学要求与英语要求均可逐条核对。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
  {
    key: 'p_australia_1qnb9tz',
    kind: 'masters',
    region: 'australia',
    university: 'University of Wollongong',
    programme: 'Master of Philosophy - Faculty of Engineering and Information Sciences (Information Technology)',
    subject: '信息技术',
    studyType: 'research',
    studyMode: '全日制 2 年；可兼读',
    durationMonths: 24,
    tuitionText: '2027 国际生 A$44,640/年（A$22,320/学期；两年合计 A$89,280）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '阅读、写作、听力、口语均不低于 6.0' },
      ],
      requiredBackground: [
        '荣誉学士，且达到二等二级（2nd Class Division 2）或以上；或',
        '授课型硕士，平均分 60+ 或 GPA 2.8/4；研究与专业经历也会纳入评估',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '申请前须联系潜在导师讨论研究项目',
        '由相关研究生学习负责人根据学术成绩、研究经历和专业经历批准入学',
        '同一学科的授课型硕士或四年制荣誉学士，可能获得最多 24 学分的高级学分（advanced standing）',
      ],
      experience: '研究相关经历和专业经历会纳入评估；不满足标准学历路径时由研究生学习负责人个案判断。',
      portfolio: '',
      other: [
        'CRICOS 078366C；UOW 课程代码 1352；Wollongong 校区',
        '2027 年 Autumn 与 Spring 两季开课',
        '课程结构为 24 学分课程作业 + 72 学分论文',
        'IT 方向页未单列学术入学要求；学术规则沿用同一课程代码 1352 的 MPhil - EIS 规则，见 Computer Science 方向页',
        '国际生申请截止按 UOW 当年 key dates，项目页未给单一课程截止日',
      ],
      sourceUrl: 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44226&students=international&year=2027',
      sourceNote:
        '2026-12-14 复核 UOW 官方 Master of Philosophy - EIS (Information Technology) 2027 国际生页：2 年全日制，Wollongong，CRICOS 078366C / UOW 1352；IELTS 6.5（各项 6.0）；2027 国际生 A$22,320/学期、两年合计 A$89,280（官网按学期列费，年费为两学期折算）。该方向页未单列学术入学要求；学术门槛按同一课程代码 1352 的 MPhil - EIS 规则，见 Computer Science 方向页：荣誉学士二等二级以上，或授课型硕士平均分 60+ / GPA 2.8/4，研究与专业经历纳入评估，申请前需联系导师。',
      verifiedOn: '2026-12-14',
      isDemo: false,
    },
    officialUrl: 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44226&students=international&year=2027',
    sourceNote: 'UOW 官方 2027 国际生项目页：信息技术方向 MPhil，学费与英语要求可逐条核对；该方向页未单列学术入学要求，学术门槛引用同一课程代码 1352 的 MPhil - EIS 规则并已在说明中标注。',
    verifiedOn: '2026-12-14',
    isDemo: false,
  },
];
