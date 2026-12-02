import { describe, expect, it } from 'vitest';
import type { DirectMovie } from '@/data/tv-direct-movies';
import { parseDirectMovieSources } from '../tv-direct-movies';

const origin = 'https://cdn.example.test';
const movie: DirectMovie = {
  id: 'direct-exemplar',
  title: { zh: '样片', en: 'Example' },
  posterUrl: '/tv/posters/direct-exemplar.webp',
  sourceOrigin: origin,
  year: 2024,
  genres: [{ zh: '科幻', en: 'Sci-Fi' }],
  tags: [{ zh: '太空旅行', en: 'Space travel' }],
};

describe('direct movie sources', () => {
  it('exposes the verified HTTPS source for a curated film', () => {
    const source = `${origin}/film/index.m3u8?token=opaque`;
    expect(parseDirectMovieSources({ [movie.id]: source, unlisted: source }, [movie], [origin])).toEqual([{
      id: movie.id,
      title: movie.title,
      posterUrl: movie.posterUrl,
      year: movie.year,
      genres: movie.genres,
      tags: movie.tags,
      previewType: 'hls',
      previewUrl: source,
      direct: true,
    }]);
  });

  it.each([
    null,
    [],
    { [movie.id]: ['https://cdn.example.test/movie.m3u8'] },
    { [movie.id]: 'http://cdn.example.test/movie.m3u8' },
    { [movie.id]: 'https://user:password@cdn.example.test/movie.m3u8' },
    { [movie.id]: 'https://cdn.example.test.attacker.test/movie.m3u8' },
    { [movie.id]: 'https://other.example.test/movie.m3u8' },
    { [movie.id]: '/movie.m3u8' },
  ])('rejects invalid or unexpected input %#', input => {
    expect(parseDirectMovieSources(input, [movie], [origin, 'https://other.example.test'])).toEqual([]);
  });

  it('rejects a source from an origin missing in the player policy', () => {
    expect(parseDirectMovieSources({ [movie.id]: `${origin}/movie.m3u8` }, [movie], [])).toEqual([]);
  });

  it('preserves validated distinct alternatives and their localized order', () => {
    const alternativeOrigin = 'https://other.example.test';
    const primary = { label: { zh: '线路一', en: 'Source 1' }, url: `${origin}/main.m3u8` };
    const alternative = { label: { zh: ' 备用 ', en: ' Alternate ' }, url: `${alternativeOrigin}/film.m3u8` };
    const data = {
      [movie.id]: [
        primary, { ...primary, label: { zh: '重复', en: 'Duplicate' } },
        { ...primary, url: 'https://unlisted.example.test/film.m3u8' },
        { ...primary, url: 'https://user:password@other.example.test/film.m3u8' },
        { ...primary, label: { zh: '没有英文' }, url: `${alternativeOrigin}/unlabeled.m3u8` },
        alternative,
      ],
    };
    expect(parseDirectMovieSources(data, [movie], [origin, alternativeOrigin])[0]).toMatchObject({
      previewUrl: primary.url,
      year: movie.year,
      genres: movie.genres,
      tags: movie.tags,
      sources: [primary, { ...alternative, label: { zh: '备用', en: 'Alternate' } }],
    });
    expect(parseDirectMovieSources(data, [movie], [origin])[0]).not.toHaveProperty('sources');
    expect(parseDirectMovieSources(data, [movie], [origin, alternativeOrigin])[0]).not.toHaveProperty('sourceOrigin');
  });

  it('does not replace an invalid primary with a different allowed origin', () => {
    const alternativeOrigin = 'https://other.example.test';
    const line = { label: { zh: '线路', en: 'Source' }, url: `${alternativeOrigin}/film.m3u8` };
    expect(parseDirectMovieSources({ [movie.id]: [line] }, [movie], [origin, alternativeOrigin])).toEqual([]);
  });
});
