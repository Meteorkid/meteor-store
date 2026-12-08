import { lseEconomicsPhdRounds } from '@/data/lse-economics-phd-rounds';
import { listAdminMastersRounds, unpublishMastersRound } from '@/lib/masters/service';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

const ROUND_ID = 'lse-mresphd-econ-2027-final';

/**
 * 发布 LSE MRes/PhD Economics 的 2027/28 申请节点。
 *
 * 早期版本误把这条博士节点写进 masters_rounds，导致硕士目录出现
 * “MRes/PhD Economics”卡片。这里先撤回错表里的同 ID 节点，再写入 phd_rounds。
 */
async function main() {
  const misplaced = (await listAdminMastersRounds(2027)).find(round => round.id === ROUND_ID);
  if (misplaced?.status === 'published') {
    const removed = await unpublishMastersRound(misplaced.id, misplaced.updatedAt);
    console.log(`${removed ? 'unpublished' : 'skipped'} misplaced masters round ${misplaced.id}`);
  }

  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of lseEconomicsPhdRounds) {
    const current = round.id ? existing.get(round.id) : undefined;
    const saved = await savePhdRound({ ...round, expectedUpdatedAt: current?.updatedAt });
    if (saved) {
      if (current) updated += 1;
      else published += 1;
      console.log(`${current ? 'updated' : 'published'} ${saved.id}`);
    } else {
      console.log(`skipped ${round.id} (not writable)`);
    }
  }
  console.log(`LSE economics PhD rounds: ${published} published, ${updated} updated, ${lseEconomicsPhdRounds.length - published - updated} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
