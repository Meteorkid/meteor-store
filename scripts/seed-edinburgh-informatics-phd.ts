import { edinburghInformaticsPhdRounds } from '@/data/edinburgh-informatics-phd-rounds';
import { listAdminPhdRounds, savePhdRound } from '@/lib/phd/service';

/** 发布 Edinburgh Informatics 六个 PhD pathway 的 2027 滚动申请节点。 */
async function main() {
  const existing = new Map((await listAdminPhdRounds(2027)).map(round => [round.id, round]));
  let published = 0;
  let updated = 0;
  for (const round of edinburghInformaticsPhdRounds) {
    const current = round.id ? existing.get(round.id) : undefined;
    const saved = await savePhdRound({ ...round, expectedUpdatedAt: current?.updatedAt });
    if (saved) {
      if (current) updated += 1;
      else published += 1;
      console.log(`${current ? 'updated' : 'published'} ${saved.id}`);
    } else {
      console.log(`skipped ${round.id} (not writable)`);
    }
  }
  console.log(`Edinburgh Informatics PhD rounds: ${published} published, ${updated} updated`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
