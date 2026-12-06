/**
 * 本地演示数据：只用于预览申请工作台的交互，不是官方招生要求。
 * 正式上线前必须用官网核验后的真实 requirements / supervisors 覆盖。
 */
import { db } from '@/lib/db';
import { admissionsProgrammes, admissionsSupervisors } from '@/lib/db/schema';
import { AdmissionsProgrammeSchema, AdmissionsSupervisorSchema } from '@/lib/admissions/workspace-types';
import { buildProgrammeCards } from '@/lib/admissions/programme';
import { listMastersRounds } from '@/lib/masters/service';
import { listPhdRounds } from '@/lib/phd/service';
import { defaultMastersYear } from '@/lib/masters/types';

const now = new Date();
const year = defaultMastersYear(now);
const demoNote = '本地演示数据，正式使用前须按官网核验。';

function requirementsFor(url: string, index: number) {
  return {
    minimumGpa: index % 3 === 0 ? 3 : null,
    gpaScale: 4 as const,
    english: index % 2 === 0 ? [{ test: 'ielts' as const, minimum: 6.5, note: '演示门槛，非官方要求' }] : [],
    requiredBackground: index % 4 === 0 ? ['计算机科学相关背景'] : [],
    prerequisites: [],
    experience: '',
    portfolio: '',
    other: [],
    sourceUrl: url,
    sourceNote: demoNote,
    verifiedOn: null,
    isDemo: true,
  };
}

async function main() {
  const [mastersRounds, phdRounds] = await Promise.all([listMastersRounds(year), listPhdRounds(year)]);
  const mastersCards = buildProgrammeCards(mastersRounds, [], 'masters', now);
  const phdCards = buildProgrammeCards(phdRounds, [], 'phd', now);
  const cards = [...mastersCards.map(card => ({ card, kind: 'masters' as const })), ...phdCards.map(card => ({ card, kind: 'phd' as const }))];

  const programmeRows = cards.map(({ card, kind }, index) => {
    const first = card.rounds[0];
    const officialUrl = first.details.officialUrl;
    const programme = AdmissionsProgrammeSchema.parse({
      key: card.key,
      kind,
      region: card.region,
      university: card.university,
      programme: card.programme,
      subject: card.subject,
      studyType: card.studyType,
      studyMode: card.studyMode,
      durationMonths: null,
      tuitionText: '演示数据：学费以官网为准',
      currency: '',
      requirements: requirementsFor(officialUrl, index),
      officialUrl,
      sourceNote: demoNote,
      verifiedOn: null,
      isDemo: true,
    });
    return programme;
  });

  if (programmeRows.length) {
    for (const programme of programmeRows) {
      await db.insert(admissionsProgrammes).values({ ...programme, createdAt: now.toISOString(), updatedAt: now.toISOString() })
        .onConflictDoUpdate({ target: admissionsProgrammes.key, set: { ...programme, updatedAt: now.toISOString() } });
    }
  }

  const supervisorCards = cards.filter(({ kind }) => kind === 'phd');
  const supervisorRows = supervisorCards.flatMap(({ card }, index) => {
    const first = card.rounds[0];
    const areas = [card.subject, index % 2 === 0 ? '人工智能' : '数据与系统', '人机交互'];
    return [0, 1].map(offset => AdmissionsSupervisorSchema.parse({
      id: `demo-phd-supervisor-${index + 1}-${offset + 1}`,
      kind: 'phd',
      region: card.region,
      university: card.university,
      programmeKey: card.key,
      name: `示例导师 ${String.fromCharCode(65 + index)}${offset + 1}`,
      title: '教授（演示）',
      researchAreas: areas,
      recentWork: '演示条目：用于预览导师筛选与联系状态，不代表真实研究方向。',
      acceptingStatus: (index + offset) % 3 === 0 ? 'not_accepting' : (index + offset) % 2 === 0 ? 'accepting' : 'unknown',
      officialUrl: first.details.officialUrl,
      contactNote: '演示数据，请以学校官网导师页为准。',
      verifiedOn: null,
      isDemo: true,
      status: 'published',
    }));
  });

  for (const supervisor of supervisorRows) {
    await db.insert(admissionsSupervisors).values({ ...supervisor, createdAt: now.toISOString(), updatedAt: now.toISOString() })
      .onConflictDoUpdate({ target: admissionsSupervisors.id, set: { ...supervisor, updatedAt: now.toISOString() } });
  }

  console.log(`admissions demo: ${programmeRows.length} programmes, ${supervisorRows.length} supervisors (${year})`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
