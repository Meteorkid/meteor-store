import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * 澳洲第二批研究型导师：Adelaide University 与 ANU School of Computing。
 *
 * 只选官方人员页能确认当前学校、职称和研究方向的学者。
 * 个人页只写“eligible to supervise”或列出当前学生的，不当作 2027 有名额，
 * acceptingStatus 统一保守为 unknown；有明确“always looking for PhD students”的才标 accepting。
 */
function australiaPhdSupervisor(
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

export const researchAdmissionsSupervisors20: AdmissionsSupervisor[] = [
  australiaPhdSupervisor({
    id: 'adelaide-aiml-simon-lucey',
    university: 'Adelaide University',
    programmeKey: 'p_australia_1u3ldji',
    name: 'Simon Lucey',
    title: 'Professor',
    researchAreas: ['计算机视觉', '机器学习', '视觉感知', '隐式神经表示', '自动驾驶感知'],
    recentWork:
      'Adelaide University 人工智能教授、澳大利亚机器学习研究所（AIML）前所长，研究机器学习与视觉感知的基础方法，以及高效学习、视觉表示和自动驾驶感知。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://researchers.adelaide.edu.au/profile/simon.lucey',
    contactNote:
      '官方人员页写明 Eligible to supervise Masters and PhD as Principal Supervisor，并列出 2025–2026 年多项博士主导师记录；是否接收 2027 新生需邮件确认。',
  }),
  australiaPhdSupervisor({
    id: 'adelaide-aiml-minh-hoai-nguyen',
    university: 'Adelaide University',
    programmeKey: 'p_australia_1u3ldji',
    name: 'Minh Hoai Nguyen',
    title: 'Professor',
    researchAreas: ['计算机视觉', '机器学习', '视频理解', '图像处理', '动作质量评估'],
    recentWork:
      'Adelaide University 计算机视觉教授、AIML 成员，研究计算机视觉与机器学习，包括视频理解、细粒度动作计数、图像生成模型可靠性和医学图像分析。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://researchers.adelaide.edu.au/profile/minhhoai.nguyen',
    contactNote:
      '官方人员页写明 Eligible to supervise Masters and PhD as Principal Supervisor，并列出 2024–2026 年多项博士主导师记录；2027 名额需邮件确认。',
  }),
  australiaPhdSupervisor({
    id: 'adelaide-aiml-javen-shi',
    university: 'Adelaide University',
    programmeKey: 'p_australia_1u3ldji',
    name: 'Javen Qinfeng Shi',
    title: 'Professor',
    researchAreas: ['因果 AI', '机器学习', '计算机视觉', '概率图模型', '大语言模型'],
    recentWork:
      'Adelaide University 教授、Causal AI Group 创始主任、AIML 高级推理与学习主任，研究因果表示学习、因果发现及其在材料、健康、农业和语言模型中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://researchers.adelaide.edu.au/profile/javen.shi',
    contactNote:
      '官方人员页写明 Eligible to supervise Masters and PhD as Principal Supervisor，并列出 2026 年多项博士主导师记录；是否接收 2027 新生需邮件确认。',
  }),
  australiaPhdSupervisor({
    id: 'anu-computing-antony-hosking',
    university: 'Australian National University',
    programmeKey: 'p_australia_1pjbq44',
    name: 'Antony Hosking',
    title: 'Professor; Director, School of Computing',
    researchAreas: ['编程语言', '内存管理', '托管运行时', '软件系统', '软件保障'],
    recentWork:
      'ANU School of Computing 教授兼院长，ACM Distinguished Scientist，研究编程语言实现、垃圾回收、托管语言运行时、对象持久化与可信系统软件栈。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://comp.anu.edu.au/people/antony-hosking/',
    contactNote:
      'ANU 官方人员页确认其当前职称、研究兴趣和指导的博士生；ANU Research Profile 标注 Registered to supervise。未写 2027 具体名额，申请前需邮件确认。',
  }),
  australiaPhdSupervisor({
    id: 'anu-computing-lexing-xie',
    university: 'Australian National University',
    programmeKey: 'p_australia_1pjbq44',
    name: 'Lexing Xie',
    title: 'Professor',
    researchAreas: ['机器学习', '图数据', '多媒体知识图谱', '计算社会科学', '负责任 AI'],
    recentWork:
      'ANU School of Computing 教授，领导 Computational Media Lab 与 Integrated AI Network，研究大规模图数据上的机器学习、社交媒体注意力、多媒体知识图谱和人类价值对齐的 AI。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://comp.anu.edu.au/people/lexing-xie/',
    contactNote:
      'ANU 官方人员页列出其当前研究学生与 Data Science & Analytics / Intelligent Systems 组别；未写 2027 名额，申请前需邮件确认。',
  }),
  australiaPhdSupervisor({
    id: 'anu-computing-stephen-gould',
    university: 'Australian National University',
    programmeKey: 'p_australia_1pjbq44',
    name: 'Stephen Gould',
    title: 'Professor; ARC Future Fellow',
    researchAreas: ['计算机视觉', '机器人视觉', '深度学习', '结构化预测', '优化'],
    recentWork:
      'ANU School of Computing 教授、ARC Future Fellow，研究计算机与机器人视觉、深度学习、结构化预测和优化，聚焦图像与视频的几何和语义场景理解。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://comp.anu.edu.au/people/stephen-gould/',
    contactNote:
      'ANU 官方人员页明确写“I am always looking for motivated students who are interested in doing research with me”，并邀请校外学生先阅读 ANU 申请流程后联系；2027 具体名额仍以邮件确认为准。',
  }),
];
