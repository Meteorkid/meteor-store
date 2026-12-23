/* eslint-disable @next/next/no-img-element -- 电视旧内核不走 next/image：原生 img 最稳。 */
import { notFound } from 'next/navigation';
import { canAccessTv } from '@/lib/tv-access';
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
import TvStyle from '@/components/tv/TvStyle';
import { previewItems } from '@/lib/tv-preview';

type Lang = 'zh' | 'en';
type TvSession = { name?: string | null; email?: string | null; emailVerified?: boolean; hasTvMembership?: boolean } | null;

const ERROR_TEXT: Record<string, { zh: string; en: string }> = {
  '1': { zh: '邮箱或密码错误', en: 'Wrong email or password' },
  '2': { zh: '这个账号没有电视权限，请使用电视专用账号', en: 'This account cannot access Meteor TV' },
  '3': { zh: '邮箱还没有验证，请先在网页上完成验证', en: 'Email not verified yet' },
  '4': { zh: '尝试次数太多，请过几分钟再试', en: 'Too many attempts, try again later' },
  '5': { zh: '这个账号开了两步验证，电视端暂不支持，请先在网页上关闭', en: 'Two-factor auth is not supported on TV yet' },
  '6': { zh: '该账号已被封禁，请联系管理员', en: 'This account has been disabled' },
};

function PosterCard({ film, lang }: { film: TvFilm; lang: Lang }) {
  return (
    <button
      type="button"
      className="tv-card"
      data-focusable="1"
      data-detail={film.id}
      aria-label={`${film.title[lang]} · ${film.year}`}
    >
      <img className="tv-card-img" src={tvFilmPosterUrl(film)} alt="" />
      <span className="tv-card-title">{film.title[lang]}</span>
    </button>
  );
}

export default function TvLiteView({
  lang,
  session,
  errorCode,
  inlineAssets = false,
  previewEnabled = false,
  nonce,
  pairCode,
  pairUrl,
  pairQr,
  next,
}: {
  lang: Lang;
  session: TvSession;
  errorCode?: string;
  /** true 时由 route handler 在 shell 里内联 CSS/JS，页面本身不再带资源标签。 */
  inlineAssets?: boolean;
  previewEnabled?: boolean;
  nonce?: string;
  /** 手机扫码登录的 6 位码；未登录时由 route handler 生成。 */
  pairCode?: string;
  pairUrl?: string;
  pairQr?: string;
  /** `tv` 表示登录后进入完整的 /tv 影院；空值仍停留在兼容页。 */
  next?: 'tv';
}) {
  const copy = tvText[lang];

  if (!session) {
    const error = errorCode ? ERROR_TEXT[errorCode]?.[lang] : null;

    return (
    <div className="tv-root tv-login-root" data-tv-version="1.8.0">
      {!inlineAssets && <TvStyle />}
      <div className="tv-login-inner">
        <div className="tv-login-card">
          <p className="tv-login-brand">METEOR TV</p>
          <h1 className="tv-login-title">{lang === 'zh' ? '登录电视' : 'Sign in to TV'}</h1>
          <p className="tv-login-lede">
            {lang === 'zh'
              ? '使用电视专用账号进入私人影院。登录一次，这台电视会长期记住。'
              : 'Use the TV account to enter the private cinema. This TV stays signed in.'}
          </p>

          <p className="tv-login-hint">
            {lang === 'zh' ? '按遥控器 OK 键开始输入' : 'Press OK on the remote to start typing'}
          </p>

          {error && <p className="tv-error">{error}</p>}

          {pairCode && (
            <>
              <div className="tv-quick">
                <div className="tv-quick-copy">
                  <p className="tv-quick-kicker">
                    {lang === 'zh' ? '手机扫码登录' : 'Sign in with your phone'}
                  </p>
                  <p className="tv-quick-lede">
                    {lang === 'zh'
                      ? '用已登录 Meteor 的手机扫码，或在手机打开配对页输入下面的代码。'
                      : 'Scan with a signed-in phone, or open the pairing page and enter the code below.'}
                  </p>
                  <strong className="tv-quick-code">{pairCode}</strong>
                  {pairUrl && <p className="tv-quick-url">{pairUrl.replace(/^https?:\/\//, '')}</p>}
                  <p className="tv-quick-foot">
                    {lang === 'zh' ? '5 分钟内有效 · 授权后电视会自动刷新' : 'Valid for 5 minutes · the TV refreshes automatically'}
                  </p>
                </div>
                {pairQr && (
                  <img
                    className="tv-quick-qr"
                    src={pairQr}
                    alt={lang === 'zh' ? `扫码登录代码 ${pairCode}` : `Sign-in code ${pairCode}`}
                  />
                )}
              </div>
              <div className="tv-login-divider">
                <span>{lang === 'zh' ? '或使用电视账号密码' : 'or use the TV account password'}</span>
              </div>
            </>
          )}

          <form method="post" action="/api/tv/login">
            <input type="hidden" name="locale" value={lang} />
            {next === 'tv' && <input type="hidden" name="next" value="tv" />}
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
      {!inlineAssets && <script src="/tv-lite/tv.js" nonce={nonce} defer />}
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
  <div className="tv-root" data-tv-version="1.8.0">
    {!inlineAssets && <TvStyle />}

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
      {previewEnabled && (
        <section className="tv-section" aria-label={lang === 'zh' ? '试播' : 'Preview'}>
          <h2>{lang === 'zh' ? '试播' : 'Preview'}</h2>
          <div className="tv-actions" data-focusable-group="preview">
            {previewItems.map(item => (
              <button
                type="button" key={item.id} className="tv-btn" data-focusable="1"
                data-play={`preview-${item.id}`} data-title={item[lang]} data-preview="1"
                data-hls={item.type === 'hls' ? '1' : undefined}
                data-url={`/api/tv/preview?id=${item.id}`}
              >
                ▶ {item[lang]}
              </button>
            ))}
          </div>
        </section>
      )}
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
      <video id="tv-video" className="tv-player-video" tabIndex={-1} playsInline preload="none" />
    </div>

    {!inlineAssets && <script src="/tv-lite/tv.js" nonce={nonce} defer />}
  </div>
  );
}
