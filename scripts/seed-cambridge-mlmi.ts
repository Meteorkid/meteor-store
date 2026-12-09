import { cambridgeMlmiRounds } from '@/data/cambridge-mlmi-rounds';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布剑桥 MPhil MLMI 的 2027 最终截止节点（已关闭）。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of cambridgeMlmiRounds) {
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
  console.log(`Cambridge MLMI rounds: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
