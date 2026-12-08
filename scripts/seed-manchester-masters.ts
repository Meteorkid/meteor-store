import { manchesterMastersRounds } from '@/data/manchester-masters-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布 Manchester 计算机系 2027 入学授课型硕士的四轮截止。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of manchesterMastersRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`Manchester masters rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
