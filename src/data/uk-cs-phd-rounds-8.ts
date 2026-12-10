import type { MastersRoundInput } from '@/lib/masters/types';

const VERIFIED_ON = '2026-12-10';

/**
 * Imperial 与 UCL 计算机博士的 2027/28 节点。
 *
 * Imperial 官方明确全年可申请，但国际生资助按四个评审轮截止；
 * UCL 官方课程页写明常规申请滚动受理，计算机系另给出 UCL-RES / UCL-ROS
 * 奖学金 2027-01-08 的申请与推荐信截止。两种日期分开记录，避免把
 * “奖学金截止”误当成“博士申请统一截止”。
 */
export const ukCsPhdRounds8: MastersRoundInput[] = [
  {
    id: 'imperial-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'Imperial College London',
      programme: 'Computing Research PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 5–6 年',
      intakeLabel: '2027/28 学年（2027 年 4 月或 10 月入学）',
      applicantGroup: '2027 年 4 月或 10 月入学的 Imperial Computing Research PhD 申请者',
      roundName: '全年申请（资助按轮次评审）',
      eventType: 'application',
      opensOn: null,
      openingNote:
        'Imperial 计算机系写明全年可提交申请；国际生如需要资助，应按 2026-10-01、2026-12-01、2027-02-01、2027-04-01 的评审轮次提交。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无统一申请截止；全年可申请，资助评审另按轮次截止',
      rolling: true,
      mayCloseEarly: false,
      officialUrl: 'https://www.imperial.ac.uk/computing/prospective-students/phd/',
      sourceNote:
        'Imperial Department of Computing 官方 PhD 页：全年可申请，2027 年 4 月/10 月入学的资助评审截止为 2026-10-01、2026-12-01、2027-02-01、2027-04-01；申请费为 0。此处只记录滚动申请，不把资助轮次伪装成统一截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'imperial-cs-phd-2027-funding-feb',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'Imperial College London',
      programme: 'Computing Research PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 5–6 年',
      intakeLabel: '2027/28 学年（2027 年 4 月或 10 月入学）',
      applicantGroup: '希望获得 Imperial 2027/28 博士资助的申请者',
      roundName: '2027/28 资助评审轮（2027-02-01）',
      eventType: 'scholarship',
      opensOn: null,
      openingNote:
        'Imperial 官方表列 2027 年 4 月/10 月入学的第三轮资助评审截止为 2027-02-01；2026-10-01 与 2026-12-01 两轮已过。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-02-01',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-02-01 截止（2027/28 资助评审轮；之后还有 2027-04-01 轮）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.imperial.ac.uk/computing/prospective-students/phd/',
      sourceNote:
        'Imperial Department of Computing 官方 PhD 页的 2027 年 4 月/10 月入学截止表：2027-02-01 为第三轮，录取与资助通知 2027-06-15；此前 2026-10-01、2026-12-01 已截止，之后 2027-04-01 为最后一轮。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'imperial-cs-phd-2027-funding-apr',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'Imperial College London',
      programme: 'Computing Research PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年；兼读 5–6 年',
      intakeLabel: '2027/28 学年（2027 年 4 月或 10 月入学）',
      applicantGroup: '希望获得 Imperial 2027/28 博士资助的申请者',
      roundName: '2027/28 资助评审轮（2027-04-01）',
      eventType: 'scholarship',
      opensOn: null,
      openingNote:
        'Imperial 官方表列 2027 年 4 月/10 月入学的最后一轮资助评审截止为 2027-04-01。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-04-01',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-04-01 截止（2027/28 最后一轮资助评审）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: 'https://www.imperial.ac.uk/computing/prospective-students/phd/',
      sourceNote:
        'Imperial Department of Computing 官方 PhD 页的 2027 年 4 月/10 月入学截止表：2027-04-01 为最后一轮，录取与资助通知 2027-07-15。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'ucl-cs-phd-2027-rolling',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University College London',
      programme: 'Computer Science (4 Year Programme) MPhil/PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年；兼读 5 年',
      intakeLabel: '2027/28 学年（开学日待 UCL 2027/28 课程页公布）',
      applicantGroup: '2027/28 入学的 UCL Computer Science MPhil/PhD 申请者',
      roundName: '常规滚动申请',
      eventType: 'application',
      opensOn: null,
      openingNote:
        'UCL 课程页写明博士申请按滚动方式受理，建议至少在拟入学日期前 3 个月提交；核对时 2027/28 课程页尚未替换 2026/27 版本。',
      openingState: 'open',
      deadlineStatus: 'unannounced',
      deadlineOn: null,
      deadlineAt: null,
      deadlineTimeZone: null,
      deadlineText: '无统一截止；滚动受理，建议至少提前 3 个月提交',
      rolling: true,
      mayCloseEarly: false,
      officialUrl:
        'https://www.ucl.ac.uk/prospective-students/graduate/research-degrees/computer-science-4-year-programme-mphil-phd',
      sourceNote:
        'UCL 官方 Computer Science (4 Year Programme) MPhil/PhD 课程页（核对时仍为 2026/27 版本）：申请按滚动方式受理，建议至少提前 3 个月；全日制 4 年、兼读 5 年；入学要求为相关硕士 Merit 或英本 2:1。2027/28 课程页尚未发布，故不写具体开学日或 2027 学费。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'ucl-cs-phd-2027-res-scholarship',
    intakeYear: 2027,
    region: 'uk',
    details: {
      university: 'University College London',
      programme: 'Computer Science (4 Year Programme) MPhil/PhD',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 4 年；兼读 5 年',
      intakeLabel: '2027/28 学年（UCL-RES / UCL-ROS 奖学金轮）',
      applicantGroup:
        '申请 UCL Research Excellence Scholarship 或 Research Opportunity Scholarship 的 2027/28 计算机博士申请人',
      roundName: 'UCL-RES / UCL-ROS 奖学金轮',
      eventType: 'scholarship',
      opensOn: null,
      openingNote:
        'UCL 计算机系官方页写明：申请 UCL-RES 或 UCL-ROS 的申请人须在 2027-01-08 前提交申请并完成推荐信。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-01-08',
      deadlineAt: null,
      deadlineTimeZone: 'Europe/London',
      deadlineText:
        '2027-01-08（UCL-RES / UCL-ROS 奖学金申请与推荐信截止；常规博士申请另按滚动受理）',
      rolling: false,
      mayCloseEarly: false,
      officialUrl:
        'https://www.ucl.ac.uk/engineering/computer-science/study/postgraduate-research/computer-science-mphilphd',
      sourceNote:
        'UCL Computer Science 官方 MPhil/PhD 页：UCL Research Excellence Scholarship 与 UCL Research Opportunity Scholarship 申请及推荐信须在 2027-01-08 前提交。此日期只适用于奖学金轮，不是常规博士申请的统一截止。',
    },
    status: 'published',
    verifiedOn: VERIFIED_ON,
  },
];
