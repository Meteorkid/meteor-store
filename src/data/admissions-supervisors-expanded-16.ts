import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * Birmingham / York 计算机 PhD 的导师。
 *
 * Birmingham 三位在官方 Research Portal 明确标注 Accepting PhD Students，用 accepting。
 * York 的系内人员页只列研究兴趣与联系方式，没有“是否接收博士生”的状态，不能替学校
 * 保证名额，因此两位都用 unknown，并在 contactNote 提醒先邮件确认。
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

export const researchAdmissionsSupervisors16: AdmissionsSupervisor[] = [
  ukSupervisor({
    id: 'birmingham-cs-paolo-missier',
    university: 'University of Birmingham',
    programmeKey: 'p_uk_qhsx82',
    name: 'Paolo Missier',
    title: 'Professor of Computer and Data Science',
    researchAreas: ['数据溯源', 'Data-Centric AI', '健康数据科学', '数据工程', '科学工作流'],
    recentWork:
      'Birmingham 计算机与数据科学教授、跨学科数据科学与 AI 研究所主任，研究数据溯源、可问责数据科学和健康数据平台。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://research.birmingham.ac.uk/en/persons/paolo-missier',
    contactNote:
      'Birmingham Research Portal 明确标注 Accepting PhD Students；方向含数据溯源、Data-Centric AI 与健康数据科学。',
  }),
  ukSupervisor({
    id: 'birmingham-cs-rajesh-chitnis',
    university: 'University of Birmingham',
    programmeKey: 'p_uk_qhsx82',
    name: 'Rajesh Chitnis',
    title: 'Associate Professor',
    researchAreas: ['固定参数算法', '图算法', '流式算法', '细粒度复杂度', '近似算法'],
    recentWork:
      'Birmingham 计算机科学副教授，研究固定参数可解性、图算法、流式算法与细粒度复杂度。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://research.birmingham.ac.uk/en/persons/rajesh-chitnis',
    contactNote:
      'Birmingham Research Portal 明确标注 Accepting PhD Students；列出的 PhD 方向为流式算法、图算法与复杂度、FPT 算法。',
  }),
  ukSupervisor({
    id: 'birmingham-cs-shan-he',
    university: 'University of Birmingham',
    programmeKey: 'p_uk_qhsx82',
    name: 'Shan He',
    title: 'Associate Professor',
    researchAreas: ['计算生物学', '计算智能', '优化', '数据挖掘', '基于智能体的建模'],
    recentWork:
      'Birmingham 计算机科学副教授，研究计算生物学与计算智能，应用覆盖蛋白质组学、代谢组学和网络推断。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://research.birmingham.ac.uk/en/persons/shan-he',
    contactNote:
      'Birmingham Research Portal 明确标注 Accepting PhD Students，并写明正在寻找计算生物学与计算智能方向的博士生。',
  }),
  ukSupervisor({
    id: 'york-cs-richard-wilson',
    university: 'University of York',
    programmeKey: 'p_uk_1t26yf',
    name: 'Richard Wilson',
    title: 'Professor of Pattern Analysis',
    researchAreas: ['机器学习', '计算机视觉', '图与网络模式识别', '模式分析'],
    recentWork:
      'York 模式分析教授、AI 研究组负责人，研究机器学习、计算机视觉以及图与网络的模式识别。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cs.york.ac.uk/people/?group=Academic%20and%20Teaching%20Staff&username=wilson',
    contactNote:
      'York 系内人员页列明研究方向与联系方式，但未标注当前 PhD 名额；申请前需先邮件确认是否接收。',
  }),
  ukSupervisor({
    id: 'york-cs-steven-xiaotian-dai',
    university: 'University of York',
    programmeKey: 'p_uk_1t26yf',
    name: 'Steven Xiaotian Dai',
    title: 'Senior Lecturer',
    researchAreas: ['实时系统', '多核任务调度', '时序分析', '信息物理系统', '数字孪生'],
    recentWork:
      'York 实时与分布式系统组高级讲师，研究多核时序分析、任务调度、自主与信息物理系统的时间保障。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cs.york.ac.uk/people/?group=Academic%20and%20Teaching%20Staff&username=xiaotian',
    contactNote:
      'York 系内人员页列明实时系统方向与联系方式，但未标注当前 PhD 名额；申请前需先邮件确认是否接收。',
  }),
];
