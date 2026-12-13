import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

/**
 * 澳大利亚研究型硕士补强批次 5。
 *
 * UNSW 的 MPhil 是 2645 Engineering 项目下的 Computer Science and Engineering
 * 研究方向（COMPFR），不是独立的“MPhil in Computer Science”课程。
 * 学费按官网 2027 Research 费率表的 A$1,350/UOC × 标准 48 UOC/年折算，
 * 不把授课型费率或旧年份数字套进来。
 */
export const expandedAdmissionsProgrammes49: AdmissionsProgramme[] = [
  {
    key: 'p_australia_1b7fksz',
    kind: 'masters',
    region: 'australia',
    university: 'UNSW Sydney',
    programme: 'Master of Philosophy (Engineering)',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 1.5–2 年',
    durationMonths: 24,
    tuitionText: '2027 国际生约 A$64,800/年（A$1,350/UOC × 48 UOC）',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '单项不低于 6.0（UNSW Engineering 研究型标准）' },
      ],
      requiredBackground: [
        '相关学科荣誉学士学位，或经 Faculty Higher Degree Committee 认定的同等学历',
        '申请前需先联系潜在导师，确认研究方向与 supervision 可行性',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '必须先联系潜在导师，确认其可指导拟研究课题',
        '完成 72 UOC：含 18 UOC coursework 与研究报告/论文',
        '英语 IELTS 6.5（单项 6.0）或 UNSW 认可的同等成绩',
      ],
      experience: '',
      portfolio: '',
      other: [
        '项目代码 2645 Engineering，研究方向 COMPFR Computer Science and Engineering',
        '2027 国际生研究型费率 A$1,350/UOC；按标准 48 UOC/年折算约 A$64,800/年',
        '四个入学季：Summer Term、Term 1、Term 2、Term 3',
        'CRICOS 092961M；奖学金有独立轮次与截止日期',
      ],
      sourceUrl: 'https://www.handbook.unsw.edu.au/research/programs/2027/2645',
      sourceNote:
        '2026-12-13 复核 UNSW 2027 Handbook：2645 Engineering（MPhil）为 72 UOC 研究型项目，典型时长 1.7 年、官方研究方向页写 1.5–2 年；Computer Science and Engineering 为 COMPFR 研究方向；入学要求为相关荣誉学士或 Faculty HDC 认定的同等学历，申请前需联系导师；英语按 UNSW Engineering 研究型标准 IELTS 6.5（单项 6.0）。学费按 UNSW 官方 2027 International Tuition Fees 的 Research / Engineering / COMP 费率 A$1,350/UOC、标准 48 UOC/年折算为约 A$64,800/年，未把授课型费率混入。',
      verifiedOn: '2026-12-13',
      isDemo: false,
    },
    officialUrl: 'https://www.handbook.unsw.edu.au/research/programs/2027/2645',
    sourceNote: '项目级要求来自 UNSW 2027 Handbook；学费按 UNSW 官方 2027 Research 费率表折算。',
    verifiedOn: '2026-12-13',
    isDemo: false,
  },
];
