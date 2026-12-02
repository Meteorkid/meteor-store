import { describe, expect, it } from 'vitest';
import { rankTvRecommendations } from '../tv-recommendations';

const NOW = 1_800_000_000_000;
const MONTH = 30 * 24 * 60 * 60 * 1000;
const action = { zh: '动作', en: 'Action' };
const comedy = { zh: '喜剧', en: 'Comedy' };
const revenge = { zh: '复仇', en: 'Revenge' };
const city = { zh: '城市', en: 'City' };

describe('Meteor TV recommendations', () => {
  const actionFilm = { id: 'action', genres: [action], tags: [city] };
  const matchingFilm = { id: 'matching', genres: [action], tags: [revenge] };
  const funnyFilm = { id: 'funny', genres: [comedy] };
  const seen = { id: 'seen', genres: [action], tags: [revenge] };

  it('learns both genres and themes, and does not repeat watched films', () => {
    const history = { seen: { lastWatchedAt: NOW, finished: true } };
    expect(rankTvRecommendations([seen, actionFilm, matchingFilm, funnyFilm], history, {}, NOW))
      .toEqual([matchingFilm, actionFilm]);
  });

  it('weights completion and recent viewing more than an older partial watch', () => {
    const oldComedy = { id: 'old', genres: [comedy] };
    const history = { seen: { lastWatchedAt: NOW, finished: true }, old: { lastWatchedAt: NOW - MONTH, finished: false } };
    const progress = { old: { current: 45, duration: 3600 } };
    expect(rankTvRecommendations([oldComedy, seen, funnyFilm, matchingFilm], history, progress, NOW))
      .toEqual([matchingFilm, funnyFilm]);
  });

  it('prefers the more recent genre when both watch sessions finished', () => {
    const oldComedy = { id: 'old', genres: [comedy] };
    const history = { seen: { lastWatchedAt: NOW, finished: true }, old: { lastWatchedAt: NOW - 3 * MONTH, finished: true } };
    expect(rankTvRecommendations([oldComedy, seen, funnyFilm, matchingFilm], history, {}, NOW))
      .toEqual([matchingFilm, funnyFilm]);
  });

  it('ignores brief clicks so the caller can fall back to its editorial picks', () => {
    const history = { seen: { lastWatchedAt: NOW, finished: false } };
    const progress = { seen: { current: 3, duration: 3500 } };
    expect(rankTvRecommendations([seen, matchingFilm], history, progress, NOW)).toEqual([]);
  });

  it('uses decades as a lighter preference and handles films with missing metadata', () => {
    const history = { seen: { lastWatchedAt: NOW, finished: true } };
    const films = [{ ...seen, year: 1995 }, { id: 'same-decade', year: 1991 }, matchingFilm, { id: 'no-meta' }];
    expect(rankTvRecommendations(films, history, {}, NOW).map(film => film.id))
      .toEqual(['matching', 'same-decade']);
  });
});
