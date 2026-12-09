import { edinburghInformaticsRounds } from '@/data/edinburgh-informatics-rounds';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布 Edinburgh Informatics 四个 2027 硕士项目的官方轮次。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of edinburghInformaticsRounds) {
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
  console.log(`Edinburgh Informatics rounds: ${published} published, ${updated} updated, ${edinburghInformaticsRounds.length - published - updated} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
