import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * QMUL Computer Science by Research MSc 的两位官方课程页学者，
 * 以及 Leeds 计算机博士的一位官方人员页学者。
 *
 * QMUL 课程页把两人列为该项目的研究方向代表，但个人页没有写当前研究硕士名额；
 * Leeds 的 Mark Walkley 个人页欢迎博士咨询，但同样没有写当前名额。
 * 因此三人都用 unknown，不冒充“在招”。
 */
function qmulResearchMscSupervisor(
  input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'verifiedOn' | 'isDemo' | 'status'>,
): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'masters',
    region: 'uk',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

function leedsPhdSupervisor(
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

export const researchAdmissionsSupervisors18: AdmissionsSupervisor[] = [
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-jeremy-gow',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Jeremy Gow',
    title: 'Lecturer',
    researchAreas: ['计算游戏设计', '游戏 AI', '计算创意', '程序化内容生成', '人机交互'],
    recentWork:
      'QMUL 电子工程与计算机科学学院讲师，研究计算游戏设计、游戏 AI 与计算创意，并讲授相关课程。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/gowjeremy.html',
    contactNote:
      'QMUL 官方课程页把他列为该研究硕士研究方向的代表学者；个人页未写当前研究硕士名额，申请前需邮件确认。',
  }),
  qmulResearchMscSupervisor({
    id: 'qmul-cs-research-ioannis-patras',
    university: 'Queen Mary University of London',
    programmeKey: 'p_uk_1jv5svy',
    name: 'Ioannis Patras',
    title: 'Professor of Computer Vision and Human Sensing',
    researchAreas: ['计算机视觉', '人体行为分析', '情感与认知状态识别', '视频理解', '生理信号'],
    recentWork:
      'QMUL 计算机视觉与人体感知教授，研究从图像、视频和生理信号中分析人体行为、情感与认知状态。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.qmul.ac.uk/eecs/people/profiles/patrasioannis.html',
    contactNote:
      'QMUL 官方课程页把他列为计算机视觉方向代表学者；个人页未写当前研究硕士名额，申请前需邮件确认。',
  }),
  leedsPhdSupervisor({
    id: 'leeds-cs-mark-walkley',
    university: 'University of Leeds',
    programmeKey: 'p_uk_1uas2u7',
    name: 'Mark Walkley',
    title: 'Lecturer',
    researchAreas: ['计算建模', '有限元方法', '时间积分', '网格生成', '并行计算'],
    recentWork:
      'Leeds 计算机科学讲师，研究非线性色散水波等计算建模问题，以及有限元、网格生成和并行计算方法。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://eps.leeds.ac.uk/computing/staff/189/dr_mark_walkley',
    contactNote:
      '个人页写有欢迎有意申请者咨询博士研究，但未标注当前名额；申请前需邮件确认是否接收。',
  }),
];
