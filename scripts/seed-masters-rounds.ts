import { mastersSeeds } from '@/lib/masters/seeds';
import { saveMastersRound } from '@/lib/masters/service';

/**
 * 发布本批新增的硕士截止轮次。
 *
 * `mastersSeeds` 默认是待审草稿；这里只把已核验的增量批次按已发布写入，
 * 不改动历史种子。重复执行时已存在的 id 会返回 null，不会覆盖人工修改。
 * 新增已核验种子必须登记到 NEW_SEED_IDS，否则只会留在草稿表；
 * 已存在的草稿不会因登记而自动发布，需先走发布流程再执行本脚本。
 */
const NEW_SEED_IDS = new Set([
  'oxford-advanced-cs-2027-final',
  'oxford-social-data-science-2027-final',
  'cambridge-data-intensive-science-2027-final',
  'imperial-statistics-dsml-2027-round-2',
  'imperial-statistics-dsml-2027-round-3',
  'imperial-statistics-dsml-2027-round-4',
  'um-computer-science-2027-phase-2',
  'um-data-science-2027-phase-2',
  'hku-mdasc-2027-main',
  'hku-mdasc-2027-clearing',
  'cuhk-msccs-2027-main',
  'cityu-msccs-2027-main',
  'cityu-mscai-2027-main',
  'cityu-msccyber-2027-main',
  'cityu-mscaifs-2027-main',
  'cityu-mscaidi-2027-main',
  'cityu-mscaib-2027-main',
  'cityu-mscdcc-2027-main',
  'cityu-msccie-2027-main',
  'cityu-mscbca-2027-main',
  'cityu-mscftda-2027-main',
  'cityu-mscbis-mis-2027-main',
  'cityu-mscbis-fit-2027-main',
  'cityu-mscbda-2027-main',
  'cityu-mscbiostat-2027-main',
  'cityu-mdh-2027-main',
  'cityu-mscds-2027-main',
  'polyu-mscdsa-2027-main',
  'nus-mcomp-cs-2027-august',
  'nus-dsml-2027-august-regular',
  'lingnan-mscds-2027',
  'eduhk-mscaite-2027-nonlocal',
  'eduhk-mscads-2027-nonlocal',
  'anu-mcomp-2027-semester-1',
  'anu-mcomp-2027-semester-2',
  'unsw-mdsd-2027-term-1',
  'unsw-mdsd-2027-term-2',
  'unsw-mdsd-2027-term-3',
  'unsw-online-mds-2027-hexa-1',
  'unsw-online-mds-2027-hexa-2',
  'unsw-online-mds-2027-hexa-3',
  'unsw-online-mds-2027-hexa-4',
  'unsw-online-mds-2027-hexa-5',
  'unsw-online-mds-2027-hexa-6',
  'sydney-msccs-2027-semester-1',
  'sydney-msccs-2027-semester-2',
  'sydney-mscds-2027-semester-1',
  'sydney-mscds-2027-semester-2',
  'uq-data-science-2027-international-semester-1',
  'uq-data-science-2027-international-semester-2',
  'uwa-mscds-2027-semester-1',
  'uwa-mscds-2027-semester-2',
  'lse-msc-data-science-2027-rolling',
  'cuhk-dsbs-2027-priority',
  'cuhk-dsbs-2027-final',
  'hkbu-daai-2027-main',
  'imperial-mres-ai-ml-2027-round-2',
  'imperial-mres-ai-ml-2027-round-3',
  'imperial-mres-ai-ml-2027-round-4',
  'nus-msc-statistics-2027-august-regular',
  'hku-mphil-cs-2027-main',
  'hku-mphil-cs-2027-clearing-1',
  'hku-mphil-cs-2027-clearing-2',
  'cuhk-mphil-cse-2027-main',
  'cuhk-mphil-cse-2027-clearing',
  'polyu-mphil-comp-2027',
  'cityu-mphil-cs-2027-main',
  'cityu-mphil-cs-2027-rolling',
  'hkbu-mphil-cs-2027-main',
  'hkbu-mphil-cs-2027-clearing',
  'hkust-mphil-cse-2027-nonlocal',
  'hku-mscba-2027-round-2',
  'hkust-mscba-2027-full-time',
  'hkust-mscit-2027-round-1',
  'hkust-mscit-2027-round-2',
  'hkust-mscbdt-2027-round-1',
  'hkust-mscbdt-2027-round-2',
  'cityu-mscbda-2027',
  'polyu-mscit-2027-main',
  'polyu-mscba-2027-main',
  'hkbu-mscitm-2027',
  'cambridge-advanced-cs-2027',
  'unsw-mit-2027-term-2',
  'anu-mcomp-advanced-2027-semester-1',
  'anu-mcomp-advanced-2027-semester-2',
  'uwa-mit-2027-semester-1',
  'uwa-mit-2027-semester-2',
  'smu-msc-computing-2027-august',
  'must-mscit-2027-round-2',
  'must-applied-math-ds-2027-round-2',
  'must-msc-ai-2027-round-2',
  'suss-msdav-2027-july',
  'cityu-mo-msc-cs-2027-round-1',
  'cityu-mo-msc-ds-2027-round-1',
  'cityu-mo-msc-ai-2027-round-1',
  'mpu-bigdata-iot-2027',
  'mpu-environmental-intelligence-2027',
  'mpu-finance-data-analytics-2027',
  'usj-business-analytics-2027-phase-1',
  'hkust-fintech-2027-round-1',
  'hkust-fintech-2027-round-2',
  'cityu-mo-mma-2027-round-1',
  'utm-dma-2027',
  'sutd-mtd-ai-2027-september',
  'kcl-advanced-computing-2027-rolling',
  'ntu-msc-ai-2027-august',
  'ntu-msc-cs-2027-august',
  'ntu-mcaai-2027-august',
  'ntu-msc-ds-2027-august',
  'ntu-meng-research-2027-august',
  'sit-meng-2027-rolling',
  'uwa-mphil-cs-2027-rolling',
  'sydney-mphil-eng-2027-rolling',
  'adelaide-mphil-2027-rolling',
  'unsw-mphil-eng-2027-rolling',
  'rmit-msc-cs-2027-rolling',
  'qut-mphil-it-2027-rolling',
  'qut-mphil-ds-2027-rolling',
  'uow-mphil-cs-2027-rolling',
  'uow-mphil-it-2027-rolling',
  'uq-mphil-2027-quarters',
  'cambridge-mphil-engineering-2027-michaelmas',
]);

async function main() {
  let published = 0;
  let skipped = 0;
  for (const seed of mastersSeeds) {
    if (!seed.id || !NEW_SEED_IDS.has(seed.id)) continue;
    const saved = await saveMastersRound({ ...seed, status: 'published' });
    if (saved) {
      published += 1;
      console.log(`published ${saved.id}`);
    } else {
      skipped += 1;
      console.log(`skipped ${seed.id} (already exists)`);
    }
  }
  console.log(`masters rounds: ${published} published, ${skipped} skipped`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
