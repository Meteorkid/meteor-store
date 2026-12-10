import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * QMUL Computer Science by Research MSc 的官方课程页学者与学院导师，
 * 以及 Leeds 计算机博士的一位官方人员页学者。
 *
 * QMUL 个人页列出各自研究方向，但均未写当前研究硕士名额；
 * Leeds 的 Mark Walkley 个人页欢迎博士咨询，同样没有写当前名额。
 * 因此全部用 unknown，不冒充“在招”。
 */
function qmulResearchMscSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
  verifiedOn = VERIFIED_ON,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'masters',
    region: 'uk',
    verifiedOn,
    isDemo: false,
    status: 'published',
  };
}

function leedsPhdSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

function qmulPhdSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    verifiedOn: '2026-12-10',
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors18: AdmissionsSupervisor[] = [
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-jeremy-gow',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Jeremy Gow',
    title: 'Lecturer',
    researchAreas: ['计算游戏设计', '游戏 AI', '计算创意', '程序化内容生成', '人机交互'],
    recentWork:
      'QMUL 电子工程与计算机科学学院讲师，研究计算游戏设计、游戏 AI 与计算创意，并讲授相关课程。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/gowjeremy.html',
    contactNote:
      'QMUL 官方课程页把他列为该研究硕士研究方向的代表学者；个人页未写当前研究硕士名额，申请前需邮件确认。',
  }),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-ioannis-patras',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Ioannis Patras',
    title: 'Professor of Computer Vision and Human Sensing',
    researchAreas: ['计算机视觉', '人体行为分析', '情感与认知状态识别', '视频理解', '生理信号'],
    recentWork:
      'QMUL 计算机视觉与人体感知教授，研究从图像、视频和生理信号中分析人体行为、情感与认知状态。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/patrasioannis.html',
    contactNote:
      'QMUL 官方课程页把他列为计算机视觉方向代表学者；个人页未写当前研究硕士名额，申请前需邮件确认。',
  }),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-simon-lucas',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Simon Lucas',
    title: 'Professor of Artificial Intelligence',
    researchAreas: ['人工智能', '游戏 AI', '强化学习', '进化计算', '通用视频游戏 AI'],
    recentWork:
      'QMUL 人工智能教授、Game AI Research Group 负责人，研究以游戏为测试平台的强化学习、进化算法与通用游戏智能。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/lucassimon.html',
    contactNote:
      'QMUL 个人页与研究中心页列出其研究方向和博士生，但未写当前研究硕士名额；申请前需邮件确认。',
  }, '2026-12-10'),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-greg-slabaugh',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Greg Slabaugh',
    title: 'Professor of Computer Vision and AI',
    researchAreas: ['计算机视觉', '多模态 AI', '医学影像计算', '计算摄影', '深度学习'],
    recentWork:
      'QMUL 数字环境研究院（DERI）主任、计算机视觉与 AI 教授，研究多模态视觉、医学影像与计算摄影。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/slabaughgreg.html',
    contactNote:
      '个人页列出其指导的博士生与研究方向，但未写当前研究硕士名额；申请前需邮件确认。',
  }, '2026-12-10'),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-shaogang-gong',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Shaogang Gong',
    title: 'Professor of Visual Computation',
    researchAreas: ['计算机视觉', '机器学习', '多模态 AI', '目标识别', '视频分析'],
    recentWork:
      'QMUL 视觉计算教授、计算机视觉组负责人，研究目标识别、动作识别、视频分析与多模态人工智能。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/gongshaogang.html',
    contactNote:
      '个人页列出研究方向与研究生课程，但未写当前研究硕士名额；申请前需邮件确认。',
  }, '2026-12-10'),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-maria-liakata',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Maria Liakata',
    title: 'Professor of Natural Language Processing',
    researchAreas: ['自然语言处理', '语义与篇章分析', '社交媒体分析', '机器学习', '心理健康 NLP'],
    recentWork:
      'QMUL 自然语言处理教授，研究语义与篇章、社交媒体语言分析，以及面向心理健康的 NLP。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/liakatamaria.html',
    contactNote:
      '个人页列出 NLP 研究方向与研究中心，但未写当前研究硕士名额；申请前需邮件确认。',
  }, '2026-12-10'),
  qmulPhdSupervisor({
    id: 'qmul-cs-phd-ioannis-patras',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1n3jr0z',
    name: 'Ioannis Patras',
    title: 'Professor of Computer Vision and Human Sensing',
    researchAreas: ['计算机视觉', '人体行为分析', '情感与认知状态识别', '视频理解', '生理信号'],
    recentWork:
      'QMUL 计算机视觉与人体感知教授，研究从图像、视频和生理信号中分析人体行为、情感与认知状态。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/patrasioannis.html',
    contactNote:
      '个人页列出研究方向与指导的博士生，但未写 2027/28 PhD 名额；申请前需邮件确认是否接收。',
  }),
  qmulPhdSupervisor({
    id: 'qmul-cs-phd-simon-lucas',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1n3jr0z',
    name: 'Simon Lucas',
    title: 'Professor of Artificial Intelligence',
    researchAreas: ['人工智能', '游戏 AI', '强化学习', '进化计算', '通用视频游戏 AI'],
    recentWork:
      'QMUL 人工智能教授、Game AI Research Group 负责人，研究以游戏为测试平台的强化学习、进化算法与通用游戏智能。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/lucassimon.html',
    contactNote:
      '个人页与研究中心页列出研究方向和博士生，但未写 2027/28 PhD 名额；申请前需邮件确认是否接收。',
  }),
  qmulPhdSupervisor({
    id: 'qmul-cs-phd-maria-liakata',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1n3jr0z',
    name: 'Maria Liakata',
    title: 'Professor of Natural Language Processing',
    researchAreas: ['自然语言处理', '语义与篇章分析', '社交媒体分析', '机器学习', '心理健康 NLP'],
    recentWork:
      'QMUL 自然语言处理教授，研究语义与篇章、社交媒体语言分析，以及面向心理健康的 NLP。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/liakatamaria.html',
    contactNote:
      '个人页列出 NLP 研究方向与研究中心，但未写 2027/28 PhD 名额；申请前需邮件确认是否接收。',
  }),
  leedsPhdSupervisor({
    id: 'leeds-cs-mark-walkley',
    university: 'University of Leeds',
    programmeKey: 'p_uk_1uas2u7',
    name: 'Mark Walkley',
    title: 'Lecturer',
    researchAreas: ['计算建模', '有限元方法', '时间积分', '网格生成', '并行计算'],
    recentWork:
      'Leeds 计算机科学讲师，研究非线性色散水波等计算建模问题，以及有限元、网格生成和并行计算方法。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://eps.leeds.ac.uk/computing/staff/189/dr_mark_walkley',
    contactNote:
      '个人页写有欢迎有意申请者咨询博士研究，但未标注当前名额；申请前需邮件确认是否接收。',
  }),
];
