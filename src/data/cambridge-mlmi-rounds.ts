import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-09';

export const cambridgeMlmiRounds: MastersRoundInput[] = [
  {
    id: 'cambridge-mlmi-2027-final',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University of Cambridge',
      programme: 'MPhil in Machine Learning and Machine Intelligence',
      subject: '机器学习与机器智能',
      studyType: 'taught',
      studyMode: '全日制 11 个月',
      intakeLabel: '2027/28 学年（Michaelmas 2027）',
      applicantGroup: '2027 年 10 月入学申请者',
      roundName: '最终申请截止',
      eventType: 'application',
      opensOn: '2026-09-09',
      openingNote: '剑桥官方课程页明确 2026-09-09 开放 2027 申请。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-08',
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '2026-12-08（已截止）',
      rolling: false,
      mayCloseEarly: true,
      officialUrl: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmsl',
      sourceNote: '剑桥 MLMI 2027 官方课程页：2026-09-09 开放，2026-12-08 截止，2027-10-01 开学；当前页面标记 Closed。课程资助截止同为 2026-12-08，Gates Cambridge 美国轮 2026-10-14。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
