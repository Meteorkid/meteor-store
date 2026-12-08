import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-08';

/**
 * Manchester 计算机系 2027 入学授课型硕士批次。
 *
 * 只录 2027 entry 课程页当前明确给出的学术门槛、英语、学费、材料要求
 * 与四轮截止。Advanced Computer Science 是此前目录里唯一缺 P1 的
 * Manchester CS 项目；Artificial Intelligence / Data Science 已有 P1，
 * 在各自文件中补齐 2027 学费与轮次。
 */
export const expandedAdmissionsProgrammes13: AdmissionsProgramme[] = [
  {
    key: 'p_uk_10k6t83',
    kind: 'masters',
    region: 'uk',
    university: 'The University of Manchester',
    programme: 'MSc in Advanced Computer Science',
    subject: '计算机科学',
    studyType: 'taught',
    studyMode: '全日制 1 年',
    durationMonths: 12,
    tuitionText: '2027/28：UK £17,600/年；International £41,400/年',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: '总分 7.0；单项不低于 6.5' },
        { test: 'toefl', minimum: 100, note: '总分 100；单项不低于 22；2026 起新版 TOEFL 总分 5.0（单项 4.5）' },
        { test: 'pte', minimum: 76, note: '总分 76；单项不低于 70' },
      ],
      requiredBackground: [
        '计算机科学一等荣誉学位（70% 平均分）或海外同等学历',
        '本科计算机科学内容至少占 50%，并有扎实的编程与软件开发能力',
      ],
      prerequisites: ['扎实的编程与软件开发能力'],
      manualHardRequirements: [
        '中国四年制本科通常要求至少 85%，并综合评估院校排名与专业课成绩',
        '英国一等荣誉学位（70%）或海外同等学历；优先考虑高排名院校',
        '需提交成绩单、加权平均分证明、学位证/在读证明与英语成绩；不需要推荐信或个人陈述',
        '名额有限，满位可能提前关闭；每轮截止后统一审理',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027/28 学费：UK £17,600/年；International £41,400/年',
        '四轮截止：2026-11-06 / 2027-01-01 / 2027-02-26 / 2027-05-21',
        '对应决定日：2027-01-08 / 2027-03-05 / 2027-04-30 / 2027-06-18',
        '2027-05-21 后视名额审理；名额满后可能提前关闭',
        '自费国际生获 CAS 前需缴 £2,500 押金',
        '需提交完整成绩单、加权均分证明、学位证/在读证明与英语成绩；不要求推荐信或个人陈述',
      ],
      sourceUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/',
      sourceNote:
        '2026-12-08 核对 Manchester MSc Advanced Computer Science 2027 entry 官方课程页：12 个月全日制；一等荣誉（70%）且计算机内容至少 50%；中国本科通常至少 85%；IELTS 7.0（单项 6.5）、TOEFL 100（单项 22；新版 5.0/4.5）、PTE 76（单项 70）；2027/28 学费 UK £17,600、International £41,400；四轮截止 2026-11-06、2027-01-01、2027-02-26、2027-05-21；不需要推荐信或个人陈述。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/',
    sourceNote: '项目级要求、2027/28 学费与四轮截止均来自 Manchester 官方 2027 entry 课程页；不使用旧学年数据。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
