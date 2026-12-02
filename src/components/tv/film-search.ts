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
