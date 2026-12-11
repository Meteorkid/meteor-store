import { melbourneEitPhdRounds } from '@/data/australia-melbourne-eit-phd-rounds';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 Melbourne DR-PHILEIT 的 2027 奖学金轮次 3、4。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of melbourneEitPhdRounds) {
    if (!round.id) continue;
    const current = existing.get(round.id);
    const saved = await savePhdRound({ ...round, id: round.id, expectedUpdatedAt: current?.updatedAt });
    if (saved) {
      if (current) updated += 1;
      else published += 1;
      console.log(`${current ? 'updated' : 'published'} ${saved.id}`);
    } else {
      console.log(`skipped ${round.id} (not writable)`);
    }
  }
  console.log(`Melbourne DR-PHILEIT rounds: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
