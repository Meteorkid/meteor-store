import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';
import type { MastersRoundInput } from '@/lib/masters/types';

/**
 * 发布 / 更新 Oxford DPhil in Computer Science 的 2027/28 两轮截止。
 *
 * 只写 Oxford 官方课程页当前写出的日期：
 * - 2026-12-02 12:00 UK：奖学金考虑截止；
 * - 2027-03-02 12:00 UK：预计最终申请截止。
 * 不把“最终截止后可能继续开放”写成另一个已确认轮次。
 */
const VERIFIED_ON = '2026-12-07';
const OFFICIAL_URL = 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-computer-science';

const rounds: MastersRoundInput[] = [
  {
    id: 'phd-oxford-cs-2027-scholarship',
    intakeYear: 2027,
    region: 'uk',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: 'University of Oxford',
      programme: 'DPhil in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年',
      intakeLabel: '2027/28 入学（2027-10-10 开学）',
      applicantGroup: 'DPhil in Computer Science 申请者；本轮同时作为 Oxford 奖学金考虑截止',
      roundName: '奖学金考虑轮',
      eventType: 'scholarship',
      opensOn: null,
      openingNote: 'Oxford 2027/28 申请页当前开放；具体系统开放日期以研究生申请系统为准。',
      openingState: 'closed',
      deadlineStatus: 'confirmed',
      deadlineOn: '2026-12-02',
      deadlineAt: '2026-12-02T12:00:00+00:00',
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2026-12-02 12:00 UK 时间，Oxford 奖学金考虑截止',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote: 'Oxford DPhil in Computer Science 2027-28 官方课程页：2026-12-02 12:00 英国时间为奖学金考虑截止；此轮不等于最终申请截止。',
    },
  },
  {
    id: 'phd-oxford-cs-2027-final',
    intakeYear: 2027,
    region: 'uk',
    status: 'published',
    verifiedOn: VERIFIED_ON,
    details: {
      university: 'University of Oxford',
      programme: 'DPhil in Computer Science',
      subject: '计算机科学',
      studyType: 'research',
      studyMode: '全日制 3–4 年',
      intakeLabel: '2027/28 入学（2027-10-10 开学）',
      applicantGroup: 'DPhil in Computer Science 申请者；未赶奖学金轮次的常规申请',
      roundName: '预计最终申请轮',
      eventType: 'application',
      opensOn: null,
      openingNote: 'Oxford 2027/28 申请页当前开放；最终截止后若仍有名额，项目可能继续开放或重新开放。',
      openingState: 'open',
      deadlineStatus: 'confirmed',
      deadlineOn: '2027-03-02',
      deadlineAt: '2027-03-02T12:00:00+00:00',
      deadlineTimeZone: 'Europe/London',
      deadlineText: '2027-03-02 12:00 UK 时间，预计最终申请截止',
      rolling: false,
      mayCloseEarly: false,
      officialUrl: OFFICIAL_URL,
      sourceNote: 'Oxford DPhil in Computer Science 2027-28 官方课程页：2027-03-02 12:00 英国时间为预计最终申请截止；之后是否重开取决于剩余名额，不另造轮次。',
    },
  },
];

async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  for (const input of rounds) {
    const previous = existing.get(input.id!);
    const saved = await savePhdRound(
      { ...input, expectedUpdatedAt: previous?.updatedAt },
      { automatic: true },
    );
    if (saved) console.log(`published ${saved.id}`);
    else console.log(`skipped ${input.id} (not found or concurrent update)`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
