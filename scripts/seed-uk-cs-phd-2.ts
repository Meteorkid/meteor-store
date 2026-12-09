import { ukCsPhdRounds2 } from '@/data/uk-cs-phd-rounds-2';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 Bristol / Warwick / Glasgow 计算机 PhD 的 2027/28 节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of ukCsPhdRounds2) {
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
  console.log(`UK CS PhD rounds 2: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
