import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * Edinburgh School of Informatics 四个 PhD pathway 的导师。
 *
 * 只收录 Edinburgh Research Explorer 个人页可确认职称、研究兴趣和
 * Accepting PhD Students 状态的教师；未写招生状态的标 unknown。
 */
function edinburghSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    university: 'The University of Edinburgh',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors12: AdmissionsSupervisor[] = [
  edinburghSupervisor({
    id: 'edinburgh-informatics-michael-rovatsos',
    programmeKey: 'p_uk_1gcg56z',
    name: 'Michael Rovatsos',
    title: 'Personal Chair of Artificial Intelligence',
    researchAreas: ['多智能体系统', '社会计算', '集体智能', '人机友好 AI'],
    recentWork:
      'Edinburgh 人工智能教授、Bayes Centre 主任；研究人工与人类智能体协作/竞争的多智能体系统，结合知识表示、博弈论与机器学习。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.research.ed.ac.uk/en/persons/michael-rovatsos',
    contactNote:
      'Research Explorer 标注 Accepting PhD Students；申请走 Edinburgh Informatics AIAI PhD，需先确定导师与研究方向。',
  }),
  edinburghSupervisor({
    id: 'edinburgh-informatics-boris-grot',
    programmeKey: 'p_uk_hwl1ex',
    name: 'Boris Grot',
    title: 'Personal Chair of Computer Systems and Architecture',
    researchAreas: ['计算机体系结构', '内存系统', '互连网络', '数据中心与无服务器计算'],
    recentWork:
      'Edinburgh 计算机系统与体系结构讲席教授，研究内存系统、互连网络、大规模数据处理架构、服务器与数据中心。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.research.ed.ac.uk/en/persons/boris-grot',
    contactNote:
      'Research Explorer 标注 Accepting PhD Students；申请走 Edinburgh Informatics ICSA PhD。',
  }),
  edinburghSupervisor({
    id: 'edinburgh-informatics-amos-storkey',
    programmeKey: 'p_uk_inx4ge',
    name: 'Amos Storkey',
    title: 'Personal Chair of Machine Learning & Artificial Intelligence',
    researchAreas: ['机器学习', '概率模型', '表示学习', 'AI 可靠性'],
    recentWork:
      'Edinburgh 机器学习与人工智能讲席教授，研究概率机器学习、表示学习与 AI 系统可靠性。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.research.ed.ac.uk/en/persons/amos-storkey',
    contactNote:
      'Research Explorer 个人页未明确写 2027 名额；申请走 Edinburgh Informatics IML PhD，需先邮件确认。',
  }),
  edinburghSupervisor({
    id: 'edinburgh-informatics-jane-hillston',
    programmeKey: 'p_uk_1jus8ui',
    name: 'Jane Hillston',
    title: 'Professor of Quantitative Modelling',
    researchAreas: ['定量建模', '随机过程代数', '性能建模', '系统生物学'],
    recentWork:
      'Edinburgh 定量建模教授，研究 PEPA 随机过程代数、计算机与通信系统性能建模，以及系统生物学中的随机模型。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.research.ed.ac.uk/en/persons/jane-hillston',
    contactNote:
      'Research Explorer 标注 Accepting PhD Students；申请走 Edinburgh Informatics LFCS PhD。',
  }),
];
