import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * Bristol / Warwick / Glasgow 计算机 PhD 的导师。
 *
 * 只收学校官方 People/Staff 页能确认职称与研究方向的教师。
 * 三个学校都没有在个人页明确写 2027 名额，acceptingStatus 统一留 unknown。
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

export const researchAdmissionsSupervisors13: AdmissionsSupervisor[] = [
  ukSupervisor({
    id: 'bristol-cs-dima-damen',
    university: 'University of Bristol',
    programmeKey: 'p_uk_vgx8uf',
    name: 'Dima Damen',
    title: 'Professor in Computer Vision',
    researchAreas: ['第一视角视觉', '视频理解', '多模态学习', '人-物交互', '动作识别'],
    recentWork:
      'Bristol 计算机视觉教授，研究第一视角视觉、视频理解与多模态学习，领导 EPIC-KITCHENS 第一视角数据集。',
    acceptingStatus: 'unknown',
    officialUrl:
      'https://www.bristol.ac.uk/person/Dima-Damen-d7924e62-0857-40fb-b9e4-9be99d801b7f/',
    contactNote:
      'Bristol 官方 People 页未写 2027 博士名额；申请前需先联系导师并提交 Supervisor Suitability Form。',
  }),
  ukSupervisor({
    id: 'bristol-cs-peter-flach',
    university: 'University of Bristol',
    programmeKey: 'p_uk_vgx8uf',
    name: 'Peter Flach',
    title: 'Professor of Artificial Intelligence',
    researchAreas: ['机器学习', '模型评估与校准', '可解释 AI', '数据科学方法'],
    recentWork:
      'Bristol 人工智能教授，研究机器学习模型评估、ROC 分析、结构化数据挖掘与可解释 AI。',
    acceptingStatus: 'unknown',
    officialUrl:
      'https://www.bristol.ac.uk/person/Peter-Flach-a7f5720a-024e-48a2-9cc8-c3d673798c20/',
    contactNote:
      'Bristol 官方 People 页未写 2027 博士名额；申请前需先邮件确认课题与导师支持。',
  }),
  ukSupervisor({
    id: 'warwick-cs-long-tran-thanh',
    university: 'The University of Warwick',
    programmeKey: 'p_uk_1qm2v98',
    name: 'Long Tran-Thanh',
    title: 'Professor of Computer Science',
    researchAreas: ['多智能体系统', '在线学习与决策', '博弈论', '机制设计', 'AI for Social Good'],
    recentWork:
      'Warwick 计算机科学教授、研究主任，研究多智能体协作与竞争、在线决策、博弈论和激励机制。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://warwick.ac.uk/fac/sci/dcs/people/long_tran-thanh/',
    contactNote:
      'Warwick 个人页未写 2027 博士名额；申请前需先联系导师，系里不会自动分配导师。',
  }),
  ukSupervisor({
    id: 'warwick-cs-theo-damoulas',
    university: 'The University of Warwick',
    programmeKey: 'p_uk_1qm2v98',
    name: 'Theo Damoulas',
    title: 'Professor in Machine Learning and Statistics',
    researchAreas: ['概率机器学习', '贝叶斯统计', '时空建模', '因果推断', '数字孪生'],
    recentWork:
      'Warwick 机器学习与统计学教授，研究概率机器学习、贝叶斯推断、时空因果建模与数字孪生。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://warwick.ac.uk/fac/sci/dcs/people/theo_damoulas/',
    contactNote:
      'Warwick 个人页未写 2027 博士名额；申请前需先联系导师并确认研究提案方向。',
  }),
  ukSupervisor({
    id: 'glasgow-cs-iadh-ounis',
    university: 'University of Glasgow',
    programmeKey: 'p_uk_3p4ruz',
    name: 'Iadh Ounis',
    title: 'Professor of Information Retrieval',
    researchAreas: ['信息检索', '大规模搜索', '推荐系统', '社交媒体分析', '大数据系统'],
    recentWork:
      'Glasgow 信息检索教授、School of Computing Science 院长，领导 Terrier Team，研究大规模检索与推荐系统。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.gla.ac.uk/schools/computing/staff/iadhounis/',
    contactNote:
      'Glasgow 官方 Staff 页未写 2027 博士名额；申请前必须先联系导师并获得学院学术支持。',
  }),
  ukSupervisor({
    id: 'glasgow-cs-alessandro-vinciarelli',
    university: 'University of Glasgow',
    programmeKey: 'p_uk_3p4ruz',
    name: 'Alessandro Vinciarelli',
    title: 'Professor of Computational Social Intelligence',
    researchAreas: ['社会信号处理', '多模态行为分析', '社会 AI', '人机交互', '心理健康计算'],
    recentWork:
      'Glasgow 计算社会智能教授，研究非语言行为建模、社会信号处理与社会 AI，主持 SOCIAL CDT。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.gla.ac.uk/schools/computing/staff/alessandrovinciarelli/',
    contactNote:
      'Glasgow 官方 Staff 页未写 2027 博士名额；申请前必须先联系导师并确认课题。',
  }),
];
