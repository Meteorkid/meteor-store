import { lseManagementAccountingRounds } from '@/data/lse-management-accounting-rounds';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布或校正 LSE 管理、会计与金融硕士 2027/28 的 2 条滚动申请节点。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of lseManagementAccountingRounds) {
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
  console.log(`LSE management/accounting rounds: ${published} published, ${updated} updated, ${lseManagementAccountingRounds.length - published - updated} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
