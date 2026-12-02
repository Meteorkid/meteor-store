import { describe, expect, it } from 'vitest';
import { buildTvSearchPhonetics } from '@/lib/tv/search-phonetics';
import { matchesTvFilm, normalizeTvQuery } from '../film-search';

const film = { id: 'wick', title: { zh: '疾速追杀', en: 'John Wick' } };
const phonetics = buildTvSearchPhonetics([film])[film.id];
const find = (query: string) => matchesTvFilm(normalizeTvQuery(query), Object.values(film.title), phonetics);

describe('Meteor TV search', () => {
  it.each(['J', 'JS', 'JSZ', 'JSZS', 'ｊｓｚｓ'])('matches the partial pinyin initials %s', (query) => {
    expect(find(query)).toBe(true);
  });

  it.each(['jisu', 'ji su zhui sha', 'jísù zhuīshā', '追杀', 'John', 'john-wick', ''])(
    'matches title or pinyin %s', (query) => { expect(find(query)).toBe(true); },
  );

  it.each(['jszsz', 'xxyy', '追杀xxx'])('leaves out a non-match %s', (query) => {
    expect(find(query)).toBe(false);
  });
});
