import { singaporePhdRounds1 } from '@/data/singapore-phd-rounds-1';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 NUS 与 NTU 计算机博士的 2027/28 入学节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  for (const round of singaporePhdRounds1) {
    if (!round.id) continue;
    const current = existing.get(round.id);
    const saved = await savePhdRound({ ...round, id: round.id, expectedUpdatedAt: current?.updatedAt });
    console.log(saved ? `${current ? 'updated' : 'published'} ${saved.id}` : `skipped ${round.id} (not writable)`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
