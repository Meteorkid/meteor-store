import { createHash } from 'node:crypto';
import { tvFilms, tvFilmCollectionLabel } from '@/data/tv-films';
import { officialTitles } from '@/data/tv-official-titles';
import { createSearchEntry, type SearchEntry } from '@/lib/search-index';
import type { Locale } from '@/i18n/routing';
import { loadDirectMovies, type DirectPlayFilm } from '@/lib/tv-direct-movies';
import { loadDirectSeries, type DirectSeries } from '@/lib/tv-direct-series';

const TV_COMMON_KEYWORDS = 'Meteor TV 影视 电影 影片 片库 剧集 电视剧 film movie cinema series';

/**
 * TV 深链使用不透明 token，避免片名出现在浏览器历史、地址栏和分享链接里。
 * token 不是访问凭证：TV 页面仍会独立校验 session 与 TV 权限。
 */
export function tvSearchToken(id: string): string {
  return createHash('sha256').update(`meteor-tv:${id}`).digest('base64url').slice(0, 18);
}

function tvHref(id: string): string {
  return `/tv?tab=search&film=${tvSearchToken(id)}`;
}

function genresText(genres: readonly { zh: string; en: string }[] | undefined, locale: Locale): string {
  return (genres ?? []).map(genre => genre[locale]).join(' ');
}

/**
 * 把 TV 深链 token 还原成页面搜索框要显示的标题。
 *
 * 只接受本站生成的 base64url token；找不到就返回 null，由页面回退到空查询。
 * 函数本身不做授权判断——调用方必须先通过 `canAccessTv`。
 */
export function resolveTvSearchToken(
  locale: Locale,
  token: string,
  catalog?: { directFilms: DirectPlayFilm[]; directSeries: DirectSeries[] },
): string | null {
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(token)) return null;
  // 直接复用当前授权目录，避免为单个深链重建全库拼音和关键词。
  if (token === tvSearchToken('tv-page')) return 'Meteor TV';
  const official = officialTitles.find(item => tvSearchToken(`tv-official-${item.id}`) === token);
  if (official) return official.title[locale];
  const film = tvFilms.find(item => tvSearchToken(`tv-film-${item.id}`) === token);
  if (film) return film.title[locale];
  const directFilms = catalog?.directFilms ?? loadDirectMovies();
  const direct = directFilms.find(item => tvSearchToken(`tv-direct-film-${item.id}`) === token);
  if (direct) return direct.title[locale];
  const series = catalog?.directSeries ?? loadDirectSeries('summary');
  return series.find(item => tvSearchToken(`tv-direct-series-${item.id}`) === token)?.title[locale] ?? null;
}

/**
 * 只给已登录且通过 `canAccessTv` 的账号使用的 TV 搜索索引。
 *
 * 这个函数不能在公开的 `getSearchContentEntries` 里调用：它包含片名和剧集
 * 元数据，未授权用户的搜索结果里绝不能出现。API 先验 session，再决定是否
 * 合并这些条目。
 */
export function getTvSearchEntries(locale: Locale): SearchEntry[] {
  const entries: SearchEntry[] = [
    createSearchEntry('Meteor TV', {
      id: 'tv-page',
      title: 'Meteor TV',
      subtitle: locale === 'en' ? 'Private screening room · Big screen' : '私人放映室 · 大屏播放',
      group: '影视',
      href: '/tv',
      keywords: 'tv 电视 大屏 播放 影视 meteor television screening room private',
      directQueries: ['tv', '电视', '影视', 'meteor tv'],
    }),
  ];

  for (const film of tvFilms) {
    const title = film.title[locale];
    entries.push(createSearchEntry(title, {
      id: `tv-film-${film.id}`,
      title,
      subtitle: `${film.year} · ${film.genres.map(genre => genre[locale]).join(' / ')} · ${tvFilmCollectionLabel(film.collection, locale)}`,
      group: '影视',
      href: tvHref(`tv-film-${film.id}`),
      keywords: [
        film.title.zh, film.title.en, film.originalTitle, film.director, ...film.cast,
        film.summary.zh, film.summary.en,
        ...film.genres.flatMap(genre => [genre.zh, genre.en]),
        tvFilmCollectionLabel(film.collection, locale), String(film.year),
        TV_COMMON_KEYWORDS,
      ].join(' ').toLowerCase(),
    }));
  }

  for (const film of loadDirectMovies()) {
    const title = film.title[locale];
    entries.push(createSearchEntry(title, {
      id: `tv-direct-film-${film.id}`,
      title,
      subtitle: [film.year, genresText(film.genres, locale), 'Meteor TV'].filter(Boolean).join(' · '),
      group: '影视',
      href: tvHref(`tv-direct-film-${film.id}`),
      keywords: [
        film.title.zh, film.title.en, film.year ?? '',
        genresText(film.genres, 'zh'), genresText(film.genres, 'en'),
        genresText(film.tags, 'zh'), genresText(film.tags, 'en'),
        TV_COMMON_KEYWORDS,
      ].join(' ').toLowerCase(),
    }));
  }

  for (const item of officialTitles) {
    const id = `tv-official-${item.id}`;
    const title = locale === 'zh' ? `名侦探柯南：${item.title.zh}` : `Detective Conan: ${item.title.en}`;
    entries.push(createSearchEntry(title, {
      id, title, group: '影视', href: tvHref(id),
      subtitle: [item.code, item.year, item.platform[locale], locale === 'zh' ? '站外页面' : 'External page'].join(' · '),
      keywords: [item.title.zh, item.title.en, item.code, item.year, item.keywords, item.platform[locale]].join(' ').toLowerCase(),
    }));
  }

  for (const series of loadDirectSeries('summary')) {
    const title = series.title[locale];
    const numbers = series.episodeNumbers ?? series.episodes.map(episode => episode.episodeNumber);
    entries.push(createSearchEntry(title, {
      id: `tv-direct-series-${series.id}`,
      title,
      subtitle: [
        series.year,
        genresText(series.genres, locale),
        locale === 'en'
          ? `${numbers.length} episode${numbers.length === 1 ? '' : 's'}`
          : `${numbers.length} 集`,
      ].filter(Boolean).join(' · '),
      group: '影视',
      href: tvHref(`tv-direct-series-${series.id}`),
      keywords: [
        series.title.zh, series.title.en, series.year ?? '',
        genresText(series.genres, 'zh'), genresText(series.genres, 'en'),
        genresText(series.tags, 'zh'), genresText(series.tags, 'en'),
        ...numbers.map(number => `第 ${number} 集 Episode ${number}`),
        TV_COMMON_KEYWORDS,
      ].join(' ').toLowerCase(),
    }));
  }

  return entries;
}
