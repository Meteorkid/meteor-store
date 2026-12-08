import { g5FinanceRounds } from '@/data/g5-finance-rounds';
import { saveMastersRound } from '@/lib/masters/service';

/** 发布剑桥、帝国理工、UCL 金融硕士 2027/28 的 7 条截止轮次。 */
async function main() {
  let published = 0;
  let skipped = 0;
  for (const round of g5FinanceRounds) {
    const saved = await saveMastersRound(round);
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${round.id} (already exists)`);
    }
  }
  console.log(`G5 finance rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
