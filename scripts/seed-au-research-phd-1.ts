import { auResearchPhdRounds1 } from '@/data/au-research-phd-rounds-1';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布悉尼大学工程学博士与 UNSW CS 博士的 2027 节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of auResearchPhdRounds1) {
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
  console.log(`Australia research PhD round 1: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
