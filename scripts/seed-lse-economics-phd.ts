import { lseEconomicsPhdRounds } from '@/data/lse-economics-phd-rounds';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布或校正 LSE MRes/PhD Economics 的 2027/28 申请节点。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of lseEconomicsPhdRounds) {
    const current = round.id ? existing.get(round.id) : undefined;
    const saved = await saveMastersRound({ ...round, expectedUpdatedAt: current?.updatedAt });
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
