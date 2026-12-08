import { hongKongBaRounds } from '@/data/hong-kong-ba-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布香港三校商业分析 2027/28 尚未入库的 7 条轮次。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of hongKongBaRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`Hong Kong BA rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
