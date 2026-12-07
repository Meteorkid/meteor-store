import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-07';

/**
 * 第六批导师：英国 / 新加坡研究型硕士的项目导师。
 *
 * 只补 P3 中此前没有硕士导师的研究型项目：
 * - Cambridge MPhil in Advanced Computer Science
 * - Imperial MRes in Artificial Intelligence and Machine Learning
 * - NTU Master of Engineering (by Research)
 * - SIT Master of Engineering (Computer Science and Information Systems)
 *
 * 这些条目是“硕士研究型导师”视图，和同一位教师的 PhD 视图分开；
 * 不把 PhD 导师条目直接改挂到硕士项目，避免破坏 P3 的 kind 分区。
 */
function mastersSupervisor(input: Omit<AdmissionsSupervisor, 'kind' | 'verifiedOn' | 'isDemo' | 'status'>): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'masters',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors5: AdmissionsSupervisor[] = [
  mastersSupervisor({
    id: 'cambridge-mphil-acs-neil-lawrence',
    region: 'uk',
    university: 'University of Cambridge',
    programmeKey: 'p_uk_14qi6ab',
    name: 'Neil Lawrence',
    title: 'DeepMind Professor of Machine Learning',
    researchAreas: ['机器学习', '概率模型', '高斯过程', 'ML 系统', 'AI 政策'],
    recentWork: '剑桥机器学习教授，研究概率模型、高斯过程与机器学习系统，并参与 AI 政策与治理讨论。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.ai.cam.ac.uk/people/neil-lawrence.html',
    contactNote: '剑桥 MPhil ACS 的研究项目需先与导师和学院确认；个人页未列硕士名额，申请前需邮件确认 2027/28 是否接收 MPhil 学生。',
  }),
  mastersSupervisor({
    id: 'cambridge-mphil-acs-mateja-jamnik',
    region: 'uk',
    university: 'University of Cambridge',
    programmeKey: 'p_uk_14qi6ab',
    name: 'Mateja Jamnik',
    title: 'Professor of Artificial Intelligence',
    researchAreas: ['人工智能', '可解释 AI', '神经符号推理', '自动推理', '临床决策支持'],
    recentWork: '剑桥 AI 教授，研究类人推理、可解释 AI、神经符号方法及临床与教育决策支持。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cst.cam.ac.uk/people/mj201',
    contactNote: '剑桥 MPhil ACS 研究项目需先联系导师；个人页未列硕士名额，申请前需邮件确认。',
  }),
  mastersSupervisor({
    id: 'imperial-mres-ai-alessio-lomuscio',
    region: 'uk',
    university: 'Imperial College London',
    programmeKey: 'p_uk_1y9uug1',
    name: 'Alessio Lomuscio',
    title: 'Professor of Safety of AI and Autonomous Systems',
    researchAreas: ['AI 安全', '形式化验证', '鲁棒性', '神经符号系统', '多智能体系统'],
    recentWork: '帝国理工 AI 安全教授，研究自主系统的形式化验证、鲁棒性与神经符号方法。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.doc.ic.ac.uk/~alessio/',
    contactNote: 'Imperial MRes AI/ML 需先确定研究项目与导师；个人页未列硕士名额，申请前需邮件确认。',
  }),
  mastersSupervisor({
    id: 'imperial-mres-ai-francesca-toni',
    region: 'uk',
    university: 'Imperial College London',
    programmeKey: 'p_uk_1y9uug1',
    name: 'Francesca Toni',
    title: 'Professor in Computational Logic',
    researchAreas: ['计算逻辑', '论证理论', '可解释 AI', 'AI 医疗'],
    recentWork: '帝国理工计算逻辑教授，研究论证理论、可解释 AI 及其在医疗决策中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.imperial.ac.uk/people/f.toni',
    contactNote: 'Imperial MRes AI/ML 需先联系导师确认研究课题；个人页未列硕士名额，申请前需邮件确认。',
  }),
  mastersSupervisor({
    id: 'ntu-meng-bo-an',
    region: 'singapore',
    university: 'Nanyang Technological University',
    programmeKey: 'p_singapore_88svtd',
    name: 'Bo An',
    title: 'Professor, School of Computer Science and Engineering',
    researchAreas: ['多智能体系统', '博弈论', '强化学习', 'AI 安全'],
    recentWork: '南洋理工计算机学院教授，研究多智能体系统、博弈论与强化学习。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://personal.ntu.edu.sg/boan/',
    contactNote: 'NTU MEng (by Research) 需先与导师确认研究课题；个人页未列硕士名额，申请前需邮件确认。',
  }),
  mastersSupervisor({
    id: 'ntu-meng-chunyan-miao',
    region: 'singapore',
    university: 'Nanyang Technological University',
    programmeKey: 'p_singapore_88svtd',
    name: 'Chunyan Miao',
    title: "President's Chair Professor in Computer Science",
    researchAreas: ['人本 AI', '多智能体系统', 'AI 健康与养老', 'AI 教育'],
    recentWork: '南洋理工计算机学院教授，研究人本 AI、多智能体系统及其在健康、养老与教育中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://dr.ntu.edu.sg/entities/person/Miao-Chun-Yan',
    contactNote: 'NTU MEng (by Research) 需先联系导师确认课题与名额；个人页未列硕士招生状态，需邮件确认。',
  }),
  mastersSupervisor({
    id: 'sit-meng-daniel-wang',
    region: 'singapore',
    university: '新加坡理工大学',
    programmeKey: 'p_singapore_hf85c8',
    name: 'Daniel Zhengkui Wang',
    title: 'Associate Professor; Co-Director, SIT x NVIDIA AI Centre',
    researchAreas: ['Agentic AI', '生成式 AI', '多模态 AI', '企业 AI', 'LLM 与 RAG'],
    recentWork: 'SIT 副教授、SIT x NVIDIA AI Centre 联合主任、Data Science & AI Lab 主任；研究智能体、生成式与多模态 AI 的企业落地。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.singaporetech.edu.sg/directory/faculty/daniel-zhengkui-wang',
    contactNote: '个人页明确有多个硕士/博士名额；SIT MEng 还必须由合作企业提供并资助研究项目，先邮件确认企业项目与导师匹配。',
  }),
  mastersSupervisor({
    id: 'sit-meng-xiaorong-li',
    region: 'singapore',
    university: '新加坡理工大学',
    programmeKey: 'p_singapore_hf85c8',
    name: 'Li Xiaorong',
    title: 'Assistant Professor, Infocomm Technology Cluster',
    researchAreas: ['大数据与分析', '人工智能/机器学习', '并行与分布式计算', '云计算', '高性能计算'],
    recentWork: 'SIT 信息通信技术集群助理教授，研究大数据分析、AI/ML 与云环境下的并行调度。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.singaporetech.edu.sg/directory/faculty/li-xiaorong',
    contactNote: 'SIT MEng 需企业合作研究项目；个人页未列硕士名额，申请前需邮件确认。',
  }),
  mastersSupervisor({
    id: 'sit-meng-zhengchen-zhang',
    region: 'singapore',
    university: '新加坡理工大学',
    programmeKey: 'p_singapore_hf85c8',
    name: 'Zhengchen Zhang',
    title: 'Associate Professor, Infocomm Technology Cluster',
    researchAreas: ['语音合成', '数字人', '自然语言处理'],
    recentWork: 'SIT 副教授，研究语音合成、数字人与自然语言处理，曾在 A*STAR 与 JD AI Research 工作。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.singaporetech.edu.sg/directory/faculty/zhengchen-zhang',
    contactNote: 'SIT MEng 需企业合作研究项目；个人页未列硕士名额，申请前需邮件确认。',
  }),
];
