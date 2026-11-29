/* eslint-disable @next/next/no-img-element -- 本地剧照走 public/tv/posters 的动态路径，使用原生 img 即可。 */
'use client';

import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, SyntheticEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  tvFilms,
  tvFilmCollections,
  tvFilmCollectionLabel,
  tvFilmPlaybackUrl,
  tvFilmPosterUrl,
  tvFilmHeroUrl,
  tvFilmRuntime,
  tvFilmSourceUrl,
  type TvFilm,
  type TvFilmCollection,
} from '@/data/tv-films';
import { tvText } from './text';
import styles from './MeteorTv.module.css';

type FilmProgress = {
  current: number;
  duration: number;
  updatedAt: number;
};

type ProgressMap = Record<string, FilmProgress>;
type Filter = TvFilmCollection | 'all';

const STORAGE_KEY = 'meteor-tv-progress-v1';

function readProgress(): ProgressMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: ProgressMap = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const entry = value as Partial<FilmProgress>;
      const current = entry.current;
      const duration = entry.duration;
      if (typeof current !== 'number' || typeof duration !== 'number') continue;
      if (!Number.isFinite(current) || !Number.isFinite(duration)) continue;
      if (current <= 0 || duration <= 0) continue;
      result[id] = {
        current: Math.min(current, duration),
        duration,
        updatedAt: typeof entry.updatedAt === 'number' && Number.isFinite(entry.updatedAt) ? entry.updatedAt : 0,
      };
    }
    return result;
  } catch {
    return {};
  }
}

function saveProgress(value: ProgressMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // 隐私模式或存储已满时，播放本身不应受影响。
  }
}

function isStarted(value: FilmProgress | undefined): boolean {
  return Boolean(value && value.current > 8 && value.current < value.duration - 8);
}

function progressPercent(value: FilmProgress | undefined): number {
  if (!value || value.duration <= 0) return 0;
  return Math.min(100, Math.max(0, (value.current / value.duration) * 100));
}

function formatClock(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  if (hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

function accents(film: TvFilm): CSSProperties {
  return { '--film-accent': film.accent } as CSSProperties;
}

function PlayGlyph() {
  return (
    <svg className={styles.playGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M9 5.8c0-1.1 1.2-1.8 2.15-1.2l8.2 5.2c.9.55.9 1.85 0 2.4l-8.2 5.2C10.2 18.2 9 17.5 9 16.4z" />
    </svg>
  );
}

function SearchGlyph() {
  return (
    <svg className={styles.searchGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="10.5" cy="10.5" r="6.2" />
      <path d="M15.2 15.2 20 20" />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg className={styles.closeGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  );
}

function FilmCard({
  film,
  locale,
  copy,
  progress,
  onOpen,
}: {
  film: TvFilm;
  locale: 'zh' | 'en';
  copy: (typeof tvText)['zh' | 'en'];
  progress?: FilmProgress;
  onOpen: (film: TvFilm) => void;
}) {
  const percent = progressPercent(progress);
  const title = film.title[locale];
  return (
    <button
      type="button"
      className={styles.card}
      data-tv-card={film.id}
      style={accents(film)}
      onClick={() => onOpen(film)}
      aria-label={`${copy.details}: ${title}`}
    >
      <span className={styles.posterWrap}>
        {/* 每部片的 2:3 剧照来自片源抽帧，保存在 public/tv/posters。 */}
        <img
          className={styles.poster}
          src={tvFilmPosterUrl(film)}
          alt=""
          loading="eager"
          decoding="async"
        />
        <span className={styles.posterShade} aria-hidden="true" />
        <span className={styles.cardPlay} aria-hidden="true"><PlayGlyph /></span>
        {percent > 0 && (
          <span className={styles.cardProgressTrack} aria-hidden="true">
            <span className={styles.cardProgressBar} style={{ width: `${percent}%` }} />
          </span>
        )}
      </span>
      <span className={styles.cardText}>
        <strong>{title}</strong>
        <span className={styles.cardMeta}>
          {film.year} · {tvFilmRuntime(film)} · {film.genres[0]?.[locale] ?? film.collection}
        </span>
      </span>
    </button>
  );
}

function SectionHead({
  id,
  eyebrow,
  title,
  blurb,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  blurb?: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <div>
        {eyebrow && <p className={styles.sectionEyebrow}>{eyebrow}</p>}
        <h2 id={id} className={styles.sectionTitle}>{title}</h2>
        {blurb && <p className={styles.sectionBlurb}>{blurb}</p>}
      </div>
    </div>
  );
}

export default function MeteorTv({ locale: rawLocale }: { locale: string }) {
  const locale: 'zh' | 'en' = rawLocale === 'en' ? 'en' : 'zh';
  const copy = tvText[locale];
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [activeFilm, setActiveFilm] = useState<TvFilm | null>(null);
  const [playingFilm, setPlayingFilm] = useState<TvFilm | null>(null);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [progressReady, setProgressReady] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastSavedAt = useRef(0);

  useEffect(() => {
    // 放进异步回调：服务端渲染时没有 localStorage，先渲染空状态，
    // 挂载后再补上观看进度，避免 hydration 前后两套初始值。
    const timer = window.setTimeout(() => {
      setProgress(readProgress());
      setProgressReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!activeFilm && !playingFilm) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (playingFilm) setPlayingFilm(null);
      else setActiveFilm(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [activeFilm, playingFilm]);

  const featured = useMemo(() => {
    const ordered = [...tvFilms].sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
    return ordered[0] ?? tvFilms[0];
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFilms = useMemo(() => {
    return tvFilms.filter(film => {
      if (filter !== 'all' && film.collection !== filter) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        film.title.zh,
        film.title.en,
        film.originalTitle,
        film.director,
        ...film.cast,
        ...film.genres.flatMap(genre => [genre.zh, genre.en]),
        tvFilmCollectionLabel(film.collection, locale),
      ].join(' ').toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [filter, locale, normalizedQuery]);

  const continueWatching = useMemo(() => {
    if (!progressReady) return [];
    return Object.entries(progress)
      .flatMap(([id, value]) => {
        const film = tvFilms.find(item => item.id === id);
        return film && isStarted(value) ? [{ film, value }] : [];
      })
      .sort((a, b) => b.value.updatedAt - a.value.updatedAt);
  }, [progress, progressReady]);

  const collectionFilms = useMemo(() => {
    return tvFilmCollections
      .map(collection => ({
        ...collection,
        films: filteredFilms.filter(film => film.collection === collection.id),
      }))
      .filter(collection => collection.films.length > 0);
  }, [filteredFilms]);

  const isSearching = Boolean(normalizedQuery);
  const isFiltering = filter !== 'all';
  const showBrowse = !isSearching && !isFiltering;
  const activeProgress = activeFilm ? progress[activeFilm.id] : undefined;

  const openFilm = (film: TvFilm) => {
    setActiveFilm(film);
  };

  const startFilm = (film: TvFilm) => {
    setPlaybackError(false);
    setActiveFilm(null);
    setPlayingFilm(film);
  };

  const rememberProgress = (film: TvFilm, video: HTMLVideoElement, force = false) => {
    if (!force && Date.now() - lastSavedAt.current < 4000) return;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    lastSavedAt.current = Date.now();
    setProgress(previous => {
      const next: ProgressMap = {
        ...previous,
        [film.id]: {
          current: Math.min(video.currentTime, video.duration),
          duration: video.duration,
          updatedAt: Date.now(),
        },
      };
      saveProgress(next);
      return next;
    });
  };

  const handleTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (playingFilm) rememberProgress(playingFilm, event.currentTarget);
  };

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!playingFilm) return;
    const saved = progress[playingFilm.id];
    if (isStarted(saved)) {
      event.currentTarget.currentTime = saved.current;
    }
  };

  const handleEnded = () => {
    if (!playingFilm) return;
    setProgress(previous => {
      const next = { ...previous };
      delete next[playingFilm.id];
      saveProgress(next);
      return next;
    });
  };

  const closePlayer = () => {
    setPlaybackError(false);
    setPlayingFilm(null);
  };

  const handleCardKeyNav = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    const current = (event.target as HTMLElement).closest<HTMLElement>('[data-tv-card]');
    if (!current) return;
    const cards = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[data-tv-card]'),
    ).filter(card => card.offsetParent !== null);
    const index = cards.indexOf(current);
    if (index === -1) return;
    const step = key === 'ArrowLeft' ? -1 : key === 'ArrowRight' ? 1 : key === 'ArrowUp' ? -4 : 4;
    const next = cards[Math.min(cards.length - 1, Math.max(0, index + step))];
    if (!next || next === current) return;
    event.preventDefault();
    next.focus();
  };

  return (
    <div className={styles.tv} id="top" onKeyDown={handleCardKeyNav}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.shell}>
        <header className={styles.masthead}>
          <div className={styles.mastheadCopy}>
            <p className={`t-eyebrow ${styles.eyebrow}`}>{copy.eyebrow}</p>
            <h1 className={styles.wordmark}>
              Meteor <span>TV</span>
            </h1>
            <p className={styles.lede}>{copy.lede}</p>
          </div>
          <div className={styles.mastheadBadges}>
            <span className={`glass ${styles.badge}`}>{copy.adminBadge}</span>
            <span className={`glass ${styles.badge}`}>{copy.sourceBadge}</span>
          </div>
        </header>

        <section className={styles.hero} style={accents(featured)} aria-labelledby="meteor-tv-featured-title">
          <div className={styles.heroMedia} aria-hidden="true">
            <img src={tvFilmHeroUrl(featured)} alt="" fetchPriority="high" decoding="async" />
          </div>
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.heroContent}>
            <div className={styles.heroKicker}>
              <span className={styles.heroKickerLine} aria-hidden="true" />
              {copy.featuredEyebrow}
            </div>
            <h2 id="meteor-tv-featured-title" className={styles.heroTitle}>
              {featured.title[locale]}
            </h2>
            <p className={styles.heroOriginal}>{featured.originalTitle} · {featured.year}</p>
            <p className={styles.heroMeta}>
              {copy.runtime(featured.runtimeMinutes)} · {featured.genres.map(genre => genre[locale]).join(' / ')} · {copy.featuredLabel}
            </p>
            <p className={styles.heroSummary}>{featured.summary[locale]}</p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.primaryButton} onClick={() => startFilm(featured)}>
                <span aria-hidden="true"><PlayGlyph /></span>
                {progress[featured.id] && isStarted(progress[featured.id]) ? copy.resume : copy.play}
              </button>
              <button type="button" className={styles.secondaryButton} onClick={() => openFilm(featured)}>
                {copy.details}
              </button>
            </div>
          </div>
        </section>

        <div className={styles.controls}>
          <div className={`glass ${styles.searchBox}`}>
            <span className={styles.searchIcon} aria-hidden="true"><SearchGlyph /></span>
            <input
              className={styles.searchInput}
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchLabel}
            />
          </div>
          <div className={styles.filters} role="group" aria-label={copy.collectionTitle}>
            <button
              type="button"
              className={`${styles.filterChip} ${filter === 'all' ? styles.filterActive : ''}`}
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
            >
              {copy.all}
            </button>
            {tvFilmCollections.map(collection => (
              <button
                key={collection.id}
                type="button"
                className={`${styles.filterChip} ${filter === collection.id ? styles.filterActive : ''}`}
                onClick={() => setFilter(collection.id)}
                aria-pressed={filter === collection.id}
              >
                {collection.label[locale]}
              </button>
            ))}
          </div>
        </div>

        {showBrowse && (
          <section className={styles.section} aria-labelledby="meteor-tv-continue-title">
            <SectionHead id="meteor-tv-continue-title" title={copy.continueTitle} />
            {continueWatching.length > 0 ? (
              <div className={styles.rail}>
                {continueWatching.map(({ film, value }) => (
                  <div key={film.id} className={styles.continueItem}>
                    <FilmCard
                      film={film}
                      locale={locale}
                      copy={copy}
                      progress={value}
                      onOpen={openFilm}
                    />
                    <span className={styles.continueTime}>
                      {formatClock(value.current)} / {formatClock(value.duration)} · {Math.round(progressPercent(value))}%
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.emptyNote}>{copy.continueEmpty}</p>
            )}
          </section>
        )}

        {showBrowse && (
          <section className={styles.section} aria-labelledby="meteor-tv-picks-title">
            <SectionHead
              id="meteor-tv-picks-title"
              eyebrow={copy.featuredLabel}
              title={copy.picksTitle}
              blurb={copy.picksBlurb}
            />
            <div className={styles.rail}>
              {tvFilms.slice(0, 9).map(film => (
                <FilmCard
                  key={film.id}
                  film={film}
                  locale={locale}
                  copy={copy}
                  progress={progress[film.id]}
                  onOpen={openFilm}
                />
              ))}
            </div>
          </section>
        )}

        {(isSearching || isFiltering) && (
          <section className={styles.section} aria-labelledby="meteor-tv-results-title">
            <SectionHead
              id="meteor-tv-results-title"
              title={copy.resultsTitle}
              blurb={copy.filmCount(filteredFilms.length)}
            />
            {filteredFilms.length > 0 ? (
              <div className={styles.grid}>
                {filteredFilms.map(film => (
                  <FilmCard
                    key={film.id}
                    film={film}
                    locale={locale}
                    copy={copy}
                    progress={progress[film.id]}
                    onOpen={openFilm}
                  />
                ))}
              </div>
            ) : (
              <p className={styles.emptyNote}>{copy.resultsEmpty}</p>
            )}
          </section>
        )}

        {showBrowse && collectionFilms.map(collection => (
          <section key={collection.id} className={styles.section} aria-labelledby={`meteor-tv-${collection.id}-title`}>
            <SectionHead
              id={`meteor-tv-${collection.id}-title`}
              title={collection.label[locale]}
              blurb={collection.blurb[locale]}
            />
            <div className={styles.rail}>
              {collection.films.map(film => (
                <FilmCard
                  key={film.id}
                  film={film}
                  locale={locale}
                  copy={copy}
                  progress={progress[film.id]}
                  onOpen={openFilm}
                />
              ))}
            </div>
          </section>
        ))}

        <footer className={styles.footerNote}>
          <span>{copy.adminOnlyNote}</span>
          <a href="#top" className={styles.backToTop}>{copy.backToTop} ↑</a>
        </footer>
      </div>

      {activeFilm && (
        <div
          className={styles.detailBackdrop}
          role="presentation"
          onClick={() => setActiveFilm(null)}
        >
          <div
            className={`glass-lg ${styles.detailSheet}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="meteor-tv-detail-title"
            style={accents(activeFilm)}
            onClick={event => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={() => setActiveFilm(null)}
              aria-label={copy.close}
            >
              <CloseGlyph />
            </button>
            <div className={styles.detailGrid}>
              <div className={styles.detailPosterWrap}>
                <img
                  src={tvFilmPosterUrl(activeFilm)}
                  alt=""
                  className={styles.detailPoster}
                  decoding="async"
                />
              </div>
              <div className={styles.detailBody}>
                <p className={styles.detailKicker}>{tvFilmCollectionLabel(activeFilm.collection, locale)} · {activeFilm.year}</p>
                <h2 id="meteor-tv-detail-title" className={styles.detailTitle}>{activeFilm.title[locale]}</h2>
                <p className={styles.detailOriginal}>{activeFilm.originalTitle}</p>
                <div className={styles.detailMeta}>
                  <span>{copy.runtime(activeFilm.runtimeMinutes)}</span>
                  <span>{activeFilm.genres.map(genre => genre[locale]).join(' / ')}</span>
                  <span>{copy.licenseLabel(activeFilm.license)}</span>
                </div>
                {activeProgress && isStarted(activeProgress) && (
                  <div className={styles.detailProgress}>
                    <span>{copy.progress} {formatClock(activeProgress.current)}</span>
                    <span className={styles.detailProgressTrack}>
                      <span style={{ width: `${progressPercent(activeProgress)}%` }} />
                    </span>
                  </div>
                )}
                <p className={styles.detailSummary}>{activeFilm.summary[locale]}</p>
                <div className={styles.credits}>
                  <div>
                    <span className={styles.creditLabel}>{copy.director}</span>
                    <span>{activeFilm.director}</span>
                  </div>
                  <div>
                    <span className={styles.creditLabel}>{copy.cast}</span>
                    <span>{activeFilm.cast.join(' · ')}</span>
                  </div>
                </div>
                <div className={styles.detailActions}>
                  <button type="button" className={styles.primaryButton} onClick={() => startFilm(activeFilm)}>
                    <span aria-hidden="true"><PlayGlyph /></span>
                    {activeProgress && isStarted(activeProgress) ? copy.resume : copy.play}
                  </button>
                  <a
                    className={styles.secondaryButton}
                    href={tvFilmSourceUrl(activeFilm)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.openSource}
                  </a>
                </div>
                <div className={styles.rightsBox}>
                  <span className={styles.creditLabel}>{copy.rights}</span>
                  <p>{copy.rightsNote}</p>
                  <a href={tvFilmSourceUrl(activeFilm)} target="_blank" rel="noreferrer">
                    archive.org/details/{activeFilm.archiveId}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {playingFilm && (
        <div className={styles.playerBackdrop} role="dialog" aria-modal="true" aria-label={playingFilm.title[locale]}>
          <div className={styles.playerTop}>
            <div className={styles.playerHeading}>
              <p>{playingFilm.title[locale]}</p>
              <span>{playingFilm.year} · {copy.source}: Internet Archive</span>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closePlayer}
              aria-label={copy.close}
            >
              <CloseGlyph />
            </button>
          </div>
          <video
            key={playingFilm.id}
            className={styles.playerVideo}
            src={tvFilmPlaybackUrl(playingFilm)}
            poster={tvFilmPosterUrl(playingFilm)}
            controls
            autoPlay
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onPause={event => rememberProgress(playingFilm, event.currentTarget, true)}
            onEnded={handleEnded}
            onError={() => setPlaybackError(true)}
          />
          {playbackError && (
            <div className={styles.playerError} role="alert">
              <p>{copy.playError}</p>
              <a href={tvFilmSourceUrl(playingFilm)} target="_blank" rel="noreferrer">{copy.openSource}</a>
            </div>
          )}
          <p className={styles.playerHint}>{copy.playerHint}</p>
        </div>
      )}
    </div>
  );
}
