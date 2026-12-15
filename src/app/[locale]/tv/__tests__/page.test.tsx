import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTvPageSession } from '@/lib/tv-access';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import { loadDirectSeries, type DirectSeries } from '@/lib/tv-direct-series';
import MeteorTvPage from '../page';
import { tvSearchToken } from '@/lib/tv/search-index';

vi.mock('next-intl/server', () => ({ setRequestLocale: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(`redirect: ${url}`);
  },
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
  default: ({ directFilms, directSeries, initialQuery, officialTitles }: {
    officialTitles?: { href: string }[];
    directFilms: { previewUrl: string }[];
    directSeries: { episodes: { previewUrl: string }[] }[];
    initialQuery?: string;
  }) => (
    <p>{initialQuery} {[...directFilms, ...directSeries.flatMap(series => series.episodes)].map(film => film.previewUrl).join(' ')}
      {officialTitles?.map(item => item.href).join(' ')}
    </p>
  ),
}));

const params = Promise.resolve({ locale: 'zh' });

afterEach(() => vi.clearAllMocks());

describe('Meteor TV direct film authorization', () => {
  it('redirects a signed-out television to the dedicated pairing page without reading the catalogue', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue(null);
    const searchParams = Promise.resolve({ tv: '1' });
    await expect(MeteorTvPage({ params, searchParams })).rejects.toThrow('redirect: /zh/tv-lite?next=tv');
    expect(loadDirectMovies).not.toHaveBeenCalled();
    expect(loadDirectSeries).not.toHaveBeenCalled();
  });

  it('keeps private movie sources out of the signed-out response', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue(null);
    const html = renderToStaticMarkup(await MeteorTvPage({ params }));

    expect(html).toContain('登录');
    expect(html).not.toContain('/bangumi/');
    expect(html).not.toContain('conan-movie.jp');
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
    expect(html).toContain('https://www.conan-movie.jp/2026/');
    expect(loadDirectMovies).toHaveBeenCalledTimes(1);
    expect(loadDirectSeries).toHaveBeenCalledTimes(1);
    expect(loadDirectSeries).toHaveBeenCalledWith('summary');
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
    vi.mocked(loadDirectSeries).mockReturnValue(Array.from({ length: 601 }, (_, index): DirectSeries => ({
      id: `series-${index}`, title, posterUrl, episodeNumbers: [1, 4],
      episodes: [{
        id: `series-${index}-ep-1`, title, posterUrl, previewType: 'hls', previewUrl: `${episodeUrl}?index=${index}`, direct: true,
        seriesId: `series-${index}`, episode: '1', episodeNumber: 1,
      }],
    })));
    const html = renderToStaticMarkup(await MeteorTvPage({ params }));
    expect(html).toContain(previewUrl);
    expect(html).toContain(`${episodeUrl}?index=600`);
  });
});
