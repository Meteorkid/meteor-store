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
const RETIRED_SUPERVISOR_IDS = [
  'oxford-mphil-econ-ian-jewitt', // 荣誉高级研究员，不作为可招收 MPhil 的导师展示
];

const RETIRED_PROGRAMME_KEYS = [
  'p_uk_1b9sudl', // QMUL Computer Science by Research（按中文校名误生成的重复键，统一为 p_uk_1jv5svy）
  'p_uk_1vrgrhz', // Cambridge MPhil Computer Science（research 旧键）
  'p_uk_1wv758p', // Cambridge MPhil Advanced Computer Science（误按 taught 生成的键）
  'p_hong_kong_6j95zy', // CityU MPhil Data Science：数据科学系明确不招 MPhil
  'p_macau_1wzncep', // MUST MSc Computer Science：官方硕士列表无此名称，改为 MSc Information Technology
  'p_macau_hcpnki', // MUST MSc Data Science：官方名称为 MSc Applied Mathematics and Data Science
  'p_singapore_xylxk3', // SUSS MSc Data Science：2027 官方项目为 MSc Data Analytics and Visualisation
  // 2026-12-07：四校 2027/28 正式名称替换，删除旧占位名
  'p_macau_zybwlx', // CityU Macau MSc Data Science
  'p_macau_10ph5zm', // CityU Macau MSc Computer Science
  'p_macau_ggs7p8', // CityU Macau MA International Business
  'p_macau_1ie4ift', // CityU Macau MSc Design
  'p_macau_1oxzfl3', // CityU Macau MSocSc Psychology
  'p_macau_1ansk62', // CityU Macau MA Education
  'p_macau_zfj7tt', // MPU MSc Computer Science
  'p_macau_14j1txe', // MPU MSc Data Science
  'p_macau_amef7g', // MPU MSc Finance
  'p_macau_pj8bzc', // MPU MSc Tourism Management
  'p_macau_hxviv6', // MPU MA Translation
  'p_macau_1y3qwzr', // MPU Master of Education
  'p_macau_1jadx73', // MPU MSc Artificial Intelligence
  'p_macau_ky94ta', // USJ MSc Environmental Science
  'p_macau_xyu96y', // USJ MA Psychology
  'p_macau_b9n6af', // USJ MA Education
  'p_macau_1bz96ym', // USJ MSc Information Technology
  'p_macau_17sxg6j', // USJ MA Design
  'p_macau_1a1i6w1', // USJ MA Communication
  'p_macau_11v2eql', // USJ MA Social Work
  'p_singapore_1tomxdt', // NTU MSc Computer Science：NTU CCDS 2027 授课型列表无此项目，已更正为 MSc Cybersecurity (Applied Cybersecurity) 的新键 p_singapore_oajr8
  'p_singapore_1jlgc98', // SIT MSc Engineering
  'p_singapore_1uj0ktf', // SIT MSc Computing
  'p_singapore_osfs26', // SIT MSc Health Sciences
  'p_singapore_jhtj6c', // SIT Master of Business Administration
  'p_singapore_1gvh05r', // SIT MSc Food Technology
  'p_singapore_1mt1xdd', // SIT MSc Sustainable Infrastructure
  'p_singapore_rswzqn', // SIT MSc Digital Supply Chain
  'p_singapore_13gdpk', // SIT MSc Allied Health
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
  if (RETIRED_SUPERVISOR_IDS.length) {
    await db.delete(admissionsSupervisors).where(inArray(admissionsSupervisors.id, RETIRED_SUPERVISOR_IDS));
  }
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
