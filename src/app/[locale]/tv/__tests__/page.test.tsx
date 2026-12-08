import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTvPageSession } from '@/lib/tv-access';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import { loadDirectSeries } from '@/lib/tv-direct-series';
import MeteorTvPage from '../page';
import { tvSearchToken } from '@/lib/tv/search-index';

vi.mock('next-intl/server', () => ({ setRequestLocale: vi.fn() }));
vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('not found');
  },
}));
vi.mock('@/lib/tv-access', () => ({
  getTvPageSession: vi.fn(),
  canAccessTv: (session: { email?: string } | null) => session?.email === 'tv@example.test',
}));
vi.mock('@/lib/tv-preview', () => ({
  previewItems: [],
  loadPreviewSource: vi.fn(),
}));
vi.mock('@/lib/tv-direct-movies', () => ({
  loadDirectMovies: vi.fn(),
}));
vi.mock('@/lib/tv-direct-series', () => ({ loadDirectSeries: vi.fn() }));
vi.mock('@/components/tv/MeteorTv', () => ({
  default: ({ directFilms, directSeries, initialQuery }: {
    directFilms: { previewUrl: string }[];
    directSeries: { episodes: { previewUrl: string }[] }[];
    initialQuery?: string;
  }) => (
    <p>{initialQuery} {[...directFilms, ...directSeries.flatMap(series => series.episodes)].map(film => film.previewUrl).join(' ')}</p>
  ),
}));

const params = Promise.resolve({ locale: 'zh' });

afterEach(() => vi.clearAllMocks());

describe('Meteor TV direct film authorization', () => {
  it('keeps private movie sources out of the signed-out response', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue(null);
    const html = renderToStaticMarkup(await MeteorTvPage({ params }));

    expect(html).toContain('登录');
    expect(html).toContain('href="/zh/login?next=%2Ftv"');
    expect(loadDirectMovies).not.toHaveBeenCalled();
    expect(loadDirectSeries).not.toHaveBeenCalled();
  });

  it('keeps private movie sources out of unauthorized sessions', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue({
      userId: '1', email: 'unlisted@example.test', emailVerified: true,
    });
    await expect(MeteorTvPage({ params })).rejects.toThrow('not found');
    expect(loadDirectMovies).not.toHaveBeenCalled();
    expect(loadDirectSeries).not.toHaveBeenCalled();
  });

  it('decodes opaque film token only after authorization', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue({
      userId: '1', email: 'tv@example.test', emailVerified: true,
    });
    vi.mocked(loadDirectMovies).mockReturnValue([]);
    vi.mocked(loadDirectSeries).mockReturnValue([]);
    const searchParams = Promise.resolve({ film: tvSearchToken('tv-film-metropolis') });
    const html = renderToStaticMarkup(await MeteorTvPage({ params, searchParams }));
    expect(html).toContain('大都会');
  });

  it('loads direct sources only after allowing a private session', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue({
      userId: '1', email: 'tv@example.test', emailVerified: true,
    });
    const previewUrl = 'https://media.example.test/movie.m3u8';
    vi.mocked(loadDirectMovies).mockReturnValue([{
      id: 'direct-example', title: { zh: '样片', en: 'Example' },
      posterUrl: '/tv/posters/direct-example.webp', previewType: 'hls', previewUrl, direct: true,
    }]);
    const episodeUrl = 'https://media.example.test/episode.m3u8';
    const title = { zh: '样片', en: 'Example' };
    const posterUrl = '/tv/posters/series-example.webp';
    vi.mocked(loadDirectSeries).mockReturnValue([{
      id: 'series-example', title, posterUrl,
      episodes: [{
        id: 'series-example-ep-1', title, posterUrl, previewType: 'hls', previewUrl: episodeUrl, direct: true,
        seriesId: 'series-example', episode: '1', episodeNumber: 1,
      }],
    }]);
    const html = renderToStaticMarkup(await MeteorTvPage({ params }));
    expect(html).toContain(previewUrl);
    expect(html).toContain(episodeUrl);
  });
});
