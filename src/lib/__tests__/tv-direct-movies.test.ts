import { describe, expect, it } from 'vitest';
import type { DirectMovie } from '@/data/tv-direct-movies';
import { parseDirectMovieSources } from '../tv-direct-movies';

const origin = 'https://cdn.example.test';
const movie: DirectMovie = {
  id: 'direct-exemplar',
  title: { zh: '样片', en: 'Example' },
  posterUrl: '/tv/posters/direct-exemplar.webp',
  sourceOrigin: origin,
};

describe('direct movie sources', () => {
  it('exposes the verified HTTPS source for a curated film', () => {
    const source = `${origin}/film/index.m3u8?token=opaque`;
    expect(parseDirectMovieSources({ [movie.id]: source, unlisted: source }, [movie], [origin])).toEqual([{
      id: movie.id,
      title: movie.title,
      posterUrl: movie.posterUrl,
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
});
