import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 剑桥 MPhil in Machine Learning and Machine Intelligence 2027/28。
 *
 * 官方课程页显示 2027 Michaelmas 申请已于 2026-12-08 截止，当前状态为 Closed；
 * 保留该条是为了让目录完整，不把它伪装成仍可申请。
 */
export const expandedAdmissionsProgrammes25: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1l60qx2',
    kind: 'masters',
    region: 'uk',
    university: 'University of Cambridge',
    programme: 'MPhil in Machine Learning and Machine Intelligence',
    subject: '机器学习与机器智能',
    studyType: 'taught',
    studyMode: '全日制 11 个月',
    durationMonths: 11,
    tuitionText: '2027/28 学费按剑桥大学研究生学费表执行（Home / Overseas 分档）',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: '总分 7.0；听力 7.0、写作 7.0、阅读 6.5、口语 7.0' },
        { test: 'toefl', minimum: 100, note: '总分 100；听力/写作/阅读/口语均不低于 25' },
      ],
      requiredBackground: [
        '英国 first-class 荣誉学位或国际同等学历',
        '工程或相关技术领域，且具备扎实的数学与计算机能力',
        '需要能在机器学习、机器智能方向完成高强度技术课程与研究项目',
      ],
      prerequisites: [
        '申请时选择五个 pathway 之一：Machine Learning、Speech and Language Processing、Computer Vision and Robotics、Human-Computer Interaction、Biological Learning',
        'offer 发出后不能更改 pathway；部分申请者可能被询问是否愿意改选其他 pathway',
      ],
      manualHardRequirements: [
        '英国 first-class 荣誉学位或国际同等学历；工程/相关技术背景，数学与计算机能力扎实',
        '英语：IELTS 7.0（L7.0/W7.0/R6.5/S7.0）或 TOEFL 100（单项 25）',
        '2 位推荐人；其中 1 位可为 professional referee，推荐信须在截止前提交',
        '提交成绩单、CV、英语证明；Motivation for Applying 1,500 字符为可选',
        '申请时必须选择五个 pathway 之一，offer 后不可更改',
        '2027 Michaelmas 申请截止 2026-12-08（已截止）；2027-10-01 开学',
        '课程资助截止 2026-12-08；Gates Cambridge 美国轮 2026-10-14',
        '本课程不需要 ATAS；但 offer 后仍需按签证要求核查',
      ],
      experience: '不要求工作经验；相关研究、工程项目或论文可作为技术能力证据。',
      portfolio: '',
      other: [
        '11 个月全日制，Department of Engineering（Information Engineering Division）',
        '五个 pathway 的必修与选修组合不同，最终决定 dissertation 所在方向',
        '希望继续读 PhD 的学生通常需达到 overall 70%',
        '课程可能提前满位；未获主轮 offer 的强申请者可能进入 waitlist',
        '2027 入学申请已关闭；2028/29 页面尚未发布，不能提前编造下一轮日期',
      ],
      sourceUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmsl',
      sourceNote:
        '2026-12-09 核对剑桥 MPhil in Machine Learning and Machine Intelligence 2027/28 官方课程页、requirements 与 apply 子页：11 个月全日制、Taught、2027-10-01 开学；2026-09-09 开放、2026-12-08 截止（现已 Closed）；first-class 荣誉学位，工程/技术背景且数学与计算机能力扎实；IELTS 7.0（L7/W7/R6.5/S7）、TOEFL 100（单项 25）；2 位推荐人、成绩单、CV、英语证明；五个 pathway；无 ATAS。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmsl',
    sourceNote: '剑桥 MLMI 2027/28 申请已于 2026-12-08 截止；当前显示为已关闭，不冒充开放项目。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
