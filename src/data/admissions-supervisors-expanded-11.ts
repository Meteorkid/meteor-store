import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

function phdSupervisor(input: Omit<AdmissionsSupervisor, 'kind' | 'verifiedOn' | 'isDemo' | 'status'>): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

/** 剑桥 PhD Computer Science 方向导师，均可在计算机系官网个人页核验。 */
export const researchAdmissionsSupervisors11: AdmissionsSupervisor[] = [
  phdSupervisor({
    id: 'cambridge-cs-phd-andreas-vlachos',
    region: 'uk',
    university: 'University of Cambridge',
    programmeKey: 'p_uk_12g7b79',
    name: 'Andreas Vlachos',
    title: 'Professor of Natural Language Processing and Machine Learning',
    researchAreas: ['自然语言处理', '事实核查', '虚假信息', '文本摘要', '对话系统'],
    recentWork: '剑桥计算机系 NLP 与机器学习教授，研究事实核查、虚假信息检测、摘要、对话与语言模型评估。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cst.cam.ac.uk/people/av308',
    contactNote: '博士申请走 Cambridge Computer Science PhD；需先与导师讨论研究计划并取得列名同意，个人页未列固定招生状态。',
  }),
  phdSupervisor({
    id: 'cambridge-cs-phd-tobias-grosser',
    region: 'uk',
    university: 'University of Cambridge',
    programmeKey: 'p_uk_12g7b79',
    name: 'Tobias Grosser',
    title: 'Associate Professor in Compiler Design',
    researchAreas: ['编译器', '程序语言设计', '高性能计算', '程序优化', '异构计算'],
    recentWork: '剑桥计算机系编译器设计副教授，研究编译优化、程序语言与高性能/异构计算，关注编译器在能效与气候计算中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cst.cam.ac.uk/people/tcg40',
    contactNote: '博士申请走 Cambridge Computer Science PhD；需先与导师讨论研究计划并取得列名同意，个人页未列固定招生状态。',
  }),
];
