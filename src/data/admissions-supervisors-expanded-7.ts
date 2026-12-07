import type { AdmissionsSupervisor } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-07';
const OXFORD_DPHIL_KEY = 'p_uk_1o0qjz2';

/**
 * Oxford DPhil in Computer Science 新增的一位在任导师。
 *
 * Michael Wooldridge 已在 expanded-2 中存在，Yarin Gal 在 expanded-4 中
 * 已存在；本轮只把他们的 programmeKey 指向 Oxford DPhil，这里新增
 * Niki Trigoni，避免重复记录。个人页没有写“保证有名额/资助”，
 * 因此 acceptingStatus 保持 unknown。
 */
function oxfordSupervisor(input: Omit<AdmissionsSupervisor, 'kind' | 'region' | 'university' | 'programmeKey' | 'verifiedOn' | 'isDemo' | 'status'>): AdmissionsSupervisor {
  return {
    ...input,
    kind: 'phd',
    region: 'uk',
    university: 'University of Oxford',
    programmeKey: OXFORD_DPHIL_KEY,
    verifiedOn: VERIFIED_ON,
    isDemo: false,
    status: 'published',
  };
}

export const researchAdmissionsSupervisors7: AdmissionsSupervisor[] = [
  oxfordSupervisor({
    id: 'oxford-cs-phd-niki-trigoni',
    name: 'Niki Trigoni',
    title: 'Professor of Computer Science',
    researchAreas: ['智能传感器系统', '室内定位', '移动健康', '环境监测', '边缘 AI'],
    recentWork: '牛津计算机系教授，研究智能自主传感器系统，应用涵盖定位、医疗健康、环境监测与智慧城市。',
    acceptingStatus: 'unknown',
    officialUrl: 'https://www.cs.ox.ac.uk/people/niki.trigoni/',
    contactNote: '个人页明确欢迎有意申请 DPhil 的学生联系；具体名额、资助与研究方向需邮件确认。',
  }),
];
