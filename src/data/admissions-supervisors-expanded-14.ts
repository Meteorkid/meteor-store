import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * Nottingham / Sheffield 计算机 PhD 的导师。
 *
 * 只收学校官方 People 页可确认职称与研究方向的教师；个人页没有写 2027 名额，
 * acceptingStatus 统一留 unknown，避免把“在职”误标成“确定招生”。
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

export const researchAdmissionsSupervisors14: AdmissionsSupervisor[] = [
  ukSupervisor({
    id: 'nottingham-cs-dario-landa-silva',
    university: 'University of Nottingham',
    programmeKey: 'p_uk_403fl',
    name: 'Dario Landa-Silva',
    title: 'Professor of Computational Optimisation',
    researchAreas: ['组合优化', '元启发式与超启发式', '调度与路径规划', '多目标优化', '优化与机器学习结合'],
    recentWork:
      'Nottingham 计算优化教授、COL Lab 成员，研究车辆路径、人员排班、时间表与资源分配等组合优化问题。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.nottingham.ac.uk/computerscience/People/dario.landasilva',
    contactNote:
      'Nottingham 官方 People 页未写 2027 博士名额；申请前需先联系导师并共同确认研究提案。',
  }),
  ukSupervisor({
    id: 'nottingham-cs-rong-qu',
    university: 'University of Nottingham',
    programmeKey: 'p_uk_403fl',
    name: 'Rong Qu',
    title: 'Professor of Computer Science',
    researchAreas: ['演化计算', '超启发式', '自动化算法设计', '调度与组合优化', '机器学习辅助优化'],
    recentWork:
      'Nottingham 计算机科学教授、PGR Director，研究演化计算、超启发式与机器学习结合的自动化算法设计。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.nottingham.ac.uk/ComputerScience/people/rong.qu',
    contactNote:
      'Nottingham 官方 People 页未写 2027 博士名额；申请前需先联系导师确认课题与资助计划。',
  }),
  ukSupervisor({
    id: 'sheffield-cs-haiping-lu',
    university: 'The University of Sheffield',
    programmeKey: 'p_uk_1qx1rd7',
    name: 'Haiping Lu',
    title: 'Professor of Machine Learning',
    researchAreas: ['多模态 AI', '迁移学习', '医学影像', '生成式 AI', '知识感知机器学习'],
    recentWork:
      'Sheffield 机器学习教授、AI Research Engineering 负责人，研究多模态 AI 与医疗/科学发现应用，领导 PyKale 开源库。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://sheffield.ac.uk/cs/people/academic/haiping-lu',
    contactNote:
      'Sheffield 官方 People 页未写 2027 博士名额；申请前需先联系院系确认导师与课题。',
  }),
  ukSupervisor({
    id: 'sheffield-cs-guy-brown',
    university: 'The University of Sheffield',
    programmeKey: 'p_uk_1qx1rd7',
    name: 'Guy Brown',
    title: 'Professor of Computer Science',
    researchAreas: ['机器听觉', '语音与音频处理', 'AI 医疗', '音乐技术', '计算听觉场景分析'],
    recentWork:
      'Sheffield 计算机科学教授、Speech and Hearing 组成员，研究机器听觉、语音分离与 AI 在医疗和音乐技术中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://sheffield.ac.uk/cs/people/academic/guy-brown',
    contactNote:
      'Sheffield 官方 People 页未写 2027 博士名额；申请前需先联系院系确认导师与项目。',
  }),
];
