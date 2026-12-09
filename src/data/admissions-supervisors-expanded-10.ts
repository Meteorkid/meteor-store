import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';
const OXFORD_DPHIL_ECON_KEY = 'p_uk_1s3437l';

/**
 * 第十批导师：牛津 DPhil in Economics。
 *
 * 与 MPhil 导师视图分开，避免把同一人错误合并到两个项目；
 * 个人页没有写 2027/28 DPhil 名额，接收状态保持 unknown。
 */
function oxfordDphilEconomicsSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'programmeKey' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    university: 'University of Oxford',
    programmeKey: OXFORD_DPHIL_ECON_KEY,
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors10: AdmissionsSupervisor[] = [
  oxfordDphilEconomicsSupervisor({
    id: 'oxford-dphil-econ-johannes-abeler',
    name: 'Johannes Abeler',
    title: 'Professor of Economics; Head of Department',
    researchAreas: ['行为经济学', '公共经济学', '诚信与复杂性问题', '公平与可替代性'],
    recentWork: '牛津经济系教授、系主任，主要讲授行为经济学与公共经济学；研究关注诚信、复杂性、失望、公平与可替代性的经济影响。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/johannes-abeler',
    contactNote: '个人页未列 2027/28 DPhil 名额；牛津 DPhil 申请先走经济系统一评审，建议提交前邮件确认指导方向。',
  }),
  oxfordDphilEconomicsSupervisor({
    id: 'oxford-dphil-econ-margaret-meyer',
    name: 'Margaret Meyer',
    title: 'Official Fellow in Economics, Nuffield College',
    researchAreas: ['组织经济学', '激励与契约', '信息传递', '产业组织'],
    recentWork: '牛津大学 Nuffield College 经济学 Official Fellow，当前研究组织经济学、激励与契约、信息传递和产业组织。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/margaret-meyer',
    contactNote: '个人页未列 DPhil 接收状态；申请前需向经济系确认其 2027/28 指导与资助安排。',
  }),
  oxfordDphilEconomicsSupervisor({
    id: 'oxford-dphil-econ-maximilian-kasy',
    name: 'Maximilian Kasy',
    title: 'Professor of Economics',
    researchAreas: ['机器学习理论', '算法决策的社会影响', '发表偏差与预分析计划', '自适应实验设计', '劳动、技术与不平等'],
    recentWork: '牛津经济系教授，研究机器学习理论、算法决策的社会影响、发表偏差与统计学社会过程、自适应实验设计，以及劳动、技术和不平等。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/maximilian-kasy',
    contactNote: '个人页未列 DPhil 名额；方向适合计量、机器学习与政策评估，申请前需邮件确认 2027/28 指导安排。',
  }),
  oxfordDphilEconomicsSupervisor({
    id: 'oxford-dphil-econ-stefan-dercon',
    name: 'Stefan Dercon',
    title: 'Professor of Economic Policy',
    researchAreas: ['发展经济学', '贫困与脆弱性', '市场与政府失灵', '政策评估', '非洲经济'],
    recentWork: '牛津经济系与 Blavatnik School of Government 经济政策教授、非洲经济研究中心主任，研究贫困、市场与政府失灵及循证政策，曾任英国国际发展部首席经济学家。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.economics.ox.ac.uk/people/stefan-dercon',
    contactNote: '个人页未列 DPhil 名额；研究指导需通过经济系统一招生后与导师及非洲经济研究中心确认。',
  }),
];
