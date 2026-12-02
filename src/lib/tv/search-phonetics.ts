import { pinyin } from 'pinyin-pro';
import { compactTvSearch, type TvSearchPhonetics } from '@/components/tv/film-search';

export function buildTvSearchPhonetics(
  films: readonly { id: string; title: { zh: string } }[],
): TvSearchPhonetics {
  return Object.fromEntries(films.map(({ id, title }) => [
    id,
    {
      initials: compactTvSearch(pinyin(title.zh, { toneType: 'none', pattern: 'first', type: 'array' }).join('')),
      fullPinyin: compactTvSearch(pinyin(title.zh, { toneType: 'none', type: 'array' }).join('')),
    },
  ]));
}
