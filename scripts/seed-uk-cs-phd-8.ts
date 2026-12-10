import { ukCsPhdRounds8 } from '@/data/uk-cs-phd-rounds-8';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 Imperial 与 UCL 计算机博士的 2027/28 申请与资助节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of ukCsPhdRounds8) {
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
  console.log(`Imperial/UCL CS PhD round 8: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
