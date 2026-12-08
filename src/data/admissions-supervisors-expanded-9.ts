import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';
const LSE_ECON_PHD_KEY = 'p_uk_1jt2009';

/**
 * 第九批导师：LSE MRes/PhD Economics。
 *
 * 只收录 LSE 官网个人页能核到职称与 Expertise 的 Economic Department 教师。
 * 个人页没有写 2028/29 博士名额，acceptingStatus 保持 unknown。
 */
function lseEconomicsSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'programmeKey' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    university: 'London School of Economics and Political Science',
    programmeKey: LSE_ECON_PHD_KEY,
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors9: AdmissionsSupervisor[] = [
  lseEconomicsSupervisor({
    id: 'lse-phd-econ-francesco-caselli',
    name: 'Francesco Caselli',
    title: 'Norman Sosnow Professor of Economics',
    researchAreas: ['发展经济学', '经济与政治', '经济增长', '宏观经济学'],
    recentWork: 'LSE 经济系 Norman Sosnow 经济学教授，官网研究领域为发展经济学、经济与政治、经济增长和宏观经济学。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.lse.ac.uk/people/francesco-caselli',
    contactNote: '个人页未列 2028/29 博士名额；LSE 博士申请先走 MRes/PhD Economics 项目，入学后再确定主导师。',
  }),
  lseEconomicsSupervisor({
    id: 'lse-phd-econ-maitreesh-ghatak',
    name: 'Maitreesh Ghatak',
    title: 'Professor of Economics',
    researchAreas: ['发展经济学', '公共经济学', '组织经济学'],
    recentWork: 'LSE 经济系教授，官网研究领域为发展经济学、公共经济学与组织经济学，并教授发展经济学研究课程。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.lse.ac.uk/people/maitreesh-ghatak',
    contactNote: '个人页未列博士名额；申请前需向经济系确认其 2028/29 是否接收 MRes/PhD 学生。',
  }),
  lseEconomicsSupervisor({
    id: 'lse-phd-econ-silvana-tenreyro',
    name: 'Silvana Tenreyro',
    title: 'Professor of Economics',
    researchAreas: ['宏观经济学', '货币经济学', '国际经济学', '经济增长'],
    recentWork: 'LSE 经济系教授，官网研究领域为宏观经济学、货币经济学、国际经济学与增长。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.lse.ac.uk/people/silvana-tenreyro',
    contactNote: '个人页未列博士名额；申请前需向经济系确认其 2028/29 指导安排与资助情况。',
  }),
  lseEconomicsSupervisor({
    id: 'lse-phd-econ-robin-burgess',
    name: 'Robin Burgess',
    title: 'Professor of Economics; Director of the International Growth Centre',
    researchAreas: ['发展经济学', '环境经济学', '政治经济学', '公共经济学', '劳动经济学'],
    recentWork: 'LSE 经济系教授、国际增长中心（IGC）主任，官网研究领域覆盖发展、环境、政治经济、公共与劳动经济学。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.lse.ac.uk/people/robin-burgess',
    contactNote: '个人页未列博士名额；申请前需向经济系与 IGC 确认其 2028/29 是否接收博士生。',
  }),
];
