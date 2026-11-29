import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  tvFilms,
  tvFilmCollections,
  tvFilmPlaybackUrl,
  tvFilmPosterUrl,
  tvFilmHeroUrl,
  tvFilmSourceUrl,
  type TvFilmCollection,
} from '../tv-films';

const collections = new Set(tvFilmCollections.map(collection => collection.id));

describe('Meteor TV film catalog', () => {
  it('keeps a usable private screening room catalog', () => {
    expect(tvFilms.length).toBeGreaterThanOrEqual(12);
    expect(tvFilms.every(film => film.runtimeMinutes >= 30)).toBe(true);
  });

  it('has unique public ids and archive items', () => {
    expect(new Set(tvFilms.map(film => film.id)).size).toBe(tvFilms.length);
    expect(new Set(tvFilms.map(film => film.archiveId)).size).toBe(tvFilms.length);
  });

  it('only references known collections and keeps featured ordering unique', () => {
    for (const film of tvFilms) {
      expect(collections.has(film.collection)).toBe(true);
    }
    const featuredOrders = tvFilms
      .flatMap(film => film.featuredOrder === undefined ? [] : [film.featuredOrder]);
    expect(new Set(featuredOrders).size).toBe(featuredOrders.length);
  });

  it('builds https Internet Archive playback and source URLs', () => {
    for (const film of tvFilms) {
      expect(tvFilmPlaybackUrl(film)).toMatch(/^https:\/\/archive\.org\/download\//);
      expect(tvFilmSourceUrl(film)).toMatch(/^https:\/\/archive\.org\/details\//);
      expect(tvFilmPlaybackUrl(film)).not.toContain(' ');
    }
  });

  it('keeps a local 2:3 poster still for every film', () => {
    for (const film of tvFilms) {
      expect(tvFilmPosterUrl(film)).toBe(`/tv/posters/${film.id}.webp`);
      const posterPath = path.join(process.cwd(), 'public', `tv/posters/${film.id}.webp`);
      expect(existsSync(posterPath), `missing poster: ${posterPath}`).toBe(true);
      if (film.hero) {
        expect(tvFilmHeroUrl(film)).toBe(film.hero);
        const heroPath = path.join(process.cwd(), 'public', film.hero);
        expect(existsSync(heroPath), `missing hero: ${heroPath}`).toBe(true);
      }
    }
  });

  it('records a known rights bucket for every film', () => {
    const allowed = new Set(['public-domain', 'cc0', 'cc-by', 'cc-by-sa', 'no-known-copyright']);
    for (const film of tvFilms) {
      expect(allowed.has(film.license)).toBe(true);
    }
  });

  it('covers every catalog collection with at least one film', () => {
    for (const collection of tvFilmCollections) {
      expect(tvFilms.some(film => film.collection === collection.id as TvFilmCollection)).toBe(true);
    }
  });
});
