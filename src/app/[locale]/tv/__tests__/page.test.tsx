import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTvPageSession } from '@/lib/tv-access';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import MeteorTvPage from '../page';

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
vi.mock('@/i18n/navigation', () => ({ Link: 'a' }));
vi.mock('@/components/tv/MeteorTv', () => ({
  default: ({ directFilms }: { directFilms: { previewUrl: string }[] }) => (
    <p>{directFilms.map(film => film.previewUrl).join(' ')}</p>
  ),
}));

const params = Promise.resolve({ locale: 'zh' });

afterEach(() => vi.clearAllMocks());

describe('Meteor TV direct film authorization', () => {
  it('keeps private movie sources out of the signed-out response', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue(null);
    const html = renderToStaticMarkup(await MeteorTvPage({ params }));

    expect(html).toContain('登录');
    expect(loadDirectMovies).not.toHaveBeenCalled();
  });

  it('keeps private movie sources out of unauthorized sessions', async () => {
    vi.mocked(getTvPageSession).mockResolvedValue({
      userId: '1', email: 'unlisted@example.test', emailVerified: true,
    });
    await expect(MeteorTvPage({ params })).rejects.toThrow('not found');
    expect(loadDirectMovies).not.toHaveBeenCalled();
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
    expect(renderToStaticMarkup(await MeteorTvPage({ params }))).toContain(previewUrl);
  });
});
