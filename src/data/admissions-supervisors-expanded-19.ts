import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲第一批研究型导师：悉尼大学工程学博士、UNSW 计算机科学与工程博士。
 *
 * 只选官方人员页能确认当前学校、职称和研究方向的学者；
 * 个人页没有写“2027 有名额”的一律 unknown，不把“曾经带过博士”当成在招。
 */
function sydneyPhdSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'australia',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

function unswPhdSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'australia',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors19: AdmissionsSupervisor[] = [
  sydneyPhdSupervisor({
    id: 'sydney-engineering-luping-zhou',
    university: 'The University of Sydney',
    programmeKey: 'p_australia_z20wnz',
    name: 'Luping Zhou',
    title: 'Associate Professor',
    researchAreas: ['医学图像分析', '计算机视觉', '深度学习', '模式识别', '可信机器学习'],
    recentWork:
      '悉尼大学电气与计算机工程学院副教授，研究医学图像分析、计算机视觉与深度学习，聚焦阿尔茨海默病等疾病的影像标志物和智能影像报告。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://profiles.sydney.edu.au/luping.zhou',
    contactNote:
      '官方个人页“Availability”写有 Research supervision，并列出研究型学位指导经历；未写 2027 年具体名额，申请前需邮件确认。',
  }),
  sydneyPhdSupervisor({
    id: 'sydney-engineering-irena-koprinska',
    university: 'The University of Sydney',
    programmeKey: 'p_australia_z20wnz',
    name: 'Irena Koprinska',
    title: 'Professor',
    researchAreas: ['机器学习', '数据挖掘', '神经网络', '教育数据挖掘', '可再生能源预测'],
    recentWork:
      '悉尼大学计算机科学学院教授，研究机器学习、数据挖掘与神经网络，长期指导机器学习方向的博士与荣誉学生。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://profiles.sydney.edu.au/irena.koprinska',
    contactNote:
      '官方个人页明确写有 PhD and Master’s project opportunities，方向为机器学习、数据挖掘和神经网络；2027 年具体名额仍需邮件确认。',
  }),
  sydneyPhdSupervisor({
    id: 'sydney-engineering-athman-bouguettaya',
    university: 'The University of Sydney',
    programmeKey: 'p_australia_z20wnz',
    name: 'Athman Bouguettaya',
    title: 'Professor',
    researchAreas: ['物联网', '云与服务计算', '信任管理', '数据管理', '无人机服务'],
    recentWork:
      '悉尼大学计算机科学学院教授，研究物联网、云与服务计算的交叉方向，包括 IoT 信任框架、众包能源服务和无人机配送网络。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://profiles.sydney.edu.au/athman.bouguettaya',
    contactNote:
      '官方个人项目页写有“Up to two PhD scholarships will be available”，并给出邮件申请方式；名额与项目匹配需邮件确认。',
  }),
  unswPhdSupervisor({
    id: 'unsw-cse-haris-aziz',
    university: 'UNSW Sydney',
    programmeKey: 'p_australia_x3gwb4',
    name: 'Haris Aziz',
    title: 'Professor',
    researchAreas: ['人工智能', '计算社会选择', '算法博弈论', '公平分配', '市场设计'],
    recentWork:
      'UNSW 计算机科学与工程学院教授，领导 Algorithmic Decision Theory 组，研究 AI、算法博弈论与计算社会选择，曾任 UNSW AI Institute 创始主任。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://research.unsw.edu.au/people/professor-haris-aziz',
    contactNote:
      '官方研究页确认其当前职称、组别和研究方向；未写 2027 年博士名额，申请前需邮件确认。',
  }),
  unswPhdSupervisor({
    id: 'unsw-cse-mahbub-hassan',
    university: 'UNSW Sydney',
    programmeKey: 'p_australia_x3gwb4',
    name: 'Mahbub Hassan',
    title: 'Professor',
    researchAreas: ['移动与普适计算', '物联网', '无线网络', '能量采集', '可穿戴感知'],
    recentWork:
      'UNSW 计算机科学与工程学院教授，研究移动与普适计算、物联网、无线网络和能量采集传感系统。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://research.unsw.edu.au/people/professor-mahbub-hassan',
    contactNote:
      '官方研究页列出其研究监督关键词和方向；未写 2027 年具体名额，申请前需邮件确认。',
  }),
  unswPhdSupervisor({
    id: 'unsw-cse-wenjie-zhang',
    university: 'UNSW Sydney',
    programmeKey: 'p_australia_x3gwb4',
    name: 'Wenjie Zhang',
    title: 'Professor',
    researchAreas: ['数据库', '大数据管理', '数据中心 AI', '图数据处理', '机器学习'],
    recentWork:
      'UNSW 计算机科学与工程学院教授，Data and Knowledge Research Group 负责人，研究大规模数据管理、图数据处理和数据中心 AI。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://research.unsw.edu.au/people/professor-wenjie-zhang',
    contactNote:
      '官方研究页明确写有“Multiple PhD scholarships ... available”，并邀请发送 CV 联系；具体项目与 2027 名额以邮件确认。',
  }),
];
