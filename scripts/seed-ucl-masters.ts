import { uclMastersRounds } from '@/data/ucl-masters-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布 UCL 三个 CS/DS 硕士项目 2027/28 的六个申请者窗口。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of uclMastersRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`UCL masters rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
