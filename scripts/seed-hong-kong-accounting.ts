import { hongKongAccountingRounds } from '@/data/hong-kong-accounting-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布香港三校会计硕士 2027/28 的 7 条轮次。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of hongKongAccountingRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`Hong Kong accounting rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
