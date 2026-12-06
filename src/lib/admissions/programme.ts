import type { MastersRound } from '@/lib/masters/types';
import type { MastersCatalogueEntry } from '@/data/masters-catalogue';
import { standardChineseProgrammeName } from '@/data/masters-programme-names';
import { getMastersRoundState } from '@/lib/masters/dates';
import type { AdmissionsProgramme, AdmissionsWorkspaceKind } from './workspace-types';

/**
 * 项目级身份。轮次是时间表，项目才是用户要选的东西。
 * 哈希只做稳定短键，不承载权限；真正的项目内容仍由服务端轮次/项目表决定。
 */
export function programmeKeyFor(
  region: MastersRound['region'],
  university: string,
  programme: string,
  studyType: MastersRound['details']['studyType'],
): string {
  const value = [region, university, programme, studyType]
    .map(part => part.trim().toLowerCase().replace(/\s+/g, ' '))
    .join('|');
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return `p_${region.replace(/-/g, '_')}_${(hash >>> 0).toString(36)}`;
}

export function programmeKey(round: Pick<MastersRound, 'region' | 'details'> & { programmeKey?: string }): string {
  if (round.programmeKey) return round.programmeKey;
  return programmeKeyFor(round.region, round.details.university, round.details.programme, round.details.studyType);
}

export interface ProgrammeRoundGroup {
  key: string;
  rounds: MastersRound[];
  nextRound: MastersRound | null;
  first: MastersRound;
}

function roundRank(round: MastersRound, now: Date): number {
  const timing = getMastersRoundState(round, now);
  return timing.state === 'closed' ? Number.POSITIVE_INFINITY : timing.daysLeft ?? Number.POSITIVE_INFINITY;
}

function compareRounds(first: MastersRound, second: MastersRound, now: Date): number {
  return roundRank(first, now) - roundRank(second, now)
    || (first.details.deadlineOn ?? '').localeCompare(second.details.deadlineOn ?? '')
    || first.id.localeCompare(second.id);
}

export function sortProgrammeRounds(rounds: MastersRound[], now: Date): MastersRound[] {
  return [...rounds].sort((first, second) => compareRounds(first, second, now));
}

export function groupRoundsByProgramme(rounds: MastersRound[], now: Date): ProgrammeRoundGroup[] {
  const groups = new Map<string, MastersRound[]>();
  for (const round of rounds) {
    const key = programmeKey(round);
    groups.set(key, [...(groups.get(key) ?? []), round]);
  }
  return [...groups.entries()].map(([key, programmeRounds]) => {
    const sorted = sortProgrammeRounds(programmeRounds, now);
    return {
      key,
      rounds: sorted,
      nextRound: sorted.find(round => getMastersRoundState(round, now).state !== 'closed') ?? null,
      first: sorted[0],
    };
  });
}

export interface ProgrammeCard {
  key: string;
  kind: AdmissionsWorkspaceKind;
  region: MastersRound['region'];
  university: string;
  programme: string;
  /** 面向中文读者的标准学位名称；英文原名仍保留在 programme，便于回官网核对。 */
  programmeZh: string;
  subject: string;
  studyType: MastersRound['details']['studyType'];
  studyMode: string;
  intakeLabels: string[];
  rounds: MastersRound[];
  nextRound: MastersRound | null;
  /** 额外项目资料；没有录入时界面明确显示“待补”，不推断。 */
  details: AdmissionsProgramme | null;
}

export function buildProgrammeCards(
  rounds: MastersRound[],
  details: AdmissionsProgramme[],
  kind: AdmissionsWorkspaceKind,
  now: Date,
  catalogue: readonly MastersCatalogueEntry[] = [],
): ProgrammeCard[] {
  const detailByKey = new Map(details.map(item => [item.key, item]));
  const catalogueByKey = new Map(catalogue.map(item => [item.key, item]));
  const cards: ProgrammeCard[] = groupRoundsByProgramme(rounds, now).map(group => {
    const first = group.first;
    const entry = catalogueByKey.get(group.key);
    return {
      key: group.key,
      kind,
      region: first.region,
      university: first.details.university,
      programme: first.details.programme,
      programmeZh: entry?.programmeZh ?? standardChineseProgrammeName(first.details.programme, first.details.subject),
      subject: first.details.subject,
      studyType: first.details.studyType,
      studyMode: entry?.studyMode || first.details.studyMode,
      intakeLabels: [...new Set(group.rounds.map(round => round.details.intakeLabel))].sort((a, b) => a.localeCompare(b)),
      rounds: group.rounds,
      nextRound: group.nextRound,
      details: detailByKey.get(group.key) ?? null,
    };
  });
  const seen = new Set(cards.map(card => card.key));

  // 目录里存在、但当前年份没有轮次的项目也要进入工作台：用户可能已经把
  // “截止待公布”的项目加入选校，不能因为同年没有时间表就让它从工作台消失。
  for (const entry of catalogue) {
    if (seen.has(entry.key)) continue;
    cards.push({
      key: entry.key,
      kind,
      region: entry.region,
      university: entry.university,
      programme: entry.programme,
      programmeZh: entry.programmeZh,
      subject: entry.subject,
      studyType: entry.studyType,
      studyMode: entry.studyMode,
      intakeLabels: [entry.intakeLabel],
      rounds: [],
      nextRound: null,
      details: detailByKey.get(entry.key) ?? null,
    });
    seen.add(entry.key);
  }

  // 已录入结构化要求的项目也可能暂时没有公开轮次；保留项目本身，
  // 否则用户无法回看自己的选校和差距清单。
  for (const detail of details) {
    if (seen.has(detail.key)) continue;
    cards.push({
      key: detail.key,
      kind,
      region: detail.region,
      university: detail.university,
      programme: detail.programme,
      programmeZh: standardChineseProgrammeName(detail.programme, detail.subject),
      subject: detail.subject,
      studyType: detail.studyType,
      studyMode: detail.studyMode,
      intakeLabels: [],
      rounds: [],
      nextRound: null,
      details: detail,
    });
    seen.add(detail.key);
  }

  return cards.sort((first, second) => first.university.localeCompare(second.university) || first.programme.localeCompare(second.programme));
}

export function programmeKeyIsValid(value: string): boolean {
  return /^[a-z0-9_-]{6,100}$/.test(value);
}
