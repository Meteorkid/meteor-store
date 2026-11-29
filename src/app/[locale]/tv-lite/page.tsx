/* eslint-disable @next/next/no-img-element, @next/next/no-css-tags -- 电视旧内核不走 next/image 和打包 CSS：原生 img 与 public 下的手写样式最稳。 */
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { canAccessTv, getTvPageSession } from '@/lib/tv-access';
import {
  tvFilms,
  tvFilmCollections,
  tvFilmHeroUrl,
  tvFilmPlaybackUrl,
  tvFilmFallbackUrl,
  tvFilmPosterUrl,
  type TvFilm,
} from '@/data/tv-films';
import { tvText } from '@/components/tv/text';

/**
 * 电视专用「低配渲染」页。
 *
 * 背景：`/[locale]/tv` 是给桌面浏览器看的，用的是 Tailwind v4 + CSS Modules：
 * 样式整段包在 `@layer` 里，颜色走 `oklch()` / `color-mix()`。电视的
 * WebView 内核版本低，这些规则会被当作非法语法整块丢弃，页面就退化成
 * 白底方块输入框。Next 16 的前端运行时在旧内核上也不保证能跑起来。
 *
 * 所以电视端单独一套：
 *   - 纯服务端渲染，页面不依赖 React hydration 才能显示；
 *   - 手写 CSS，不用 @layer / CSS 变量 / color-mix / grid-gap；
 *   - 交互用一段 ES5，只做方向键、确认键和两层遮罩；
 *   - 登录是原生 `<form>` POST，脚本全挂也能登录。
 *
 * 这里不追求桌面版的液态玻璃质感，优先保证「能显示、能操作、记得住登录」。
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Meteor TV' },
  robots: { index: false, follow: false },
};

const ERROR_TEXT: Record<string, { zh: string; en: string }> = {
  '1': { zh: '邮箱或密码错误', en: 'Wrong email or password' },
  '2': { zh: '这个账号没有电视权限，请使用电视专用账号', en: 'This account cannot access Meteor TV' },
  '3': { zh: '邮箱还没有验证，请先在网页上完成验证', en: 'Email not verified yet' },
  '4': { zh: '尝试次数太多，请过几分钟再试', en: 'Too many attempts, try again later' },
  '5': { zh: '这个账号开了两步验证，电视端暂不支持，请先在网页上关闭', en: 'Two-factor auth is not supported on TV yet' },
};

function PosterCard({ film, lang }: { film: TvFilm; lang: 'zh' | 'en' }) {
  return (
    <button
      type="button"
      className="tv-card"
      data-focusable="1"
      data-detail={film.id}
      aria-label={`${film.title[lang]} · ${film.year}`}
    >
      {/* 本地 2:3 剧照，不走 next/image：旧内核不需要额外的 JS 才能出图。 */}
      <img className="tv-card-img" src={tvFilmPosterUrl(film)} alt="" />
      <span className="tv-card-title">{film.title[lang]}</span>
    </button>
  );
}

export default async function TvLitePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ e?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang: 'zh' | 'en' = locale === 'en' ? 'en' : 'zh';
  const copy = tvText[lang];
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const session = await getTvPageSession();

  if (!session) {
    const { e } = await searchParams;
    const error = e ? ERROR_TEXT[e]?.[lang] : null;

    return (
      <div className="tv-root tv-login-root">
        <link rel="stylesheet" href="/tv-lite/tv.css" />
        <div className="tv-login-inner">
          <div className="tv-login-card">
            <p className="tv-login-brand">METEOR TV</p>
            <h1 className="tv-login-title">{lang === 'zh' ? '登录电视' : 'Sign in to TV'}</h1>
            <p className="tv-login-lede">
              {lang === 'zh'
                ? '使用电视专用账号进入私人影院。登录一次，这台电视会长期记住。'
                : 'Use the TV account to enter the private cinema. This TV stays signed in.'}
            </p>

            {error && <p className="tv-error">{error}</p>}

            <form method="post" action="/api/tv/login">
              <input type="hidden" name="locale" value={lang} />
              <label className="tv-label" htmlFor="tv-email">
                {lang === 'zh' ? '邮箱' : 'Email'}
              </label>
              <input
                className="tv-input"
                id="tv-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="username"
                autoFocus
                required
                placeholder="you@example.com"
              />
              <label className="tv-label" htmlFor="tv-password">
                {lang === 'zh' ? '密码' : 'Password'}
              </label>
              <input
                className="tv-input"
                id="tv-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
              />
              <button className="tv-submit" type="submit">
                {lang === 'zh' ? '登录' : 'Sign in'}
              </button>
            </form>

            <p className="tv-login-foot">Meteor TV · Internet Archive</p>
          </div>
        </div>
        <script src="/tv-lite/tv.js" nonce={nonce} defer />
      </div>
    );
  }

  if (!canAccessTv(session)) notFound();

  const featured = tvFilms.find(film => film.featuredOrder === 1) ?? tvFilms[0];
  const sections = [
    { id: 'picks', title: copy.picksTitle, blurb: copy.picksBlurb, films: tvFilms.slice(0, 9) },
    ...tvFilmCollections.map(collection => ({
      id: collection.id,
      title: collection.label[lang],
      blurb: collection.blurb[lang],
      films: tvFilms.filter(film => film.collection === collection.id),
    })),
  ];

  return (
    <div className="tv-root">
      <link rel="stylesheet" href="/tv-lite/tv.css" />

      <header className="tv-top">
        <div className="tv-brand">
          <span className="tv-brand-dot" aria-hidden="true" />
          METEOR TV
        </div>
        <div className="tv-top-meta">{copy.adminBadge} · {session.name || session.email}</div>
      </header>

      <section className="tv-hero">
        <img className="tv-hero-img" src={tvFilmHeroUrl(featured)} alt="" />
        <div className="tv-hero-shade" aria-hidden="true" />
        <div className="tv-hero-content">
          <p className="tv-kicker">{copy.featuredEyebrow}</p>
          <h1 className="tv-hero-title">{featured.title[lang]}</h1>
          <p className="tv-meta">
            {featured.originalTitle} · {featured.year} · {copy.runtime(featured.runtimeMinutes)} ·{' '}
            {featured.genres.map(genre => genre[lang]).join(' / ')}
          </p>
          <p className="tv-summary">{featured.summary[lang]}</p>
          <div className="tv-actions">
            <button
              type="button"
              className="tv-btn tv-btn-primary"
              data-focusable="1"
              data-play={featured.id}
              data-url={tvFilmPlaybackUrl(featured)}
              data-url-alt={tvFilmFallbackUrl(featured)}
              data-poster={tvFilmPosterUrl(featured)}
              data-title={`${featured.title[lang]} · ${featured.year}`}
            >
              ▶ {copy.play}
            </button>
            <button type="button" className="tv-btn" data-focusable="1" data-detail={featured.id}>
              {copy.details}
            </button>
          </div>
        </div>
      </section>

      <div className="tv-body">
        {sections.map(section => (
          <section className="tv-section" key={section.id}>
            <h2 className="tv-section-title">{section.title}</h2>
            {section.blurb && <p className="tv-section-blurb">{section.blurb}</p>}
            <div className="tv-rail">
              {section.films.map(film => (
                <PosterCard key={film.id} film={film} lang={lang} />
              ))}
            </div>
          </section>
        ))}

        <footer className="tv-footer">
          <span>{copy.adminOnlyNote}</span>
          <form method="post" action="/api/tv/logout" className="tv-logout-form">
            <input type="hidden" name="locale" value={lang} />
            <button type="submit" className="tv-logout" data-focusable="1">
              {lang === 'zh' ? '退出登录' : 'Sign out'}
            </button>
          </form>
        </footer>
      </div>

      {tvFilms.map(film => (
        <div
          className="tv-overlay"
          id={`detail-${film.id}`}
          key={film.id}
          role="dialog"
          aria-modal="true"
          aria-label={film.title[lang]}
        >
          <div className="tv-sheet">
            <button type="button" className="tv-close" data-close="1" data-focusable="1" aria-label={copy.close}>
              ×
            </button>
            <img className="tv-sheet-poster" src={tvFilmPosterUrl(film)} alt="" />
            <div className="tv-sheet-body">
              <p className="tv-sheet-kicker">
                {film.year} · {copy.runtime(film.runtimeMinutes)}
              </p>
              <h2 className="tv-sheet-title">{film.title[lang]}</h2>
              <p className="tv-sheet-original">{film.originalTitle}</p>
              <p className="tv-sheet-meta">
                {film.genres.map(genre => genre[lang]).join(' / ')} ·{' '}
                {film.license === 'public-domain'
                  ? lang === 'zh'
                    ? '公版'
                    : 'Public domain'
                  : lang === 'zh'
                    ? '权利状态待核'
                    : 'Rights unverified'}
              </p>
              <p className="tv-sheet-summary">{film.summary[lang]}</p>
              <div className="tv-credits">
                <p>
                  <span>{copy.director}</span>
                  {film.director}
                </p>
                <p>
                  <span>{copy.cast}</span>
                  {film.cast.join(' · ')}
                </p>
              </div>
              <div className="tv-sheet-actions">
                <button
                  type="button"
                  className="tv-btn tv-btn-primary"
                  data-focusable="1"
                  data-play={film.id}
                  data-url={tvFilmPlaybackUrl(film)}
                  data-url-alt={tvFilmFallbackUrl(film)}
                  data-poster={tvFilmPosterUrl(film)}
                  data-title={`${film.title[lang]} · ${film.year}`}
                >
                  ▶ {copy.play}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="tv-player" id="tv-player" role="dialog" aria-modal="true" aria-label="Player" tabIndex={-1}>
        <div className="tv-player-bar">
          <div className="tv-player-heading">
            <p id="tv-player-title" className="tv-player-title" />
            <span className="tv-player-sub">Internet Archive</span>
            <p className="tv-player-keys">← → 快退 / 快进 10 秒 · ↑ ↓ 音量 · OK 暂停</p>
          </div>
          <button type="button" className="tv-close" data-close="1" data-focusable="1" aria-label={copy.close}>
            ×
          </button>
        </div>
        <div className="tv-player-toast" id="tv-player-toast" aria-live="polite" />
        <video id="tv-video" className="tv-player-video" tabIndex={-1} controls playsInline preload="none" />
      </div>

      <script src="/tv-lite/tv.js" nonce={nonce} defer />
    </div>
  );
}
