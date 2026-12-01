/* eslint-disable @next/next/no-img-element -- 本地剧照走 public/tv/posters 的动态路径，使用原生 img 即可。 */
'use client';

import type { CSSProperties, SyntheticEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  tvFilms,
  tvFilmCollections,
  tvFilmCollectionLabel,
  tvFilmPlaybackUrl,
  tvFilmPosterUrl,
  tvFilmHeroUrl,
  tvFilmRuntime,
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
/** 观看历史单独存：看完了也要留在“最近播放”里，进度那份会归零。 */
const HISTORY_KEY = 'meteor-tv-history-v1';

type HistoryEntry = { lastWatchedAt: number; finished: boolean };
type HistoryMap = Record<string, HistoryEntry>;

function readHistory(): HistoryMap {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: HistoryMap = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const entry = value as Partial<HistoryEntry>;
      if (typeof entry.lastWatchedAt !== 'number' || !Number.isFinite(entry.lastWatchedAt)) continue;
      result[id] = { lastWatchedAt: entry.lastWatchedAt, finished: entry.finished === true };
    }
    return result;
  } catch {
    return {};
  }
}

function saveHistory(value: HistoryMap) {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(value));
  } catch {
    // 存不下就只在内存里保留，不影响播放。
  }
}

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

function TvGlyph() {
  return (
    <svg className={styles.tvGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="2.6" y="4.6" width="18.8" height="12.4" rx="2.6" />
      <path d="M8.2 20.2h7.6" />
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
  finished,
  wide,
  onOpen,
}: {
  film: TvFilm;
  locale: 'zh' | 'en';
  copy: (typeof tvText)['zh' | 'en'];
  progress?: FilmProgress;
  finished?: boolean;
  wide?: boolean;
  onOpen: (film: TvFilm) => void;
}) {
  const percent = progressPercent(progress);
  const title = film.title[locale];
  return (
    <button
      type="button"
      className={`${styles.card} ${wide ? styles.cardWide : ''}`}
      data-tv-card={film.id}
      data-tv-film={film.id}
      style={accents(film)}
      onClick={() => onOpen(film)}
      aria-label={`${copy.details}: ${title}`}
    >
      <span className={styles.posterWrap}>
        {/* 每部片的 2:3 剧照来自片源抽帧，保存在 public/tv/posters。 */}
        <img
          className={styles.poster}
          src={wide ? tvFilmHeroUrl(film) : tvFilmPosterUrl(film)}
          alt=""
          loading="eager"
          decoding="async"
        />
        <span className={styles.posterShade} aria-hidden="true" />
        <span className={styles.cardPlay} aria-hidden="true"><PlayGlyph /></span>
        {finished && <span className={styles.finishedBadge}>{copy.finishedLabel}</span>}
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
  const [activeTab, setActiveTab] = useState<'watch' | 'recent' | 'library' | 'search'>('watch');
  const [clock, setClock] = useState('');
  const [ambientId, setAmbientId] = useState<string | null>(null);
  const lastFocusedByRow = useRef<Record<string, string>>({});
  const [scrolled, setScrolled] = useState(false);
  const [playingFilm, setPlayingFilm] = useState<TvFilm | null>(null);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [history, setHistory] = useState<HistoryMap>({});
  const [progressReady, setProgressReady] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [runtime, setRuntime] = useState(0);
  const [chromeOn, setChromeOn] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const chromeTimer = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const detailPlayRef = useRef<HTMLButtonElement>(null);
  const detailTriggerRef = useRef<HTMLElement | null>(null);
  const overlayWasOpen = useRef(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const lastSavedAt = useRef(0);

  useEffect(() => {
    // 放进异步回调：服务端渲染时没有 localStorage，先渲染空状态，
    // 挂载后再补上观看进度，避免 hydration 前后两套初始值。
    const timer = window.setTimeout(() => {
      setProgress(readProgress());
      setHistory(readHistory());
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
    const focusTimer = window.setTimeout(() => {
      if (activeFilm) detailPlayRef.current?.focus();
      else closeButtonRef.current?.focus();
    }, 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [activeFilm, playingFilm]);

  useEffect(() => {
    if (activeFilm || playingFilm) {
      overlayWasOpen.current = true;
      return;
    }
    if (!overlayWasOpen.current) return;
    overlayWasOpen.current = false;
    // 关闭详情/播放器后回到刚才那张卡，别把焦点丢给 body。
    detailTriggerRef.current?.focus();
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

  const recentPlays = useMemo(() => {
    if (!progressReady) return [];
    return Object.entries(history)
      .flatMap(([id, value]) => {
        const film = tvFilms.find(item => item.id === id);
        if (!film) return [];
        // 已经在「继续观看」里的不重复出现，两排各自有明确含义。
        const live = progress[id];
        if (live && isStarted(live) && progressPercent(live) < 96) return [];
        return [{ film, value }];
      })
      .sort((a, b) => b.value.lastWatchedAt - a.value.lastWatchedAt)
      .slice(0, 12);
  }, [history, progress, progressReady]);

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
  const ambientFilm = (ambientId && tvFilms.find(film => film.id === ambientId)) || featured;

  const openFilm = (film: TvFilm) => {
    detailTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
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
    const watchedAt = Date.now();
    setProgress(previous => {
      const next: ProgressMap = {
        ...previous,
        [film.id]: {
          current: Math.min(video.currentTime, video.duration),
          duration: video.duration,
          updatedAt: watchedAt,
        },
      };
      saveProgress(next);
      return next;
    });
    setHistory(previous => {
      if (previous[film.id]?.finished && video.currentTime < video.duration - 8) {
        // 重看已看完的片子：保留历史顺序，但重新算作未看完。
        const next = { ...previous, [film.id]: { lastWatchedAt: watchedAt, finished: false } };
        saveHistory(next);
        return next;
      }
      const next = { ...previous, [film.id]: { lastWatchedAt: watchedAt, finished: previous[film.id]?.finished === true } };
      saveHistory(next);
      return next;
    });
  };

  const revealChrome = (autoHide = true) => {
    setChromeOn(true);
    if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
    if (!autoHide) return;
    chromeTimer.current = window.setTimeout(() => setChromeOn(false), 3800);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
    revealChrome();
  };

  const seekBy = (delta: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.max(0, Math.min(video.duration - 1, video.currentTime + delta));
    revealChrome();
  };

  const handleTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    setPlayhead(video.currentTime);
    if (playingFilm) rememberProgress(playingFilm, video);
  };

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    setRuntime(event.currentTarget.duration || 0);
    if (!playingFilm) return;
    const saved = progress[playingFilm.id];
    if (isStarted(saved)) {
      event.currentTarget.currentTime = saved.current;
    }
  };

  const handleEnded = () => {
    if (!playingFilm) return;
    const film = playingFilm;
    setProgress(previous => {
      const entry = previous[film.id];
      if (!entry) return previous;
      const next: ProgressMap = { ...previous, [film.id]: { ...entry, current: entry.duration, updatedAt: Date.now() } };
      saveProgress(next);
      return next;
    });
    setHistory(previous => {
      const next: HistoryMap = { ...previous, [film.id]: { lastWatchedAt: Date.now(), finished: true } };
      saveHistory(next);
      return next;
    });
  };

  const clearHistory = () => {
    setProgress({});
    setHistory({});
    saveProgress({});
    saveHistory({});
  };

  useEffect(() => {
    // tvOS 顶栏右上角是时间，不是站点标语。
    const tick = () => {
      const now = new Date();
      setClock(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    };
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    // tvOS 的顶栏会随位置换高亮，并且滚出首屏后变实心，别让 hero 的残影从栏后透出来。
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      // 搜索框在首屏下方，不算一个“页”，只按片库/最近播放两段判定。
      const marks: Array<['recent' | 'library', string]> = [
        ['library', 'meteor-tv-library'],
        ['recent', document.getElementById('meteor-tv-recent') ? 'meteor-tv-recent' : 'meteor-tv-continue'],
      ];
      const line = window.scrollY + 140;
      let next: 'watch' | 'recent' | 'library' | 'search' = 'watch';
      for (const [key, id] of marks) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top + window.scrollY <= line) {
          next = key;
          break;
        }
      }
      setActiveTab(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // 首屏图片/字体陆续撑开高度，前两秒多算几次，别让高亮停在错的分段上。
    const timers = [300, 900, 1800].map(delay => window.setTimeout(onScroll, delay));
    window.addEventListener('load', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
      timers.forEach(timer => window.clearTimeout(timer));
    };
  }, []);

  // tvOS 的 tab 是直接切过去，不做网页式平滑滚动；老 WebView 对 smooth 支持也不稳。
  const scrollToId = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const node = document.getElementById(id);
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top, behavior: 'auto' });
  };

  useEffect(() => {
    if (!playingFilm) return;
    const firstHide = window.setTimeout(() => setChromeOn(false), 3800);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        seekBy(-10);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        seekBy(10);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        togglePlay();
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        revealChrome();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(firstHide);
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playingFilm]);

  const closePlayer = () => {
    setPlaybackError(false);
    setPlayingFilm(null);
  };

  useEffect(() => {
    // 播放器/详情是整屏浮层：锁住页面滚动，返回键才能被 APK 当成关闭浮层。
    if (!playingFilm && !activeFilm) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [playingFilm, activeFilm]);

  useEffect(() => {
    if (playingFilm || activeFilm) return;
    const onKey = (event: KeyboardEvent) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
      const active = document.activeElement;
      if (active && active !== document.body && active !== document.documentElement) return;
      const first = document.querySelector<HTMLElement>('[data-tv-tab]');
      if (!first) return;
      event.preventDefault();
      first.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playingFilm, activeFilm]);

  const handleCardKeyNav = (event: KeyboardEvent) => {
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    // 播放器自己处理方向键；详情浮层里只在浮层按钮之间走，不能穿透到背后的卡片。
    if (playingFilm) return;
    if (activeFilm) {
      const dialog = document.querySelector<HTMLElement>('[role="dialog"][aria-modal="true"]');
      const items = dialog
        ? Array.from(dialog.querySelectorAll<HTMLElement>('button, [href], input')).filter(item => item.offsetParent !== null)
        : [];
      if (!items.length) return;
      event.preventDefault();
      const index = items.indexOf(document.activeElement as HTMLElement);
      const step = key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1;
      items[(index + step + items.length) % items.length]?.focus();
      return;
    }
    // APK 把事件 dispatch 在 window 上，event.target 往往不是真正获得焦点的元素。
    // 一律以 document.activeElement 为准，否则会在主视觉按钮上原地打转。
    const activeElement = document.activeElement;
    const target = activeElement instanceof HTMLElement
      && activeElement !== document.body
      && activeElement !== document.documentElement
      ? activeElement
      : (event.target instanceof HTMLElement ? event.target : null);
    if (!(target instanceof HTMLElement) || target === document.body || target === document.documentElement) return;
    // 电视上搜索框是焦点陷阱：上下键要能退回片库和导航。
    if (target.tagName === 'INPUT') {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        const next = document.querySelector<HTMLElement>(key === 'ArrowDown' ? '[data-tv-card]' : '[data-tv-tab]');
        next?.focus();
      }
      return;
    }
    const current = target.closest<HTMLElement>('[data-tv-card]');
    if (!current) {
      // 顶部导航不在卡片序列里：下键落到当前视口里的那一行，而不是永远跳回主视觉。
      if (key === 'ArrowDown') {
        event.preventDefault();
        const rails = Array.from(document.querySelectorAll<HTMLElement>('[data-tv-rail]'));
        const inView = rails.find(rail => {
          const box = rail.getBoundingClientRect();
          return box.top < window.innerHeight * 0.85 && box.bottom > 80;
        });
        const rail = inView ?? rails[0];
        const cards = rail
          ? Array.from(rail.querySelectorAll<HTMLElement>('[data-tv-card]')).filter(card => card.offsetParent !== null)
          : [];
        const rememberedId = rail ? lastFocusedByRow.current[rail.getAttribute('data-tv-rail') ?? ''] : null;
        const targetCard = (rememberedId && cards.find(card => card.getAttribute('data-tv-card') === rememberedId)) || cards[0];
        targetCard?.focus();
      }
      return;
    }
    const currentRail = current.closest<HTMLElement>('[data-tv-rail]');
    const railCards = currentRail
      ? Array.from(currentRail.querySelectorAll<HTMLElement>('[data-tv-card]'))
          .filter(card => card.offsetParent !== null)
      : [current];
    const rect = current.getBoundingClientRect();
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';

    // 左右只在本 row 内走（Norigin/LRUD 的做法：同一条轨道不跨行），到边就停住。
    if (horizontal) {
      event.preventDefault();
      let best: HTMLElement | null = null;
      let bestScore = Number.POSITIVE_INFINITY;
      for (const card of railCards) {
        if (card === current) continue;
        const box = card.getBoundingClientRect();
        const forward = key === 'ArrowRight' ? box.left - rect.left : rect.left - box.left;
        if (forward <= 4) continue;
        const overlap = Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top);
        if (overlap < Math.min(box.height, rect.height) * 0.5) continue;
        if (Math.abs(forward) < bestScore) {
          bestScore = Math.abs(forward);
          best = card;
        }
      }
      best?.focus();
      return;
    }

    // 上下按整页的 row 移动；进入一行时优先回到这行上次停留的卡片（focus memory）。
    event.preventDefault();
    const direction = key === 'ArrowDown' ? 1 : -1;
    const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-tv-rail]'))
      .filter(rail => rail !== currentRail && rail.offsetParent !== null)
      .map(rail => ({ rail, box: rail.getBoundingClientRect() }))
      .filter(({ box }) => direction === 1
        ? box.top >= rect.bottom - 8
        : box.bottom <= rect.top + 8);
    if (rows.length === 0) {
      if (direction === -1) document.querySelector<HTMLElement>('[data-tv-tab]')?.focus();
      return;
    }
    rows.sort((a, b) => {
      const gapA = direction === 1 ? a.box.top - rect.bottom : rect.top - a.box.bottom;
      const gapB = direction === 1 ? b.box.top - rect.bottom : rect.top - b.box.bottom;
      return gapA - gapB;
    });
    const targetRow = rows[0].rail;
    const candidates = Array.from(targetRow.querySelectorAll<HTMLElement>('[data-tv-card]'))
      .filter(card => card.offsetParent !== null);
    const rememberedId = lastFocusedByRow.current[targetRow.getAttribute('data-tv-rail') ?? ''];
    const remembered = rememberedId
      ? candidates.find(card => card.getAttribute('data-tv-card') === rememberedId)
      : null;
    if (remembered) {
      remembered.focus();
      return;
    }
    const centerX = rect.left + rect.width / 2;
    let nearest: HTMLElement | null = candidates[0] ?? null;
    let nearestScore = Number.POSITIVE_INFINITY;
    for (const card of candidates) {
      const box = card.getBoundingClientRect();
      const score = Math.abs(box.left + box.width / 2 - centerX);
      if (score < nearestScore) {
        nearestScore = score;
        nearest = card;
      }
    }
    nearest?.focus();
  };

  const handleFocusCapture = (event: React.FocusEvent<HTMLElement>) => {
    const card = event.target.closest<HTMLElement>('[data-tv-card]');
    if (!card) return;
    const rail = card.closest<HTMLElement>('[data-tv-rail]');
    if (rail) {
      lastFocusedByRow.current[rail.getAttribute('data-tv-rail') ?? ''] = card.getAttribute('data-tv-card') ?? '';
    }
    setAmbientId(card.getAttribute('data-tv-film'));
    // scrollIntoView 会被 rail 的横向滚动容器截住（overflow-x:auto 时另一轴也变成 auto），
    // 电视上表现为焦点移走了、画面却停在原地。这里显式算页面与 rail 的滚动量。
    if (card.hasAttribute('data-tv-film')) {
      const rect = card.getBoundingClientRect();
      const bottomSafe = window.innerHeight - 140;
      const rail = card.closest<HTMLElement>('[data-tv-rail]');
      const section = rail?.closest<HTMLElement>('section') ?? null;
      const sectionTop = section ? section.getBoundingClientRect().top : rect.top;
      if (rect.top < 96 || rect.bottom > bottomSafe) {
        // 进入一行时把这一段的标题一起顶到顶栏下方，tvOS / Plex 都是这个构图。
        window.scrollTo({
          top: Math.max(0, window.scrollY + sectionTop - 104),
          behavior: 'smooth',
        });
      }
      if (rail && rail.scrollWidth > rail.clientWidth + 4) {
        const railRect = rail.getBoundingClientRect();
        const pad = 72;
        if (rect.left < railRect.left + pad) {
          rail.scrollBy({ left: rect.left - railRect.left - pad, behavior: 'smooth' });
        } else if (rect.right > railRect.right - pad) {
          rail.scrollBy({ left: rect.right - railRect.right + pad, behavior: 'smooth' });
        }
      }
    }
  };

  useEffect(() => {
    // APK 用 window.dispatchEvent 转发遥控方向键，监听必须挂在 window 上，
    // 挂在页面容器里收不到（1.4.0 之前就是这样）。
    window.addEventListener('keydown', handleCardKeyNav);
    return () => window.removeEventListener('keydown', handleCardKeyNav);
  });

  return (
    <div className={styles.tv} id="top" onFocusCapture={handleFocusCapture}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true">
        <img key={ambientFilm.id} src={tvFilmHeroUrl(ambientFilm)} alt="" />
      </div>
      <header className={`${styles.topbar} ${scrolled ? styles.topbarSolid : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandGlyph} aria-hidden="true"><TvGlyph /></span>
          <span className={styles.brandName}>Meteor TV</span>
        </div>
        <nav className={styles.tabs} aria-label={copy.navAria}>
          <button
            type="button"
            data-tv-tab
            className={`${styles.tab} ${activeTab === 'watch' ? styles.tabActive : ''}`}
            aria-current={activeTab === 'watch' ? 'page' : undefined}
            onClick={() => scrollToId('top')}
          >
            {copy.navWatch}
          </button>
          <button
            type="button"
            className={`${styles.tab} ${activeTab === 'recent' ? styles.tabActive : ''}`}
            aria-current={activeTab === 'recent' ? 'page' : undefined}
            onClick={() => scrollToId(recentPlays.length > 0 ? 'meteor-tv-recent' : 'meteor-tv-continue')}
          >
            {copy.navRecent}
          </button>
          <button
            type="button"
            className={`${styles.tab} ${activeTab === 'library' ? styles.tabActive : ''}`}
            aria-current={activeTab === 'library' ? 'page' : undefined}
            onClick={() => scrollToId('meteor-tv-library')}
          >
            {copy.navLibrary}
          </button>
          <button
            type="button"
            className={`${styles.tab} ${activeTab === 'search' ? styles.tabActive : ''}`}
            aria-current={activeTab === 'search' ? 'page' : undefined}
            onClick={() => {
              scrollToId('meteor-tv-search');
              searchRef.current?.focus();
            }}
          >
            {copy.navSearch}
          </button>
        </nav>
        <span className={styles.topbarMeta}>{clock}</span>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} style={accents(featured)} aria-labelledby="meteor-tv-featured-title">
          <div className={styles.heroMedia} aria-hidden="true">
            <img src={tvFilmHeroUrl(featured)} alt="" fetchPriority="high" decoding="async" />
          </div>
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <p className={styles.heroKicker}>{copy.featuredEyebrow}</p>
              <h1 id="meteor-tv-featured-title" className={styles.heroTitle}>
                {featured.title[locale]}
              </h1>
              <p className={styles.heroMetaSolid}>
                {featured.originalTitle} · {featured.year} · {copy.runtime(featured.runtimeMinutes)} · {featured.genres.map(genre => genre[locale]).join(' / ')}
              </p>
              <p className={styles.heroSummary}>{featured.summary[locale]}</p>
              <div className={styles.heroActions} data-tv-rail="hero">
                <button type="button" data-tv-card="hero-play" className={styles.primaryButton} onClick={() => startFilm(featured)}>
                  <span aria-hidden="true"><PlayGlyph /></span>
                  {progress[featured.id] && isStarted(progress[featured.id]) ? copy.resume : copy.play}
                </button>
                <button type="button" data-tv-card="hero-detail" className={styles.secondaryButton} onClick={() => openFilm(featured)}>
                  {copy.details}
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.body}>
          <div className={styles.controls} id="meteor-tv-search">
            <div className={styles.searchBox}>
              <span className={styles.searchIcon} aria-hidden="true"><SearchGlyph /></span>
              <input
                ref={searchRef}
                className={styles.searchInput}
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchLabel}
                onFocus={() => setActiveTab('search')}
                onBlur={() => setActiveTab('watch')}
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

          {showBrowse && continueWatching.length > 0 && (
            <section className={styles.section} id="meteor-tv-continue" aria-labelledby="meteor-tv-continue-title">
              <SectionHead id="meteor-tv-continue-title" title={copy.continueTitle} />
              <div className={`${styles.rail} ${styles.railWide}`} data-tv-rail="continue">
                {continueWatching.map(({ film, value }) => (
                  <div key={film.id} className={styles.continueItem}>
                    <FilmCard
                      film={film}
                      locale={locale}
                      copy={copy}
                      progress={value}
                      wide
                      onOpen={openFilm}
                    />
                    <span className={styles.continueTime}>
                      {formatClock(value.current)} / {formatClock(value.duration)} · {Math.round(progressPercent(value))}%
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {showBrowse && recentPlays.length > 0 && (
            <section className={styles.section} id="meteor-tv-recent" aria-labelledby="meteor-tv-recent-title">
              <div className={styles.sectionHead}>
                <h2 id="meteor-tv-recent-title" className={styles.sectionTitle}>{copy.recentTitle}</h2>
                <button type="button" className={styles.ghostButton} onClick={clearHistory}>
                  {copy.recentClear}
                </button>
              </div>
              <div className={styles.rail} data-tv-rail="recent">
                {recentPlays.map(({ film, value }) => (
                  <FilmCard
                    key={film.id}
                    film={film}
                    locale={locale}
                    copy={copy}
                    progress={progress[film.id]}
                    finished={value.finished}
                    onOpen={openFilm}
                  />
                ))}
              </div>
            </section>
          )}

          {showBrowse && (
            <div id="meteor-tv-library">
              <section className={styles.section} aria-labelledby="meteor-tv-picks-title">
                <SectionHead
                  id="meteor-tv-picks-title"
                  eyebrow={copy.featuredLabel}
                  title={copy.picksTitle}
                  blurb={copy.picksBlurb}
                />
                <div className={styles.rail} data-tv-rail="picks">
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

              {collectionFilms.map(collection => (
                <section key={collection.id} className={styles.section} aria-labelledby={`meteor-tv-${collection.id}-title`}>
                  <SectionHead
                    id={`meteor-tv-${collection.id}-title`}
                    title={collection.label[locale]}
                    blurb={collection.blurb[locale]}
                  />
                  <div className={styles.rail} data-tv-rail={`collection-${collection.id}`}>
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
            </div>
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

        </div>
      </main>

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
                  <button ref={detailPlayRef} type="button" className={styles.primaryButton} onClick={() => startFilm(activeFilm)}>
                    <span aria-hidden="true"><PlayGlyph /></span>
                    {activeProgress && isStarted(activeProgress) ? copy.resume : copy.play}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {playingFilm && (
        <div className={styles.playerBackdrop} role="dialog" aria-modal="true" aria-label={playingFilm.title[locale]}>
          <video
            key={playingFilm.id}
            className={styles.playerVideo}
            src={tvFilmPlaybackUrl(playingFilm)}
            poster={tvFilmHeroUrl(playingFilm)}
            ref={videoRef}
            autoPlay
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onDurationChange={event => setRuntime(event.currentTarget.duration || 0)}
            onPlay={() => { setPaused(false); revealChrome(); }}
            onPause={event => {
              setPaused(true);
              rememberProgress(playingFilm, event.currentTarget, true);
              revealChrome(false);
            }}
            onEnded={handleEnded}
            onError={() => setPlaybackError(true)}
            onClick={() => (chromeOn ? setChromeOn(false) : revealChrome())}
          />
          <div className={`${styles.playerChrome} ${chromeOn || paused ? styles.playerChromeOn : ''}`}>
            <div className={styles.playerChromeTop}>
              <div>
                <strong>{playingFilm.title[locale]}</strong>
                <span>{playingFilm.year} · {playingFilm.originalTitle}</span>
              </div>
              <button
                type="button"
                className={styles.playerClose}
                onClick={closePlayer}
                aria-label={copy.close}
              >
                <CloseGlyph />
              </button>
            </div>
            {paused && !playbackError && (
              <span className={styles.playerPauseGlyph} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="86" height="86" fill="currentColor"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg>
              </span>
            )}
            <div className={styles.playerBar}>
              <button type="button" className={styles.playerToggle} onClick={togglePlay} tabIndex={-1} aria-label={paused ? '播放' : '暂停'}>
                {paused ? <PlayGlyph /> : <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>}
              </button>
              <span className={styles.playerClock}>{formatClock(playhead)}</span>
              <span className={styles.playerTrack} aria-hidden="true">
                <span
                  className={styles.playerFill}
                  style={{ width: `${runtime > 0 ? Math.min(100, (playhead / runtime) * 100) : 0}%` }}
                />
              </span>
              <span className={styles.playerClock}>{formatClock(runtime)}</span>
            </div>
          </div>
          {playbackError && (
            <div className={styles.playerError} role="alert">
              <p>{copy.playError}</p>

            </div>
          )}
        </div>
      )}
    </div>
  );
}
