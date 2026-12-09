import { qmulCsResearchMscRound } from '@/data/qmul-cs-research-msc-round';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布 QMUL Computer Science by Research MSc 的 2027/28 硕士节点。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  const current = qmulCsResearchMscRound.id
    ? existing.get(qmulCsResearchMscRound.id)
    : undefined;
  const saved = await saveMastersRound({
    ...qmulCsResearchMscRound,
    expectedUpdatedAt: current?.updatedAt,
  });
  if (saved) {
    console.log(`${current ? 'updated' : 'published'} ${saved.id}`);
  } else {
    console.log(`skipped ${qmulCsResearchMscRound.id} (not writable)`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
