import { qmulCsPhdRound } from '@/data/qmul-cs-phd-round';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 QMUL Computer Science PhD 的 2027/28 博士节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  const current = qmulCsPhdRound.id ? existing.get(qmulCsPhdRound.id) : undefined;
  const saved = await savePhdRound({ ...qmulCsPhdRound, expectedUpdatedAt: current?.updatedAt });
  if (saved) {
    console.log(`${current ? 'updated' : 'published'} ${saved.id}`);
  } else {
    console.log(`skipped ${qmulCsPhdRound.id} (not writable)`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
