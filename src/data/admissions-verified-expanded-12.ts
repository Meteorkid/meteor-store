import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-07';

/**
 * Oxford DPhil in Computer Science（2027/28）。
 *
 * 这是博士目录里最后一个缺 P1 的项目。只录官方课程页当前明确写出的
 * 2027/28 入学要求、学费和两轮截止；不把美国 GPA 门槛扩展成所有申请者的
 * 统一硬门槛，也不把 2026/27 的旧学费带过来。
 */
export const expandedAdmissionsProgrammes12: AdmissionsProgramme[] = [
  {
    key: 'p_uk_1o0qjz2',
    kind: 'phd',
    region: 'uk',
    university: 'University of Oxford',
    programme: 'DPhil in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年',
    durationMonths: 48,
    tuitionText: '2027/28：Home £10,940/年；Overseas £36,260/年，按年调整',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 7, note: '学术类总分 7.0，单项不低于 6.5；成绩须在课程开始前两年内' },
        { test: 'toefl', minimum: 100, note: '听力 22 / 阅读 24 / 口语 25 / 写作 24；2026-01-21 起新版 TOEFL 暂不接受，直至校方完成复核' },
      ],
      requiredBackground: ['计算机科学；依研究方向也接受数学、工程、物理等相关本科背景'],
      prerequisites: [],
      manualHardRequirements: [
        '四年制本科一等或强二等一荣誉学位（相关专业）；或三年制本科荣誉学位 + 相关硕士 merit/distinction',
        '美国本科申请者通常需总体 GPA 3.5/4.0；不要求 GRE 或 GMAT',
        '需在申请中填写至少 1 位、最多 2 位拟申请导师；注册 3 位推荐人，至少 2 位学术推荐',
        '研究计划或研究兴趣陈述最多 1,000 词；CV 与官方成绩单必需',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027/28 计划招生约 55 人；近三年平均每年约 548 份申请',
        '2027-10-10 开学；全日制通常 3–4 年',
        '2026-12-02 12:00 UK 时间为 Oxford 奖学金考虑截止；2027-03-02 12:00 UK 时间为预计最终申请截止',
        '最终截止后若仍有名额，项目可能继续开放或重新开放；面试可能线下或线上',
        '申请费 £20；不要求 GRE/GMAT',
      ],
      sourceUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-computer-science',
      sourceNote:
        '2026-12-07 核对 Oxford DPhil in Computer Science 2027-28 官方课程页：2027-10-10 开学、3–4 年、约 55 个名额；学位门槛为四年制一等/强二等一，或三年制本科+硕士 merit/distinction；美国本科 GPA 3.5/4.0；IELTS 7.0（单项 6.5）或 TOEFL 100（L22/R24/S25/W24），2026-01-21 起新版 TOEFL 暂不接受；两轮截止为 2026-12-02 与 2027-03-02 英国时间中午；2027/28 学费 Home £10,940、Overseas £36,260。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-computer-science',
    sourceNote: '项目级要求、学费与轮次均来自 Oxford 官方课程页；P1 只记录官网当前 2027/28 页面，不使用旧入学年数据。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
