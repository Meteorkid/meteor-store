import { tvFilms } from '@/data/tv-films';
import { officialTitles } from '@/data/tv-official-titles';
import { loadTvRankings } from '@/lib/tv-rankings';
import { buildTvSearchPhonetics } from '@/lib/tv/search-phonetics';
import { resolveTvSearchToken } from '@/lib/tv/search-index';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import MeteorTv from '@/components/tv/MeteorTv';
import { tvText } from '@/components/tv/text';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import { loadDirectSeries } from '@/lib/tv-direct-series';
import { loadPreviewSource, previewItems } from '@/lib/tv-preview';
import { canAccessTv, getTvPageSession } from '@/lib/tv-access';
import { buildLocalizedLoginHref } from '@/lib/login-return';
import { notFoundTitle } from '@/lib/seo';

export const dynamic = 'force-dynamic';

/**
 * Meteor TV 是私用放映室，不是公开内容页。
 *
 * 访问控制放在页面本身：未登录可跳转登录，允许已验证的管理员和
 * `TV_EMAILS` 中唯一且已验证的电视专用账号进入，其余账号直接 404。
 * 不要把它加进 Header 的公开导航、公开搜索索引和 sitemap；全站搜索里的
 * TV 单片由 API 在通过 `canAccessTv` 后单独追加，不能混进公共内容缓存。
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const session = await getTvPageSession();
  const authorized = canAccessTv(session);
  const copy = tvText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: { absolute: authorized || !session ? copy.title : notFoundTitle(locale) },
    description: authorized ? copy.lede : undefined,
    robots: { index: false, follow: false },
  };
}

export default async function MeteorTvPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const queryParams = await searchParams;
  const filmToken = typeof queryParams?.film === 'string' ? queryParams.film.slice(0, 64) : '';
  const legacyQuery = typeof queryParams?.q === 'string' ? queryParams.q.slice(0, 160) : '';
  const initialTab = (queryParams?.tab === 'search' || Boolean(filmToken)) ? 'search' as const : undefined;
  // APK 从 /tv?tv=1 进入：未登录时走电视专用的原生表单/扫码登录，
  // 登录成功后再回到完整影院，而不是把用户丢到带站点顶栏的网页登录页。
  const tvMode = queryParams?.tv === '1' || queryParams?.tv === '16';

  const session = await getTvPageSession();
  if (!session && tvMode) redirect(`/${locale}/tv-lite?next=tv`);
  const gateCopy = locale === 'en'
    ? {
        eyebrow: 'METEOR TV · PRIVATE SCREENING ROOM',
        title: 'Meteor TV',
        body: 'A private screening room for administrators and the designated TV account. Sign in to continue.',
        features: ['Curated films', 'No autoplay feed', 'Watch progress is remembered'],
        login: 'Sign in',
        back: 'Back to home',
      }
    : {
        eyebrow: 'METEOR TV · 私人放映室',
        title: 'Meteor TV',
        body: '请使用管理员账号或指定电视账号登录私人放映室。',
        features: ['精选电影片库', '没有自动播放推荐流', '记住每一部看到哪里'],
        login: '登录',
        back: '返回首页',
      };
  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="w-full max-w-sm text-center">
          <p className="t-eyebrow justify-center text-violet-300">{gateCopy.eyebrow}</p>
          <h1 className="mt-3 t-title-2 text-white">{gateCopy.title}</h1>
          <p className="mx-auto mt-2 max-w-xs t-footnote leading-6 text-white/55">{gateCopy.body}</p>
          <ul className="mx-auto mt-5 flex max-w-xs flex-wrap justify-center gap-x-3 gap-y-1.5 t-footnote text-white/40">
            {gateCopy.features.map(feature => <li key={feature} className="rounded-full border border-white/10 px-2.5 py-1">{feature}</li>)}
          </ul>
          <div className="mt-6 flex flex-col items-center gap-3">
            <a href={buildLocalizedLoginHref('/tv', locale)} className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-gray-200">{gateCopy.login}</a>
            <a href={`/${locale}`} className="inline-flex min-h-10 items-center text-xs text-white/50 underline underline-offset-4 hover:text-white/80">{gateCopy.back}</a>
          </div>
        </div>
      </div>
    );
  }
  if (!canAccessTv(session)) notFound();

  // 全库目录保留每部剧的有效集号。完整线路只在打开对应剧集时加载。
  const directFilms = loadDirectMovies();
  const directSeries = loadDirectSeries('summary');
  const initialQuery = (filmToken
    ? resolveTvSearchToken(locale === 'en' ? 'en' : 'zh', filmToken, { directFilms, directSeries })
    : null) ?? legacyQuery;

  const previews = previewItems.filter(item => loadPreviewSource(item.id)).map(item => ({
    id: `preview-${item.id}`,
    title: { zh: item.zh, en: item.en },
    previewType: item.type,
    previewUrl: `/api/tv/preview?id=${item.id}`,
    episode: /^feng-([123])$/.exec(item.id)?.[1],
  }));

  const searchPhonetics = buildTvSearchPhonetics([...tvFilms, ...directFilms, ...directSeries, ...officialTitles]);
  const rankingData = await loadTvRankings();

  return (
    <div className="min-h-screen bg-black text-white">
      <main>
        <MeteorTv locale={locale} previews={previews} directFilms={directFilms} directSeries={directSeries}
          officialTitles={officialTitles} searchPhonetics={searchPhonetics} rankingData={rankingData}
          initialQuery={initialQuery} initialTab={initialTab} tvMode={tvMode} />
      </main>
    </div>
  );
}
