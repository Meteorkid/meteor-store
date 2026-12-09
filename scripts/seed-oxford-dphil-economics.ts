import { oxfordDphilEconomicsRounds } from '@/data/oxford-dphil-economics-rounds';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布或校正牛津 DPhil in Economics 的 2027/28 申请节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of oxfordDphilEconomicsRounds) {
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
  console.log(`Oxford DPhil economics rounds: ${published} published, ${updated} updated, ${oxfordDphilEconomicsRounds.length - published - updated} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
