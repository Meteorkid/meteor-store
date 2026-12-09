import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-09';

/**
 * Exeter / Liverpool 计算机 PhD 的导师。
 *
 * Huma Samin 与 Xiaowei Huang 的官方页明确欢迎 PhD 申请，用 accepting。
 * Geyong Min 与 Vitaliy Kurlin 的页面只列研究方向和成果，没有当前名额声明，用 unknown。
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

export const researchAdmissionsSupervisors17: AdmissionsSupervisor[] = [
  ukSupervisor({
    id: 'exeter-cs-huma-samin',
    university: 'University of Exeter',
    programmeKey: 'p_uk_1wulvji',
    name: 'Huma Samin',
    title: 'Lecturer in Computer Science',
    researchAreas: ['强化学习', '决策制定', '需求工程', '人本计算', '自主智能体', '数字健康'],
    recentWork:
      'Exeter 计算机科学讲师，研究自主智能体中的决策、合作与需求工程，并开展数字健康与人本 AI 应用。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://experts.exeter.ac.uk/43473-huma-samin/about',
    contactNote:
      '官方页明确写明正在招收 fully-funded PhD，并列出自费研究项目机会；可联系确认具体课题。',
  }),
  ukSupervisor({
    id: 'exeter-cs-geyong-min',
    university: 'University of Exeter',
    programmeKey: 'p_uk_1wulvji',
    name: 'Geyong Min',
    title: 'Professor and Director of HPCN Research Group',
    researchAreas: ['高性能计算与网络', '下一代互联网', '云计算', '大数据', '分析建模'],
    recentWork:
      'Exeter 高性能计算与网络研究组主任，研究下一代互联网、云计算、大数据与分析建模。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://experts.exeter.ac.uk/23192-geyong-min',
    contactNote:
      '官方页列明 HPCN 研究方向与成果，但未标注当前 PhD 名额；申请前需邮件确认是否接收。',
  }),
  ukSupervisor({
    id: 'liverpool-cs-xiaowei-huang',
    university: 'University of Liverpool',
    programmeKey: 'p_uk_18rrz92',
    name: 'Xiaowei Huang',
    title: 'Professor of Computer Science',
    researchAreas: ['可信 AI', 'AI 形式化验证', '可解释 AI', 'AI 安全', '机器学习', '机器人'],
    recentWork:
      'Liverpool 可信自主信息物理系统实验室负责人，研究 AI 验证、可解释性、安全性与机器人。',
    acceptingStatus: 'accepting',
    officialUrl: 'https://www.liverpool.ac.uk/people/xiaowei-huang',
    contactNote:
      '官方人员页明确写“欢迎对研究有热情的 prospective PhD students 联系”，可直接邮件询问课题。',
  }),
  ukSupervisor({
    id: 'liverpool-cs-vitaliy-kurlin',
    university: 'University of Liverpool',
    programmeKey: 'p_uk_18rrz92',
    name: 'Vitaliy Kurlin',
    title: 'Professor',
    researchAreas: ['几何数据科学', '拓扑数据分析', '晶体学', '材料化学', '结构生物学'],
    recentWork:
      'Liverpool 数据科学理论与应用组负责人，研究几何与拓扑数据分析在晶体学、材料化学和结构生物学中的应用。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.liverpool.ac.uk/people/vitaliy-kurlin',
    contactNote:
      '官方人员页与个人研究组页列明几何数据科学方向，但未标注当前 PhD 名额；申请前需邮件确认。',
  }),
];
