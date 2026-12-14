import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-15';

/**
 * 英国 G5 + 曼彻斯特导师补强批次。
 *
 * UCL 与 Manchester 的计算机系是英申最集中的两个目标，此前 UCL 只有 3 位、
 * Manchester 只有 2 位导师，覆盖不到 NLP / 强化学习 / 机器学习理论。
 * 这里只收个人官方页能确认职称与研究方向的学者；除明确写"接收 2027 新生"的，
 * acceptingStatus 一律保守标 unknown。
 */
function ukPhdSupervisor(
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

export const researchAdmissionsSupervisors21: AdmissionsSupervisor[] = [
  ukPhdSupervisor({
    id: 'ucl-cs-jun-wang',
    university: 'University College London',
    programmeKey: 'p_uk_sa62rv',
    name: 'Jun Wang',
    title: 'Professor of Computer Science',
    researchAreas: ['强化学习', '多智能体系统', '大语言模型智能体', '生成模型', '推荐系统', '贝叶斯优化'],
    recentWork:
      'UCL 计算机科学教授、UCL 人工智能中心成员、英国皇家工程院院士；研究强化学习、多智能体系统、LLM 智能体与推荐系统，SeqGAN、IRGAN 等工作被广泛引用。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://profiles.ucl.ac.uk/jun-wang',
    contactNote:
      'UCL 系站个人招生页（http://www0.cs.ucl.ac.uk/staff/junwang/students.html，仅 http）写明「2027 entry: I am taking new PhD students」，并要求在 UCL Computer Science PhD 申请中指定他为导师；主链接用 UCL Profiles 档案。邮件需按要求自写。',
  }),
  ukPhdSupervisor({
    id: 'ucl-cs-mirco-musolesi',
    university: 'University College London',
    programmeKey: 'p_uk_sa62rv',
    name: 'Mirco Musolesi',
    title: 'Professor of Computer Science',
    researchAreas: ['机器学习理论与应用', '多智能体强化学习', 'AI 安全与可靠性', 'AI 决策', '移动与网络物理系统'],
    recentWork:
      'UCL 计算机科学教授、UCL 人工智能中心主任、Machine Intelligence Lab 负责人，兼任博洛尼亚大学教授；研究机器学习、多智能体系统、AI 安全与机器学习行为建模。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.mircomusolesi.org/',
    contactNote:
      '个人页写明在 EPSRC Cyber-Physical Risk CDT 下提供 AI 安全与可靠性方向的博士课题；是否接收 2027 自费/其他资助博士生未写明，需邮件确认。',
  }),
  ukPhdSupervisor({
    id: 'manchester-cs-tingting-mu',
    university: 'The University of Manchester',
    programmeKey: 'p_uk_1k2mqin',
    name: 'Tingting Mu',
    title: 'Senior Lecturer in Machine Learning',
    researchAreas: ['机器学习', '表示学习', '计算机视觉', '文本挖掘', '自然语言处理', '大规模优化'],
    recentWork:
      'Manchester 计算机科学系机器学习高级讲师，研究数学建模与大规模优化在机器学习中的应用，包括表示学习、矩阵分解、文本与图像分析。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://research.manchester.ac.uk/en/persons/tingting.mu',
    contactNote:
      'Research Explorer 列出其机器学习与机器人组成员身份及研究方向，未写博士名额；申请走 Manchester Department of Computer Science PhD，需邮件确认。',
  }),
  ukPhdSupervisor({
    id: 'manchester-cs-riza-batista-navarro',
    university: 'The University of Manchester',
    programmeKey: 'p_uk_1k2mqin',
    name: 'Riza Batista-Navarro',
    title: 'Senior Lecturer in Text Mining',
    researchAreas: ['自然语言处理', '文本挖掘', '信息抽取', '多模态大模型', '数字人文与生物医学文本'],
    recentWork:
      'Manchester 计算机科学系文本挖掘高级讲师、ARTEMIS 实验室负责人，研究 NLP 与文本挖掘在社会公益、生物医学和数字人文中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://research.manchester.ac.uk/en/persons/riza.batista-navarro',
    contactNote:
      'Research Explorer 与实验室页列出其职称、ARTEMIS 负责人身份及研究方向，未写 2027 博士名额；需邮件确认导师与资助。',
  }),
];