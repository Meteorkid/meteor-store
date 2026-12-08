import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';
const OXFORD_MPhil_ECON_KEY = 'p_uk_ad63em';
const CAMBRIDGE_MPhil_ECON_KEY = 'p_uk_mru4uy';

/**
 * 第八批导师：牛津、剑桥经济学 MPhil 的研究型导师。
 *
 * 只收录院系官网个人页能核到职称与研究方向的在任教师。
 * 个人页没有写“保证接收硕士生/提供资助”，acceptingStatus 一律保持 unknown，
 * 不把“在任”误写成“有名额”。
 */
function oxfordEconomicsSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'programmeKey' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'masters',
    region: 'uk',
    university: 'University of Oxford',
    programmeKey: OXFORD_MPhil_ECON_KEY,
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

function cambridgeEconomicsSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'programmeKey' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'masters',
    region: 'uk',
    university: 'University of Cambridge',
    programmeKey: CAMBRIDGE_MPhil_ECON_KEY,
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors8: AdmissionsSupervisor[] = [
  oxfordEconomicsSupervisor({
    id: 'oxford-mphil-econ-johannes-abeler',
    name: 'Johannes Abeler',
    title: 'Professor of Economics; Head of Department',
    researchAreas: ['行为经济学', '公共经济学', '诚信与复杂性问题', '公平与可替代性'],
    recentWork: '牛津经济系教授、系主任，主要讲授行为经济学与公共经济学；研究关注诚信、复杂性、失望、公平与可替代性的经济影响。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/johannes-abeler',
    contactNote: '个人页未列 2027/28 MPhil 名额或资助安排；申请前需向经济系研究生招生与导师本人确认。',
  }),
  oxfordEconomicsSupervisor({
    id: 'oxford-mphil-econ-margaret-meyer',
    name: 'Margaret Meyer',
    title: 'Official Fellow in Economics, Nuffield College',
    researchAreas: ['组织经济学', '激励与契约', '信息传递', '产业组织'],
    recentWork: '牛津大学 Nuffield College 经济学 Official Fellow，当前研究组织经济学、激励与契约、信息传递和产业组织。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/margaret-meyer',
    contactNote: '个人页未列硕士接收状态；MPhil 申请先走经济系统一招生，研究指导需另行与导师确认。',
  }),
  oxfordEconomicsSupervisor({
    id: 'oxford-mphil-econ-maximilian-kasy',
    name: 'Maximilian Kasy',
    title: 'Professor of Economics',
    researchAreas: ['机器学习理论', '算法决策的社会影响', '发表偏差与预分析计划', '自适应实验设计', '劳动、技术与不平等'],
    recentWork: '牛津经济系教授，研究机器学习理论、算法决策的社会影响、发表偏差与统计学社会过程、自适应实验设计，以及劳动、技术和不平等。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/maximilian-kasy',
    contactNote: '个人页未列硕士名额；研究方向适合计量、机器学习与政策评估，申请前需邮件确认 2027/28 指导安排。',
  }),
  oxfordEconomicsSupervisor({
    id: 'oxford-mphil-econ-stefan-dercon',
    name: 'Stefan Dercon',
    title: 'Professor of Economic Policy',
    researchAreas: ['发展经济学', '贫困与脆弱性', '市场与政府失灵', '政策评估', '非洲经济'],
    recentWork: '牛津经济系与 Blavatnik School of Government 经济政策教授、非洲经济研究中心主任，研究贫困、市场与政府失灵及循证政策，曾任英国国际发展部首席经济学家。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/stefan-dercon',
    contactNote: '个人页未列 MPhil 名额；研究指导需通过经济系统一招生后与导师及非洲经济研究中心确认。',
  }),
  cambridgeEconomicsSupervisor({
    id: 'cambridge-mphil-econ-christopher-rauh',
    name: 'Christopher Rauh',
    title: 'Professor of Economics and Data Science',
    researchAreas: ['劳动经济学', '政治经济学', '教育经济学', '不平等'],
    recentWork: '剑桥经济系经济学与数据科学教授，研究劳动经济学、政治经济学、教育经济学与不平等，并参与 COVID-19 经济影响研究。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.econ.cam.ac.uk/people/academic/christopher-rauh',
    contactNote: '个人页未列 MPhil 名额；申请前需向经济系确认其 2027/28 是否接收 MPhil 学生。',
  }),
  cambridgeEconomicsSupervisor({
    id: 'cambridge-mphil-econ-chryssi-giannitsarou',
    name: 'Chryssi Giannitsarou',
    title: 'Professor of Macroeconomics and Finance',
    researchAreas: ['宏观经济学', '金融经济学', '货币政策'],
    recentWork: '剑桥经济系宏观经济学与金融学教授，CEPR 研究员、宏观经济学中心成员，研究宏观经济学、金融与货币政策。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.econ.cam.ac.uk/people/academic/chryssi-giannitsarou',
    contactNote: '个人页未列硕士接收状态；MPhil 申请走经济系统一流程，指导安排需提前邮件确认。',
  }),
  cambridgeEconomicsSupervisor({
    id: 'cambridge-mphil-econ-sanjeev-goyal',
    name: 'Sanjeev Goyal',
    title: 'Arthur C. Pigou Professor of Economics; Director of PhD Programme',
    researchAreas: ['经济网络', '博弈论', '实验经济学', '数字经济', '信任与合作'],
    recentWork: '剑桥 Arthur C. Pigou 经济学教授、博士项目主任，以经济网络研究著称，结合理论模型、实验室实验与观测数据研究网络形成、信任、合作与市场结构。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.econ.cam.ac.uk/people/academic/sanjeev-goyal',
    contactNote: '个人页显示其负责博士项目，但未说明 MPhil 名额；申请前需向经济系确认其是否指导 MPhil。',
  }),
];
