import type { OfficialTitle } from '@/data/tv-official-titles';

export type TvSearchPhonetics = Readonly<Record<string, { initials: string; fullPinyin: string }>>;

export function normalizeTvQuery(value: string) {
  return value.normalize('NFKC').trim().toLowerCase();
}

export function compactTvSearch(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matchesTvFilm(
  normalizedQuery: string,
  fields: readonly string[],
  phonetics?: TvSearchPhonetics[string],
) {
  if (!normalizedQuery) return true;
  if (fields.some(field => normalizeTvQuery(field).includes(normalizedQuery))) return true;
  // 紧凑查询只用于拉丁字符，避免忽略中英混输里的汉字。
  if (/\p{Script=Han}/u.test(normalizedQuery)) return false;
  const compactQuery = compactTvSearch(normalizedQuery);
  if (!compactQuery) return false;
  return fields.some(field => compactTvSearch(field).includes(compactQuery))
    || Boolean(phonetics?.initials.includes(compactQuery) || phonetics?.fullPinyin.includes(compactQuery));
}

export function matchesOfficialTitle(item: OfficialTitle, query: string, phonetics?: TvSearchPhonetics) {
  const prefix = /^(?:(?:名侦探)?柯南|(?:detective\s+)?conan|case closed)\s*(剧场版|电影|movies?)?[：:\s·-]*/.exec(query);
  const name = query.slice(prefix?.[0].length ?? 0);
  if (prefix?.[1] && item.kind === 'episode') return false;
  if (prefix && !name) return true;
  const code = /^m0*(\d+)$/.exec(name);
  if (code) return item.kind !== 'episode' && Number(item.code.slice(1)) === Number(code[1]);
  return matchesTvFilm(name, [
    item.title.zh, item.title.en, item.keywords, item.platform.zh, item.platform.en,
    ...item.genres.flatMap(genre => [genre.zh, genre.en]), String(item.year),
  ], phonetics?.[item.id]);
}
