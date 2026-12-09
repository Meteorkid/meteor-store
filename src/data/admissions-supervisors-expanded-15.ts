import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * St Andrews / Bath 计算机 PhD 的导师。
 *
 * 这四位在各自学校官方 Research Portal 上都明确标注 Accepting PhD/Doctoral Students，
 * 因此 acceptingStatus 用 accepting；没有写名额数量的不补造人数。
 */
function ukSupervisor(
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

export const researchAdmissionsSupervisors15: AdmissionsSupervisor[] = [
  ukSupervisor({
    id: 'st-andrews-cs-ian-gent',
    university: 'University of St Andrews',
    programmeKey: 'p_uk_c0lo7x',
    name: 'Ian Gent',
    title: 'Professor of Computer Science',
    researchAreas: ['约束满足', '约束编程', '组合搜索', '益智游戏与娱乐 AI', '计算可复现性'],
    recentWork:
      'St Andrews 计算机科学教授，创建 MINION 约束求解器与 CSPLib，研究约束满足、对称性破缺和可复现实验。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://research-portal.st-andrews.ac.uk/en/persons/ian-gent/',
    contactNote:
      'St Andrews Research Portal 明确标注 Accepting Postgraduate Research Students；项目方向含约束满足、益智游戏、纸牌求解与娱乐 AI。',
  }),
  ukSupervisor({
    id: 'st-andrews-cs-adam-barker',
    university: 'University of St Andrews',
    programmeKey: 'p_uk_c0lo7x',
    name: 'Adam Barker',
    title: 'Professor of Computer Science',
    researchAreas: ['分布式系统', '云计算', '集群调度', '大数据基础设施', '系统与机器学习'],
    recentWork:
      'St Andrews 计算机科学教授、系统研究组负责人，研究大规模分布式系统、云基础设施与集群调度。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.adambarker.org/',
    contactNote:
      'St Andrews Research Portal 标注 Accepting PhD Students；个人官网列明分布式系统、云/集群计算与大数据方向。',
  }),
  ukSupervisor({
    id: 'bath-cs-julian-padget',
    university: 'University of Bath',
    programmeKey: 'p_uk_1mjxb0x',
    name: 'Julian Padget',
    title: 'Reader in Computer Science',
    researchAreas: ['多智能体系统', '规范与法律推理', '政策建模', '符号与统计 AI 融合', '安全与隐私'],
    recentWork:
      'Bath 计算机科学 Reader、ART-AI CDT 学术导师，研究多智能体系统、规范推理、政策建模与可信 AI。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://researchportal.bath.ac.uk/en/persons/julian-padget/',
    contactNote:
      'Bath Research Portal 明确标注 Accepting Doctoral Students；研究兴趣含多智能体、规范推理、分布式账本与隐私。',
  }),
  ukSupervisor({
    id: 'bath-cs-christof-lutteroth',
    university: 'University of Bath',
    programmeKey: 'p_uk_1mjxb0x',
    name: 'Christof Lutteroth',
    title: 'Professor of Interactive Technology',
    researchAreas: ['人机交互', '虚拟与增强现实', '眼动交互', 'VR 健康与训练', '用户界面布局'],
    recentWork:
      'Bath 交互技术教授、REVEAL 实验室主任，研究 VR/AR 交互、眼动输入与基于 VR 的健康和训练系统。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://researchportal.bath.ac.uk/en/persons/christof-lutteroth/',
    contactNote:
      'Bath Research Portal 明确标注 Accepting Doctoral Students；方向含 HCI、VR/AR、眼动交互与界面布局。',
  }),
];
