import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/**
 * 把已过截止日、但仍标记为开放的 2027 博士轮次改为 closed。
 *
 * 只处理明确已过期的三条例外记录；其他轮次仍按各自官网状态维护。
 */
const PASSED_ROUND_IDS = [
  'phd-cuhk-cse-2027-main',
  'phd-hkbu-cs-2027-main',
  'phd-oxford-cs-2027-scholarship',
] as const;

async function main() {
  const rounds = await listAdminPhdRounds(2027);
  const byId = new Map(rounds.map(round => [round.id, round]));
  let updated = 0;
  for (const id of PASSED_ROUND_IDS) {
    const current = byId.get(id);
    if (!current) {
      console.log(`missing ${id}`);
      continue;
    }
    if (current.details.openingState === 'closed') {
      console.log(`already closed ${id}`);
      continue;
    }
    const saved = await savePhdRound({
      id: current.id,
      intakeYear: current.intakeYear,
      region: current.region,
      details: { ...current.details, openingState: 'closed' },
      status: current.status,
      verifiedOn: current.verifiedOn,
      expectedUpdatedAt: current.updatedAt,
    });
    if (saved) {
      updated += 1;
      console.log(`closed ${saved.id}`);
    } else {
      console.log(`skipped ${id} (changed concurrently)`);
    }
  }
  console.log(`passed rounds closed: ${updated}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
