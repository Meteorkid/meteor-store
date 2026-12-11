import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';
const UNIVERSITY = 'The University of Edinburgh';
const DEADLINE_TEXT =
  '全年可申；国际/Home 资助轮 2026-11-30 23:59 已过；2027 年初第二轮仅 Home、日期待公布';

const pathways = [
  {
    slug: 'aiai',
    programme:
      'Informatics: AIAI: Foundations and Applications of Artificial Intelligence, Automated Reasoning, Agents, Data Intensive Research PhD',
    subject: '人工智能基础与应用、自动推理、智能体与数据密集型研究',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/494-informatics-aiai-foundations-and-applications-of-artificial',
  },
  {
    slug: 'icsa',
    programme:
      'Informatics: ICSA: Computer Architecture, Compilation and System Software, Networks and Communication PhD',
    subject: '计算机体系结构、编译与系统软件、网络与通信',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/492-informatics-icsa-computer-architecture-compilation-and-system',
  },
  {
    slug: 'ilcc',
    programme:
      'Informatics: ILCC: Language Processing, Speech Technology, Information Retrieval, Cognition PhD',
    subject: '语言处理、语音技术、信息检索与认知',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/491-informatics-ilcc-language-processing-speech-technology',
  },
  {
    slug: 'iml',
    programme:
      'Informatics: IML: Machine Learning, Computational Neuroscience, Computational Biology PhD',
    subject: '机器学习、计算神经科学与计算生物学',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/489-informatics-iml-machine-learning-computational-neuroscience',
  },
  {
    slug: 'ipab',
    programme:
      'Informatics: IPAB: Robotics, Computer Vision, Computer Graphics and Animation PhD',
    subject: '机器人学、计算机视觉、计算机图形与动画',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/495-informatics-ipab-robotics-computer-vision-computer-graphics',
  },
  {
    slug: 'lfcs',
    programme:
      'Informatics: LFCS: Theory and Foundations of Computer Science, Databases, Software and Systems Modelling PhD',
    subject: '计算机科学理论与基础、数据库、软件与系统建模',
    url: 'https://study.ed.ac.uk/programmes/postgraduate-research/493-informatics-lfcs-theory-and-foundations-of-computer-science',
  },
] as const;

/**
 * Edinburgh Informatics 六个 PhD pathway 的 2027 入学节点。
 *
 * 官方没有统一的申请截止日，只有资助轮：2026-11-30 国际/Home 轮已过，
 * 2027 年初第二轮仅 Home 且日期待公布。因此这里建“全年滚动”节点，
 * 不编造一个最终截止日，也不把 MScR 的 1 年制混进 PhD 3 年制。
 */
export const edinburghInformaticsPhdRounds: MastersRoundInput[] = pathways.map((pathway) => ({
  id: `edinburgh-informatics-${pathway.slug}-phd-2027-rolling`,
  intakeYear: 2027,
  region: 'uk',
  details: {
    university: UNIVERSITY,
    programme: pathway.programme,
    subject: pathway.subject,
    studyType: 'research',
    studyMode: '全日制 3 年（兼读 6 年）',
    intakeLabel: '2027/28 学年（2027 年入学）',
    applicantGroup: '2027 年入学的 Informatics PhD 申请者；入学申请全年开放，2026-11-30 国际/Home 资助轮已过，2027 年初第二轮资助仅限 Home 申请者',
    roundName: '全年滚动申请（含资助轮）',
    eventType: 'application',
    opensOn: null,
    openingNote: '官方项目页写明 applications are now open and can be submitted all year round。',
    openingState: 'open',
    deadlineStatus: 'unannounced',
    deadlineOn: null,
    deadlineAt: null,
    deadlineTimeZone: null,
    deadlineText: DEADLINE_TEXT,
    rolling: true,
    mayCloseEarly: false,
    officialUrl: pathway.url,
    sourceNote:
      'Edinburgh Informatics 官方项目页：全年可提交申请；国际/Home 资助截止 2026-11-30 23:59，2027 年初再开 Home-only 第二轮、日期待公布；不申请资助者须在目标入学日前至少 3 个月提交，需 ATAS 者提前 6 个月。本节点只记录滚动申请与资助轮，不伪造最终截止日。',
  },
  status: 'published',
  verifiedOn: VERIFIED_ON,
}));
