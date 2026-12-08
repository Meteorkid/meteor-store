import { g5EconomicsRounds } from '@/data/g5-economics-rounds';
import { listAdminMastersRounds, saveMastersRound } from '@/lib/masters/service';

/** 发布或校正牛津、剑桥、LSE、UCL、帝国理工 2027/28 经济学相关硕士的 9 条申请节点。 */
async function main() {
  const existing = new Map((await listAdminMastersRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of g5EconomicsRounds) {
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
  console.log(`G5 economics rounds: ${published} published, ${updated} updated, ${g5EconomicsRounds.length - published - updated} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
