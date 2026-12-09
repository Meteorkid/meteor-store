import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';
const UNIVERSITY = 'The University of Edinburgh';

type EdinburghPhdInput = {
  key: string;
  programme: string;
  subject: string;
  officialUrl: string;
  background: string[];
  prerequisites: string[];
  other: string[];
};

/**
 * Edinburgh School of Informatics 六个 PhD pathway，2027/28 入学。
 *
 * 六个项目共用同一套招生规则：全年滚动申请、2026-11-30 国际/Home 资助轮、
 * 2027 年初 Home-only 第二轮待公布、2:1 荣誉学位、IELTS 6.5 / TOEFL 92。
 * 各 pathway 的学科背景与先修要求按官方项目页分别写入，不互相硬套。
 */
function edinburghPhd(input: EdinburghPhdInput): AdmissionsProgramme {
  return {
    key: input.key,
    kind: 'phd',
    region: 'uk',
    university: UNIVERSITY,
    programme: input.programme,
    subject: input.subject,
    studyType: 'research',
    studyMode: '全日制 3 年（兼读 6 年）',
    durationMonths: 36,
    tuitionText: '项目页称多数 PhD 学生获全额奖学金；自费学费按 Edinburgh 2027/28 研究型学费表，页面未内嵌金额',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '总分 6.5，单项不低于 6.0；不接受 IELTS One Skill Retake' },
        { test: 'toefl', minimum: 92, note: '2026-01-21 前考试：总分 92，单项不低于 23；不接受 MyBest Score' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起新版分制：总分 4.5，单项不低于 4.5' },
      ],
      requiredBackground: input.background,
      prerequisites: input.prerequisites,
      manualHardRequirements: [
        '英国 2:1 荣誉学位或国际同等学历；具体学科背景见 requiredBackground',
        '英语 IELTS 6.5（单项 6.0）或 TOEFL iBT 92（单项 23，2026-01-21 前）/ 新版 4.5（单项 4.5）',
        '申请前必须确定 advertised project 或具体导师；两者都没有的 speculative application 基本不审',
        '提交 personal statement、CV、3–5 页 research proposal、学位证与成绩单、2 位学术推荐人联系方式',
        '无申请费；2027/28 要求适用于 2027 入学，2028/29 要求预计 2027 年 10 月初发布',
        '国际/Home 资助轮 2026-11-30 23:59 已过；2027 年初第二轮仅限 Home，日期待公布',
        '不申请资助者须在目标入学日前至少 3 个月提交完整申请；需 ATAS 者至少提前 6 个月',
      ],
      experience: '不要求工作经验；相关研究项目、论文或工程项目是主要评估证据。',
      portfolio: '',
      other: input.other,
      sourceUrl: input.officialUrl,
      sourceNote:
        '2026-12-09 核对 Edinburgh School of Informatics 官方 research programme 页面：2027 入学、PhD 全日制 3 年/兼读 6 年；全年滚动申请；国际/Home 资助截止 2026-11-30 23:59，2027 年初第二轮仅 Home 且待公布；2:1 荣誉学位；IELTS 6.5（6.0）、TOEFL 92（23，旧制）/4.5（4.5，2026-01-21 起）；personal statement、CV、3–5 页 research proposal、2 位学术推荐人；无申请费；须先确定项目或导师。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: input.officialUrl,
    sourceNote: '项目级要求来自 Edinburgh School of Informatics 官方 2027 入学页面；同页 MScR 不混入本 PhD 条目。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  };
}

export const expandedAdmissionsProgrammes26: AdmissionsProgramme[] = [
  edinburghPhd({
    key: 'p_uk_1gcg56z',
    programme: 'Informatics: AIAI: Foundations and Applications of Artificial Intelligence, Automated Reasoning, Agents, Data Intensive Research PhD',
    subject: '人工智能基础与应用、自动推理、智能体与数据密集型研究',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/494-informatics-aiai-foundations-and-applications-of-artificial',
    background: [
      '英国 2:1 荣誉学位或国际同等学历，通常为 informatics、人工智能、认知科学或计算机科学',
      '也考虑工程、语言学、数学、哲学、物理或心理学背景；多数研究要求数学训练',
    ],
    prerequisites: ['需具备计算机编程能力'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'AIAI 覆盖人工智能基础与应用、自动推理、智能体与数据密集型研究',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
  edinburghPhd({
    key: 'p_uk_hwl1ex',
    programme: 'Informatics: ICSA: Computer Architecture, Compilation and System Software, Networks and Communication PhD',
    subject: '计算机体系结构、编译与系统软件、网络与通信',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/492-informatics-icsa-computer-architecture-compilation-and-system',
    background: [
      '英国 2:1 荣誉学位或国际同等学历，通常为 informatics、人工智能、认知科学或计算机科学',
      '也考虑工程、语言学、数学、哲学、物理或心理学背景；多数研究要求数学训练',
    ],
    prerequisites: ['需具备计算机编程能力'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'ICSA 覆盖计算机体系结构、编译与系统软件、网络与通信',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
  edinburghPhd({
    key: 'p_uk_1tspim5',
    programme: 'Informatics: ILCC: Language Processing, Speech Technology, Information Retrieval, Cognition PhD',
    subject: '语言处理、语音技术、信息检索与认知',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/491-informatics-ilcc-language-processing-speech-technology',
    background: [
      '英国 2:1 荣誉学位或国际同等学历，通常为 informatics、人工智能、认知科学或计算机科学',
      '也考虑工程、语言学、数学、哲学、物理或心理学背景；多数研究要求数学训练',
    ],
    prerequisites: ['需具备计算机编程能力'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'ILCC 覆盖语言处理、语音技术、信息检索与认知',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
  edinburghPhd({
    key: 'p_uk_inx4ge',
    programme: 'Informatics: IML: Machine Learning, Computational Neuroscience, Computational Biology PhD',
    subject: '机器学习、计算神经科学与计算生物学',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/489-informatics-iml-machine-learning-computational-neuroscience',
    background: [
      '英国 2:1 荣誉学位或国际同等学历，通常为 informatics、人工智能、认知科学或计算机科学',
      '也考虑工程、语言学、数学、哲学、物理或心理学背景；多数研究要求数学训练',
    ],
    prerequisites: ['需具备计算机编程能力'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'IML 覆盖机器学习、计算神经科学与计算生物学',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
  edinburghPhd({
    key: 'p_uk_1a5lwqq',
    programme: 'Informatics: IPAB: Robotics, Computer Vision, Computer Graphics and Animation PhD',
    subject: '机器人学、计算机视觉、计算机图形与动画',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/495-informatics-ipab-robotics-computer-vision-computer-graphics',
    background: [
      '英国 2:1 荣誉学位或国际同等学历，通常为 informatics、人工智能、机器人学或计算机科学',
      '也考虑工程、数学或物理背景；多数研究要求数学和/或物理训练',
    ],
    prerequisites: ['需具备计算机编程能力；多数研究要求数学和/或物理训练'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'IPAB 覆盖机器人学、计算机视觉、计算机图形与动画',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
  edinburghPhd({
    key: 'p_uk_1jus8ui',
    programme: 'Informatics: LFCS: Theory and Foundations of Computer Science, Databases, Software and Systems Modelling PhD',
    subject: '计算机科学理论与基础、数据库、软件与系统建模',
    officialUrl:
      'https://study.ed.ac.uk/programmes/postgraduate-research/493-informatics-lfcs-theory-and-foundations-of-computer-science',
    background: ['英国 2:1 荣誉学位或国际同等学历，并有扎实的数学背景'],
    prerequisites: ['以数学背景为核心；官网未单独列编程先修课'],
    other: [
      'PhD 全日制 3 年、兼读 6 年；同页 MScR 全日制 1 年、兼读 2 年，本条目只覆盖 PhD',
      'LFCS 覆盖计算机科学理论与基础、数据库、软件与系统建模',
      '每年多个入学日期；资助轮之外可全年提交，但需预留 3 个月审理时间',
      'School of Informatics 位于 Edinburgh Central Area；项目页称多数 PhD 学生获全奖',
    ],
  }),
];
