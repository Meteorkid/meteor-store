/**
 * 写入官网核验后的申请要求与导师数据。
 *
 * 覆盖当前已发布轮次与 2027 硕士目录中的项目；先清掉本地演示数据，再 upsert 正式内容。
 * 只允许写入目录或已发布轮次中存在的 programmeKey，避免把已停招/改名的项目重新写进库。
 * 运行前先确认每条 officialUrl / sourceUrl 仍可访问，且 requirements.sourceNote 已更新。
 */
import { eq, inArray } from 'drizzle-orm';
import { db } from '@/lib/db';
import { admissionsProgrammes, admissionsSupervisors } from '@/lib/db/schema';
import { AdmissionsProgrammeSchema, AdmissionsSupervisorSchema } from '@/lib/admissions/workspace-types';
import { buildProgrammeCards } from '@/lib/admissions/programme';
import { listMastersRounds } from '@/lib/masters/service';
import { listPhdRounds } from '@/lib/phd/service';
import { mastersCatalogueByYear } from '@/data/masters-catalogue';
import { verifiedAdmissionsProgrammes, verifiedAdmissionsSupervisors } from '@/data/admissions-verified';

const now = new Date().toISOString();

/**
 * 已改名或合并的旧 programmeKey。seed 只 upsert，不会自动清理这些键；
 * 保留显式清单，避免改名后 DB 里留一条旧项目被页面再次展示。
 */
const RETIRED_PROGRAMME_KEYS = [
  'p_uk_1vrgrhz', // Cambridge MPhil Computer Science（research 旧键）
  'p_uk_1wv758p', // Cambridge MPhil Advanced Computer Science（误按 taught 生成的键）
  'p_hong_kong_6j95zy', // CityU MPhil Data Science：数据科学系明确不招 MPhil
  'p_macau_1wzncep', // MUST MSc Computer Science：官方硕士列表无此名称，改为 MSc Information Technology
  'p_macau_hcpnki', // MUST MSc Data Science：官方名称为 MSc Applied Mathematics and Data Science
  'p_singapore_xylxk3', // SUSS MSc Data Science：2027 官方项目为 MSc Data Analytics and Visualisation
];

async function main() {
  const programmes = verifiedAdmissionsProgrammes.map(row => AdmissionsProgrammeSchema.parse(row));
  const supervisors = verifiedAdmissionsSupervisors.map(row => AdmissionsSupervisorSchema.parse(row));

  const [mastersRounds, phdRounds2027, phdRounds2028] = await Promise.all([
    listMastersRounds(2027),
    listPhdRounds(2027),
    listPhdRounds(2028),
  ]);
  const cards = [
    ...buildProgrammeCards(mastersRounds, [], 'masters', new Date(now), mastersCatalogueByYear.get(2027) ?? []),
    ...buildProgrammeCards([...phdRounds2027, ...phdRounds2028], [], 'phd', new Date(now)),
  ];
  const liveKeys = new Set(cards.map(card => card.key));
  const stale = programmes.filter(programme => !liveKeys.has(programme.key));
  if (stale.length) {
    throw new Error(`以下项目不在已发布轮次中，先核对 programmeKey：${stale.map(item => `${item.university} / ${item.programme} (${item.key})`).join('; ')}`);
  }

  await db.delete(admissionsProgrammes).where(eq(admissionsProgrammes.isDemo, true));
  await db.delete(admissionsSupervisors).where(eq(admissionsSupervisors.isDemo, true));
  if (RETIRED_PROGRAMME_KEYS.length) {
    await db.delete(admissionsProgrammes).where(inArray(admissionsProgrammes.key, RETIRED_PROGRAMME_KEYS));
  }

  for (const programme of programmes) {
    await db.insert(admissionsProgrammes)
      .values({ ...programme, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: admissionsProgrammes.key, set: { ...programme, updatedAt: now } });
  }
  for (const supervisor of supervisors) {
    await db.insert(admissionsSupervisors)
      .values({ ...supervisor, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: admissionsSupervisors.id, set: { ...supervisor, updatedAt: now } });
  }

  console.log(`admissions verified: ${programmes.length} programmes, ${supervisors.length} supervisors`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
