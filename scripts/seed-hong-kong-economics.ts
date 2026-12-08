import { hongKongEconomicsRounds } from '@/data/hong-kong-economics-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布香港三校经济学硕士 2027/28 的 9 条轮次。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of hongKongEconomicsRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`Hong Kong economics rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
