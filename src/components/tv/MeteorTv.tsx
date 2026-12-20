/* eslint-disable @next/next/no-img-element -- 本地剧照走 public/tv/posters 的动态路径，使用原生 img 即可。 */
'use client';

import type Hls from 'hls.js';
import type { CSSProperties, PointerEvent as ReactPointerEvent, SyntheticEvent } from 'react';
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  tvFilms,
  tvFilmCollectionLabel,
  tvFilmPlaybackUrl,
  tvFilmPosterUrl,
  tvFilmHeroUrl,
  tvFilmRuntime,
  type TvFilm,
} from '@/data/tv-films';
import {
  tvChannels,
  tvLiveChannels,
  tvLiveGroupLabels,
  type TvChannel,
  type TvChannelId,
  type TvLiveChannel,
} from '@/data/tv-channels';
import {
  buildChannelSchedule,
  buildQueueSchedule,
  formatChannelTime,
  getChannelById,
  nextChannelFilm,
  nextQueueFilm,
  type TvChannelSchedule,
} from '@/lib/tv/channel-schedule';
import {
  emptyTvWatchData,
  filterTvHistory,
  mergeTvWatchData,
  normalizeTvWatchData,
  serializeTvWatchData,
  type TvHistoryEntry,
  type TvProgressEntry,
  type TvWatchData,
} from '@/lib/tv/watch-state';
import type { DirectMovieSource, DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';
import { episodeCount, episodeReference, fetchDirectPlayback, getEpisodeNumbers, indexWatchedEpisodes, isStarted, selectedEpisodeNumber, type WatchedEpisode } from './series-playback';
import { matchesOfficialTitle, matchesTvFilm, normalizeTvQuery, type TvSearchPhonetics } from './film-search';
import { resolveTvNavigationState } from './search-navigation';
import { getTvLibraryKind, getTvLibraryTags, matchesTvLibraryFilters, tvLibraryKinds, tvLibraryTagKey, type TvLibraryKind } from './library-filters';
import { rankTvRecommendations } from './tv-recommendations';
import { buildTvRanking, type RankingEntry, type RankingFilm, type RankingPeriod } from './tv-ranking';
import type { TvRankingData } from '@/data/tv-rankings';
import type { OfficialTitle } from '@/data/tv-official-titles';
import { qualityChoices, type QualityChoice } from './playback-quality';
import { playbackSourceLabel, probePlaybackSource, type PlaybackSourceStatus } from './playback-source-status';
import { tvText } from './text';
import { SEEK_REPEAT_MS, seekStepForHold, seekTarget, stepVolume } from './playback-time';
import {
  isPlayerDoubleTap,
  playerSwipePreview,
  playerVolumePreview,
  type PlayerSwipePreview,
  type PlayerTap,
  type PlayerVolumePreview,
} from './player-gestures';
import LiveChannelDialog from './LiveChannelDialog';
import OfficialShelf from './OfficialShelf';
import styles from './MeteorTv.module.css';

type FilmProgress = TvProgressEntry;
type HistoryEntry = TvHistoryEntry;
type ProgressMap = Record<string, FilmProgress>;
type FilmLabel = TvFilm['genres'][number];
type Tab = 'watch' | 'channels' | 'library' | 'ranking' | 'history' | 'search';
type RandomMode = 'all' | 'unwatched' | 'short';
type PlaybackContext =
  | { kind: 'vod' }
  | { kind: 'channel'; channelId: TvChannelId; channelName: string; offsetSeconds: number };
type StartFilmOptions = {
  /** 自动接下一集时保留“只听音频”和站内小窗，不把用户拉回普通全屏。 */
  preservePlayerModes?: boolean;
  /** startFilm 会重置旧的提示，这里在重置后重新显示。 */
  hint?: string;
  /** 自动接播取线路失败时，恢复当前视频的结束状态。 */
  onUnavailable?: () => void;
};
type PlayerGestureStart = {
  pointerId: number;
  startX: number;
  startY: number;
  startVolume: number;
  /** 鼠标右键长按也能像触屏长按一样临时倍速，但不触发点击暂停。 */
  button: number;
  preview: PlayerSwipePreview | null;
  volumePreview: PlayerVolumePreview | null;
};
type PlayerTapWithPointer = PlayerTap & { pointerType: string };
type PlayerHoldStart = { pointerId: number; x: number; y: number };
const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;
/** 触屏设备一律用站内全屏，避免浏览器把下滑手势当成退出原生全屏。 */
function shouldUseCssFullscreen(tvMode = false): boolean {
  if (tvMode) return true;
  if (typeof window === 'undefined') return false;
  // APK 的 WebView 通过全局标记进入电视壳；即使某次页面没带 ?tv=1，
  // 也不要把全屏交给 Android 原生播放器（那一层会把页面自己的控制条藏掉）。
  if ((window as Window & { __METEOR_TV__?: boolean }).__METEOR_TV__) return true;
  const coarse = window.matchMedia?.('(hover: none), (pointer: coarse)').matches ?? false;
  return coarse || (navigator.maxTouchPoints ?? 0) > 0;
}

type WebkitVideo = HTMLVideoElement & {
  webkitSupportsPresentationMode?: (mode: string) => boolean;
  webkitSetPresentationMode?: (mode: string) => void;
  webkitPresentationMode?: string;
};

const MAX_QUERY_LENGTH = 160;
const STORAGE_KEY = 'meteor-tv-progress-v1';
/** 观看历史单独存：看完了也要留在“最近播放”里，进度那份会归零。 */
const HISTORY_KEY = 'meteor-tv-history-v1';
/** 清空/单条移除的墓碑；存在这里，跨端拉取后旧记录才不会复活。 */
const HISTORY_META_KEY = 'meteor-tv-history-meta-v1';
/** 电影台是直播，不写点播进度；单独记最近打开的频道，用于首页主视觉。 */
const RECENT_CHANNEL_KEY = 'meteor-tv-recent-channel-v1';
const HERO_ROTATE_MS = 9000;
const AMBIENT_IDLE_MS = 120_000;
const HOME_SHELF_SIZE = 24;
/** 电视内存有限：片库和排行榜先渲染一屏多的卡片，按遥控器再增量补。 */
const LIBRARY_PAGE_SIZE = 24;
const RANKING_PAGE_SIZE = 60;

/** 排片和随机都发生在用户按键之后；集中在这里，避免在渲染路径直接取时间/随机数。 */
function nowMs() {
  return Date.now();
}

function randomIndex(length: number) {
  return Math.floor(Math.random() * Math.max(1, length));
}

type HistoryMap = Record<string, HistoryEntry>;
type HistoryMeta = { clearedAt: number; removed: Record<string, number> };
type SyncStatus = 'checking' | 'synced' | 'local';
type HistoryItem = { film: CardFilm; value: HistoryEntry; progress: FilmProgress | undefined };
type RecentChannel = { channelId: TvChannelId; lastWatchedAt: number };

type HeroFilmSlide = {
  kind: 'film';
  film: CardFilm;
  lastWatchedAt: number;
  source: 'recent' | 'recommend';
  progress?: FilmProgress;
};

type HeroChannelSlide = {
  kind: 'channel';
  channel: TvChannel;
  lastWatchedAt: number;
  schedule: TvChannelSchedule;
};

type HeroSlide = HeroFilmSlide | HeroChannelSlide;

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

function readHistoryMeta(): HistoryMeta {
  try {
    const raw = window.localStorage.getItem(HISTORY_META_KEY);
    if (!raw) return { clearedAt: 0, removed: {} };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { clearedAt: 0, removed: {} };
    const meta = parsed as { clearedAt?: unknown; removed?: unknown };
    const clearedAt = typeof meta.clearedAt === 'number' && Number.isFinite(meta.clearedAt) && meta.clearedAt >= 0
      ? meta.clearedAt
      : 0;
    const removed: Record<string, number> = {};
    if (meta.removed && typeof meta.removed === 'object' && !Array.isArray(meta.removed)) {
      for (const [id, value] of Object.entries(meta.removed as Record<string, unknown>)) {
        if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)) continue;
        if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) continue;
        removed[id] = value;
      }
    }
    return { clearedAt, removed };
  } catch {
    return { clearedAt: 0, removed: {} };
  }
}

function saveHistoryMeta(value: HistoryMeta) {
  try {
    window.localStorage.setItem(HISTORY_META_KEY, JSON.stringify(value));
  } catch {
    // 墓碑丢不起，但存储失败也不能阻塞播放；下一次同步会从服务端补回来。
  }
}

function readRecentChannel(): RecentChannel | null {
  try {
    const raw = window.localStorage.getItem(RECENT_CHANNEL_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const entry = parsed as Partial<RecentChannel>;
    if (typeof entry.channelId !== 'string' || !tvChannels.some(channel => channel.id === entry.channelId)) return null;
    if (typeof entry.lastWatchedAt !== 'number' || !Number.isFinite(entry.lastWatchedAt) || entry.lastWatchedAt <= 0) return null;
    return { channelId: entry.channelId as TvChannelId, lastWatchedAt: entry.lastWatchedAt };
  } catch {
    return null;
  }
}

function saveRecentChannel(value: RecentChannel | null) {
  try {
    if (value) window.localStorage.setItem(RECENT_CHANNEL_KEY, JSON.stringify(value));
    else window.localStorage.removeItem(RECENT_CHANNEL_KEY);
  } catch {
    // 只影响首页最近记录，不影响播放。
  }
}

function readLocalWatchData(): TvWatchData {
  const meta = readHistoryMeta();
  return normalizeTvWatchData({
    history: filterTvHistory(readHistory(), meta.clearedAt, meta.removed),
    progress: readProgress(),
    historyClearedAt: meta.clearedAt,
    historyRemoved: meta.removed,
  });
}

function saveLocalWatchData(value: TvWatchData) {
  saveProgress(value.progress);
  saveHistory(value.history);
  saveHistoryMeta({ clearedAt: value.historyClearedAt, removed: value.historyRemoved });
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

type HistoryBucket = 'today' | 'yesterday' | 'week' | 'earlier';

/** 以本地日历日判断，避免用“距今小时数”把昨天深夜算成今天。 */
function historyBucketFor(timestamp: number, now = Date.now()): HistoryBucket {
  const current = new Date(now);
  const today = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
  const watched = new Date(timestamp);
  const watchedDay = new Date(watched.getFullYear(), watched.getMonth(), watched.getDate()).getTime();
  if (watchedDay >= today) return 'today';
  const yesterday = new Date(current.getFullYear(), current.getMonth(), current.getDate() - 1).getTime();
  if (watchedDay === yesterday) return 'yesterday';
  const weekStart = new Date(
    current.getFullYear(),
    current.getMonth(),
    current.getDate() - ((current.getDay() + 6) % 7),
  ).getTime();
  if (watchedDay >= weekStart) return 'week';
  return 'earlier';
}

/** “今天 19:06 / 昨天 20:15 / 3 天前 / 11月12日”，给历史页和最近播放共用。 */
function formatHistoryStamp(timestamp: number, locale: 'zh' | 'en', now = Date.now()): string {
  if (!Number.isFinite(timestamp) || timestamp <= 0) return '';
  const current = new Date(now);
  const today = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
  const watched = new Date(timestamp);
  const watchedDay = new Date(watched.getFullYear(), watched.getMonth(), watched.getDate()).getTime();
  const dayDiff = Math.round((today - watchedDay) / 86_400_000);
  const time = new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale !== 'zh',
  }).format(timestamp);
  if (dayDiff <= 0) return locale === 'zh' ? `今天 ${time}` : `Today ${time}`;
  if (dayDiff === 1) return locale === 'zh' ? `昨天 ${time}` : `Yesterday ${time}`;
  if (dayDiff < 7) return locale === 'zh' ? `${dayDiff} 天前` : `${dayDiff} days ago`;
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: dayDiff > 300 ? 'numeric' : undefined,
    month: 'short',
    day: 'numeric',
  }).format(timestamp);
}

function cardById(id: string): HTMLElement | null {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-tv-card]'))
    .find(card => card.getAttribute('data-tv-card') === id) ?? null;
}

function accents(film: TvFilm): CSSProperties {
  return { '--film-accent': film.accent } as CSSProperties;
}

/** 主视觉按片微调纵向裁切重心。 */
const HERO_POSITIONS: Record<string, string> = {
  'night-of-the-living-dead': 'center 28%',
  metropolis: 'center 42%',
  detour: 'center 40%',
  nosferatu: 'center 50%',
};

function heroPosition(film: TvFilm): string {
  return HERO_POSITIONS[film.id] ?? 'center 28%';
}

function PlayGlyph() {
  return (
    <svg className={styles.playGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M9 5.8c0-1.1 1.2-1.8 2.15-1.2l8.2 5.2c.9.55.9 1.85 0 2.4l-8.2 5.2C10.2 18.2 9 17.5 9 16.4z" />
    </svg>
  );
}

function ShuffleGlyph() {
  return (
    <svg className={styles.shuffleGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h3.2c1.4 0 2.5.7 3.3 1.9l3 4.2c.8 1.2 1.9 1.9 3.3 1.9H20" />
      <path d="m17.4 12 2.6 3-2.6 3" />
      <path d="M4 17h3.2c1.4 0 2.5-.7 3.3-1.9l3-4.2C14.3 9.7 15.4 9 16.8 9H20" />
      <path d="m17.4 6 2.6 3-2.6 3" />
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

function HistoryGlyph() {
  return (
    <svg className={styles.historyGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.4v5.1l3.2 2" />
      <path d="M4.4 8.6 3.2 4.8l3.8 1.2" />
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

function FilmCard<T extends LibraryFilm>({
  film,
  locale,
  copy,
  progress,
  finished,
  wide,
  onOpen,
}: {
  film: T;
  locale: 'zh' | 'en';
  copy: (typeof tvText)['zh' | 'en'];
  progress?: FilmProgress;
  finished?: boolean;
  wide?: boolean;
  onOpen: (film: T, trigger: HTMLButtonElement) => void;
}) {
  const percent = progressPercent(progress);
  const title = film.title[locale];
  const isSeries = 'episodes' in film;
  const isOnDemand = isSeries || 'previewType' in film;
  const poster = isOnDemand ? film.posterUrl : wide ? tvFilmHeroUrl(film) : tvFilmPosterUrl(film);
  const directMeta = isOnDemand ? [
    film.year,
    isSeries ? copy.episodeCount(episodeCount(film)) : undefined,
    ...(film.genres ?? []).slice(0, 2).map(genre => genre[locale]),
  ].filter(value => value != null).join(' · ') : '';
  const tags = isOnDemand ? (film.tags ?? []).slice(0, 2).map(tag => tag[locale]).join(' · ') : '';
  const action = isOnDemand ? (isStarted(progress) ? copy.resume : copy.play) : copy.details;
  return (
    <button
      type="button"
      className={`${styles.card} ${wide ? styles.cardWide : ''}`}
      data-tv-card={film.id}
      data-tv-film={isOnDemand ? undefined : film.id}
      style={isOnDemand ? undefined : accents(film)}
      onClick={event => onOpen(film, event.currentTarget)}
      aria-label={`${action}: ${title}`}
    >
      <span className={styles.posterWrap}>
        {/* 每部片的 2:3 剧照来自片源抽帧，保存在 public/tv/posters。 */}
        {poster && (
          <img className={styles.poster} src={poster} alt=""
            loading={isOnDemand ? 'lazy' : 'eager'} decoding="async" />
        )}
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
        {directMeta && <span className={styles.cardMeta}>{directMeta}</span>}
        {tags && <span className={styles.cardTags}>{tags}</span>}
        {!isOnDemand && (
          <span className={styles.cardMeta}>
            {film.year} · {tvFilmRuntime(film)} · {film.genres[0]?.[locale] ?? film.collection}
          </span>
        )}
      </span>
    </button>
  );
}

function RankingCard({
  entry,
  locale,
  copy,
  onOpen,
}: {
  entry: RankingEntry;
  locale: 'zh' | 'en';
  copy: (typeof tvText)['zh' | 'en'];
  onOpen: (film: LibraryFilm, trigger: HTMLButtonElement) => void;
}) {
  const film = entry.film;
  const title = entry.title[locale];
  const kindLabel = entry.kind === 'series'
    ? copy.rankingKindSeries
    : entry.kind === 'variety'
      ? copy.rankingKindVariety
      : copy.rankingKindMovie;
  const meta = film
    ? [
        typeof film.year === 'number' ? film.year : entry.year,
        kindLabel,
        ...(('genres' in film ? film.genres ?? [] : []).slice(0, 2).map(genre => genre[locale])),
      ].filter(value => value != null).join(' · ')
    : entry.meta;
  const summary = entry.reason || (film && 'summary' in film
    ? film.summary[locale]
    : film && 'episodes' in film
      ? copy.rankingSeriesBlurb(episodeCount(film))
      : entry.summary || (film ? copy.rankingDirectBlurb : copy.rankingExternalBlurb));
  const credit = film && 'cast' in film
    ? film.cast.slice(0, 4).join(' / ')
    : film
      ? [...('tags' in film ? film.tags ?? [] : []), ...(film.genres ?? [])]
        .slice(0, 3).map(label => label[locale]).join(' / ')
      : '';
  const badge = film
    ? 'episodes' in film
      ? copy.episodeCount(episodeCount(film))
      : 'collection' in film
        ? copy.licenseLabel(film.license)
        : copy.rankingPlayable
    : copy.rankingExternal;
  const accent = film && 'accent' in film ? film.accent : undefined;

  const content = (
    <>
      <span className={styles.rankingNumber} aria-hidden="true">{String(entry.rank).padStart(2, '0')}</span>
      <span className={styles.rankingPoster}>
        {entry.poster && (
          <img src={entry.poster} alt="" loading={entry.rank <= 12 ? 'eager' : 'lazy'} decoding="async" referrerPolicy="no-referrer" />
        )}
        <span className={styles.rankingBadge}>{badge}</span>
      </span>
      <span className={styles.rankingBody}>
        <strong className={styles.rankingCardTitle}>{title}</strong>
        <span className={styles.rankingMeta}>{meta}</span>
        <span className={styles.rankingSummary}>{summary}</span>
        <span className={styles.rankingFooter}>
          {credit && <span className={styles.rankingCredit}>{credit}</span>}
          {entry.score != null ? (
            <span className={styles.rankingRating}>
              <span className={styles.rankingScore}>
                <strong>{entry.score.toFixed(1)}</strong>
                <span>{copy.rankingScoreLabel}</span>
              </span>
              {entry.scoreCount > 0 && (
                <span className={styles.rankingScoreCount}>{copy.rankingScoreCount(entry.scoreCount)}</span>
              )}
            </span>
          ) : (
            <span className={styles.rankingNoScore}>{copy.rankingNoScore}</span>
          )}
        </span>
      </span>
    </>
  );

  if (!film) {
    return (
      <article
        className={`${styles.rankingCard} ${styles.rankingCardStatic}`}
        style={accent ? { '--ranking-accent': accent } as CSSProperties : undefined}
        data-tv-ranking-card
      >
        {content}
      </article>
    );
  }

  return (
    <button
      type="button"
      className={styles.rankingCard}
      style={accent ? { '--ranking-accent': accent } as CSSProperties : undefined}
      data-tv-card={`ranking-${entry.id}`}
      data-tv-ranking-card
      aria-label={`${copy.play}: ${title}`}
      onClick={event => onOpen(film, event.currentTarget)}
    >
      {content}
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

type PreviewFilm = Pick<TvFilm, 'id' | 'title'> & {
  previewType: 'mp4' | 'hls';
  previewUrl: string;
  posterUrl?: string;
  episode?: string;
  episodeNumber?: number;
  seriesId?: string;
  direct?: true;
  sources?: DirectMovieSource[];
  year?: number | null;
  genres?: readonly FilmLabel[];
  tags?: readonly FilmLabel[];
};
type PlayerFilm = TvFilm | PreviewFilm;
type CardFilm = PlayerFilm | WatchedEpisode;
type LibraryFilm = CardFilm | DirectSeries | ChannelFilm;

function isSeriesSelection(film: LibraryFilm): film is DirectSeries | WatchedEpisode | ((PreviewFilm | ChannelFilm) & { seriesId: string }) {
  return 'episodes' in film || ('seriesId' in film && Boolean(film.seriesId));
}

/** 连播台只排作品及分集 ID，播放时再取线路。 */
type ChannelFilm = TvFilm & {
  direct: true;
  seriesId?: string;
  episode?: string;
  episodeNumber?: number;
};

function toChannelFilm(film: DirectPlayFilm | WatchedEpisode, runtimeMinutes: number): ChannelFilm {
  return {
    id: film.id,
    archiveId: '',
    file: '',
    title: film.title,
    originalTitle: film.title.en,
    year: film.year ?? new Date().getFullYear(),
    runtimeMinutes,
    collection: 'scifi',
    genres: film.genres ? [...film.genres] : [],
    director: '',
    cast: [],
    summary: { zh: '最近上架 · 连播', en: 'Recently added · continuous play' },
    license: 'cc0',
    hero: film.posterUrl,
    accent: '#b58a5a',
    direct: true,
    ...('seriesId' in film ? { seriesId: film.seriesId, episode: film.episode, episodeNumber: film.episodeNumber } : {}),
  };
}

export default function MeteorTv({ locale: rawLocale, previews = [], directFilms = [], directSeries = [], officialTitles = [], searchPhonetics, rankingData, initialQuery = '', initialTab, tvMode = false }: {
  locale: string;
  previews?: PreviewFilm[];
  directFilms?: DirectPlayFilm[];
  directSeries?: DirectSeries[];
  officialTitles?: readonly OfficialTitle[];
  searchPhonetics?: TvSearchPhonetics;
  rankingData: TvRankingData;
  /** 全站搜索直达 TV 搜索页时带进来的查询词与 tab。 */
  initialQuery?: string;
  initialTab?: 'watch' | 'search';
  /** APK/电视壳模式：强制站内全屏，保留页面自己的播放器控制层。 */
  tvMode?: boolean;
}) {
  const locale: 'zh' | 'en' = rawLocale === 'en' ? 'en' : 'zh';
  const copy = tvText[locale];
  const initialNavigation = resolveTvNavigationState(initialTab, initialQuery.slice(0, MAX_QUERY_LENGTH));
  const [query, setQuery] = useState(initialNavigation.query);
  const [keyboardOpen, setKeyboardOpen] = useState(initialNavigation.keyboardOpen);
  const [previewRailOpen, setPreviewRailOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroHovered, setHeroHovered] = useState(false);
  const [heroPagerFocused, setHeroPagerFocused] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [libraryKind, setLibraryKind] = useState<TvLibraryKind | 'all'>('all');
  const [decade, setDecade] = useState<number | null>(null);
  const [releaseYear, setReleaseYear] = useState<string | null>(null);
  const [libraryTags, setLibraryTags] = useState<string[]>([]);
  const [activeFilm, setActiveFilm] = useState<TvFilm | null>(null);
  const [activeSeriesId, setActiveSeriesId] = useState<string | null>(null);
  const playbackRequest = useRef<AbortController | null>(null);
  const [sourceNotice, setSourceNotice] = useState<'loading' | 'failed' | null>(null);
  const [liveChannel, setLiveChannel] = useState<TvLiveChannel | null>(null);
  const [tab, setTab] = useState<Tab>(initialNavigation.tab);
  const [navigationInput, setNavigationInput] = useState({ initialTab, initialQuery });
  const [rankingMode, setRankingMode] = useState<RankingPeriod>('week');
  const [libraryLimits, setLibraryLimits] = useState<Partial<Record<TvLibraryKind, number>>>({});
  const [rankingLimit, setRankingLimit] = useState(RANKING_PAGE_SIZE);
  const libraryFilterKey = `${libraryKind}|${decade ?? ''}|${releaseYear ?? ''}|${libraryTags.join('|')}`;

  // 换筛选条件或榜单后重新从第一屏开始，不能把上一个筛选的展开数量带过去。
  // 渲染期同步（与下方 navigationInput 同一模式），避免 effect 里的级联 setState。
  const [prevLibraryFilterKey, setPrevLibraryFilterKey] = useState(libraryFilterKey);
  if (prevLibraryFilterKey !== libraryFilterKey) {
    setPrevLibraryFilterKey(libraryFilterKey);
    setLibraryLimits({});
  }
  const [prevRankingMode, setPrevRankingMode] = useState(rankingMode);
  if (prevRankingMode !== rankingMode) {
    setPrevRankingMode(rankingMode);
    setRankingLimit(RANKING_PAGE_SIZE);
  }

  // 从全站搜索再次跳到同一部 /tv 路由时，组件不会重新挂载；在渲染期同步
  // 外部导航状态，既覆盖 search → watch 的回退，也避免 effect 里的级联 setState。
  if (navigationInput.initialTab !== initialTab || navigationInput.initialQuery !== initialQuery) {
    const next = resolveTvNavigationState(initialTab, initialQuery.slice(0, MAX_QUERY_LENGTH));
    setNavigationInput({ initialTab, initialQuery });
    setTab(next.tab);
    setQuery(next.query);
    setKeyboardOpen(next.keyboardOpen);
    setSourceNotice(null);
  }
  const [clearConfirm, setClearConfirm] = useState(false);
  const [randomOpen, setRandomOpen] = useState(false);
  const [randomFilm, setRandomFilm] = useState<TvFilm | null>(null);
  const [randomMode, setRandomMode] = useState<RandomMode>('unwatched');
  const [activeChannelId, setActiveChannelId] = useState<TvChannelId>('classics');
  const [channelNow, setChannelNow] = useState(nowMs);
  const [playbackContext, setPlaybackContext] = useState<PlaybackContext>({ kind: 'vod' });
  const [screensaver, setScreensaver] = useState(false);
  const [clock, setClock] = useState('');
  const [ambientId, setAmbientId] = useState<string | null>(null);
  const lastFocusedByRow = useRef<Record<string, string>>({});
  const tabMemory = useRef<Partial<Record<Tab, { cardId: string; scrollY: number }>>>({});
  const randomTriggerRef = useRef<HTMLElement | null>(null);
  const screensaverReturnFocus = useRef<HTMLElement | null>(null);
  const playbackContextRef = useRef<PlaybackContext>({ kind: 'vod' });
  const [scrolled, setScrolled] = useState(false);
  const [playingFilm, setPlayingFilm] = useState<PlayerFilm | null>(null);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [history, setHistory] = useState<HistoryMap>({});
  const [recentChannel, setRecentChannel] = useState<RecentChannel | null>(null);
  const [progressReady, setProgressReady] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const [runtime, setRuntime] = useState(0);
  const [chromeOn, setChromeOn] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const nativeFullscreenRef = useRef(false);
  const [gestureNotice, setGestureNotice] = useState<PlayerSwipePreview | null>(null);
  const gestureNoticeTimer = useRef<number | null>(null);
  const gestureStartRef = useRef<PlayerGestureStart | null>(null);
  const lastTapRef = useRef<PlayerTapWithPointer | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const channelAdvanceTimerRef = useRef<number | null>(null);
  const holdStartRef = useRef<PlayerHoldStart | null>(null);
  const boostActiveRef = useRef(false);
  const boostRateRef = useRef(1);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ distance: number; startZoom: number } | null>(null);
  const videoZoomRef = useRef(1);
  const playerHintTimer = useRef<number | null>(null);
  const mediaVolumeControllableRef = useRef<boolean | null>(null);
  const volumeHintedRef = useRef(false);
  const [speedBoost, setSpeedBoost] = useState(false);
  const [videoZoom, setVideoZoom] = useState(1);
  const playbackRateRef = useRef(1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [audioOnly, setAudioOnly] = useState(false);
  const [miniMode, setMiniMode] = useState(false);
  const [floatingMini, setFloatingMini] = useState(false);
  const [playerHint, setPlayerHint] = useState<string | null>(null);
  const playingPreview = playingFilm && 'previewType' in playingFilm ? playingFilm : null;
  const playerPoster = playingFilm && !('previewType' in playingFilm) ? tvFilmHeroUrl(playingFilm) : undefined;
  const [sourceIndex, setSourceIndex] = useState(0);
  const [availableQualities, setAvailableQualities] = useState<QualityChoice[]>([]);
  const [selectedQuality, setSelectedQuality] = useState(-1);
  const hlsRef = useRef<Hls | null>(null);
  const sourceResumeRef = useRef<{ time: number; paused: boolean } | null>(null);
  const sourceUrl = playingPreview?.sources?.[sourceIndex]?.url ?? playingPreview?.previewUrl;
  const [sourceStatuses, setSourceStatuses] = useState<{
    preview: PreviewFilm;
    probed: Record<string, PlaybackSourceStatus>;
    observed: Record<string, PlaybackSourceStatus>;
  } | null>(null);

  useEffect(() => {
    if (!playingPreview?.sources || playingPreview.sources.length < 2) return;
    const preview: PreviewFilm = playingPreview;
    const controller = new AbortController();
    const sources = [...new Set(playingPreview.sources.map(source => source.url))];
    let cursor = 0;
    async function checkSources() {
      while (!controller.signal.aborted && cursor < sources.length) {
        const url = sources[cursor++];
        const status = await probePlaybackSource(url, preview.previewType, controller.signal);
        if (controller.signal.aborted) return;
        setSourceStatuses(current => ({
          preview,
          observed: current?.preview === preview ? current.observed : {},
          probed: { ...(current?.preview === preview ? current.probed : {}), [url]: status },
        }));
      }
    }
    for (let worker = 0; worker < Math.min(3, sources.length); worker++) void checkSources();
    return () => controller.abort();
  }, [playingPreview]);

  const recordSourcePlayback = useCallback((status: 'playing' | 'unavailable') => {
    if (!playingPreview || !sourceUrl || (playingPreview.sources?.length ?? 0) < 2) return;
    setSourceStatuses(current => ({
      preview: playingPreview,
      probed: current?.preview === playingPreview ? current.probed : {},
      observed: { ...(current?.preview === playingPreview ? current.observed : {}), [sourceUrl]: status },
    }));
  }, [playingPreview, sourceUrl]);

  const chromeTimer = useRef<number | null>(null);
  const volume = useRef(1);
  const volumeTimer = useRef<number | null>(null);
  const [volumeNotice, setVolumeNotice] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const clearHistoryRef = useRef<HTMLButtonElement>(null);
  const clearCancelRef = useRef<HTMLButtonElement>(null);
  const seeAllContinueRef = useRef<HTMLButtonElement>(null);
  const seeAllRecentRef = useRef<HTMLButtonElement>(null);
  const detailPlayRef = useRef<HTMLButtonElement>(null);
  const nextPlayRef = useRef<HTMLButtonElement>(null);
  const detailTriggerRef = useRef<HTMLElement | null>(null);
  const overlayWasOpen = useRef(false);
  const lastSavedAt = useRef(0);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('checking');
  const watchRef = useRef<TvWatchData>(emptyTvWatchData());
  const uploadTimer = useRef<number | null>(null);
  const syncInFlight = useRef(false);
  const pendingUpload = useRef(false);
  const uploadRef = useRef<(() => Promise<void>) | null>(null);

  const applyWatchData = useCallback((value: TvWatchData) => {
    const normalized = normalizeTvWatchData(value);
    watchRef.current = normalized;
    setProgress(normalized.progress);
    setHistory(normalized.history);
    saveLocalWatchData(normalized);
  }, []);

  const uploadState = useCallback(async () => {
    if (syncInFlight.current) {
      pendingUpload.current = true;
      return;
    }
    syncInFlight.current = true;
    try {
      const payload = normalizeTvWatchData(watchRef.current);
      const response = await fetch('/api/tv/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: serializeTvWatchData(payload),
      });
      if (!response.ok) throw new Error(`sync failed: ${response.status}`);
      const saved = normalizeTvWatchData(await response.json());
      const merged = mergeTvWatchData(saved, watchRef.current);
      applyWatchData(merged);
      setSyncStatus('synced');
      // 上传途中本机又播了一会儿：服务端还没拿到这部分，补一次。
      if (serializeTvWatchData(merged) !== serializeTvWatchData(saved)) pendingUpload.current = true;
    } catch {
      setSyncStatus('local');
    } finally {
      syncInFlight.current = false;
      if (pendingUpload.current) {
        pendingUpload.current = false;
        window.setTimeout(() => void uploadRef.current?.(), 600);
      }
    }
  }, [applyWatchData]);

  useEffect(() => {
    uploadRef.current = uploadState;
  }, [uploadState]);

  const queueUpload = useCallback(() => {
    if (uploadTimer.current) window.clearTimeout(uploadTimer.current);
    uploadTimer.current = window.setTimeout(() => {
      uploadTimer.current = null;
      void uploadState();
    }, 1200);
  }, [uploadState]);

  const updateLocalWatch = useCallback((mutator: (current: TvWatchData) => TvWatchData) => {
    const next = normalizeTvWatchData(mutator(watchRef.current));
    watchRef.current = next;
    setProgress(next.progress);
    setHistory(next.history);
    saveLocalWatchData(next);
    queueUpload();
  }, [queueUpload]);

  const syncFromServer = useCallback(async () => {
    try {
      const response = await fetch('/api/tv/state', { cache: 'no-store' });
      if (!response.ok) throw new Error(`sync read failed: ${response.status}`);
      const server = normalizeTvWatchData(await response.json());
      const merged = mergeTvWatchData(server, watchRef.current);
      const localHasNewer = serializeTvWatchData(merged) !== serializeTvWatchData(server);
      applyWatchData(merged);
      setSyncStatus('synced');
      if (localHasNewer) queueUpload();
    } catch {
      // 离线、没登录或服务端故障都退回本机模式，播放和历史继续可用。
      setSyncStatus('local');
    }
  }, [applyWatchData, queueUpload]);

  useEffect(() => {
    // 放进异步回调：服务端渲染时没有 localStorage，先渲染空状态，
    // 挂载后再补上本地状态，避免 hydration 前后两套初始值。
    const timer = window.setTimeout(() => {
      const local = readLocalWatchData();
      watchRef.current = local;
      setProgress(local.progress);
      setHistory(local.history);
      setRecentChannel(readRecentChannel());
      setProgressReady(true);
      void syncFromServer();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [syncFromServer]);

  useEffect(() => {
    // 电视常年开着：定时拉一次，切回前台/窗口聚焦时再拉一次。
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void syncFromServer();
    }, 45_000);
    const onFocus = () => void syncFromServer();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void syncFromServer();
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('online', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('online', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      if (uploadTimer.current) window.clearTimeout(uploadTimer.current);
    };
  }, [syncFromServer]);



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

  const heroFilms = useMemo(() => {
    const editorial = tvFilms
      .filter(film => film.featuredOrder !== undefined)
      .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
    return (editorial.length ? editorial : tvFilms.slice(0, 1)).slice(0, 4);
  }, []);
  const featured = heroFilms[0] ?? tvFilms[0];

  // 新片台只排最近上架的直连电影和剧集；不接公版 Archive 片单。
  const channelQueue = useMemo<TvFilm[]>(() => {
    const rows: { film: TvFilm; year: number; order: number }[] = [];
    const seenTitles = new Set<string>();
    let order = 0;
    const push = (film: TvFilm, year: number) => {
      // 同一部片可能有多个线路或重复条目；电视连播只保留第一次出现的标题。
      if (seenTitles.has(film.title.zh)) return;
      seenTitles.add(film.title.zh);
      rows.push({ film, year, order: order++ });
    };
    for (const film of directFilms) {
      if (typeof film.year !== 'number' || film.year < 2022) continue;
      push(toChannelFilm(film, 100), film.year);
    }
    for (const series of directSeries) {
      if (typeof series.year !== 'number' || series.year < 2022) continue;
      // 保持首屏连播队列轻量，进入该剧后可以按集号接播。
      const numbers = getEpisodeNumbers(series);
      for (const number of activeSeriesId === series.id ? numbers : numbers.slice(0, 1)) {
        push(toChannelFilm(episodeReference(series, number), 45), series.year);
      }
    }
    return rows
      .sort((a, b) => b.year - a.year || a.order - b.order)
      .map(row => row.film);
  }, [activeSeriesId, directFilms, directSeries]);
  const channelPlaylist = channelQueue.length > 0 ? channelQueue : tvFilms;

  const activeChannel = getChannelById(activeChannelId);
  const activeChannelPlaylist = activeChannel.kind === 'queue' ? channelPlaylist : null;
  const channelSchedule = useMemo(
    () => activeChannelPlaylist
      ? buildQueueSchedule(activeChannel, activeChannelPlaylist, channelNow)
      : buildChannelSchedule(activeChannel, channelNow),
    [activeChannel, activeChannelPlaylist, channelNow],
  );

  const libraryFilms = useMemo<RankingFilm[]>(() => [...directFilms, ...directSeries, ...tvFilms], [directFilms, directSeries]);
  const rankingEntries = useMemo(
    () => buildTvRanking(rankingData, libraryFilms, rankingMode),
    [libraryFilms, rankingData, rankingMode],
  );
  const visibleRanking = rankingEntries.slice(0, rankingLimit);
  const rankingSource = rankingMode === 'classics'
    ? {
        ...rankingData.sources.classics,
        name: { zh: copy.rankingClassicSource, en: copy.rankingClassicSource },
        updatedLabel: { zh: copy.rankingClassicUpdated, en: copy.rankingClassicUpdated },
      }
    : rankingData.sources[rankingMode];

  const seriesById = useMemo(() => new Map(directSeries.map(series => [series.id, series])), [directSeries]);
  const { byEpisode, bySeries: seriesPlayback } = useMemo(
    () => indexWatchedEpisodes(seriesById, history, progress),
    [seriesById, history, progress],
  );

  const recommendations = useMemo(() => {
    if (!progressReady) return [];
    const groupHistory = { ...history };
    const groupProgress = { ...progress };
    for (const [id, { lastId }] of seriesPlayback) {
      if (history[lastId]) groupHistory[id] = history[lastId];
      if (progress[lastId]) groupProgress[id] = progress[lastId];
    }
    return rankTvRecommendations(libraryFilms, groupHistory, groupProgress, channelNow).slice(0, 9);
  }, [channelNow, history, libraryFilms, progress, progressReady, seriesPlayback]);

  const playbackById = useMemo(() => {
    const catalog = new Map<string, CardFilm>(byEpisode);
    for (const film of [...tvFilms, ...previews, ...directFilms]) catalog.set(film.id, film);
    return catalog;
  }, [byEpisode, previews, directFilms]);

  const recentHeroSlides = useMemo<HeroSlide[]>(() => {
    if (!progressReady) return [];
    const slides: HeroSlide[] = [];
    if (recentChannel) {
      const channel = getChannelById(recentChannel.channelId);
      slides.push({
        kind: 'channel',
        channel,
        lastWatchedAt: recentChannel.lastWatchedAt,
        schedule: channel.kind === 'queue'
          ? buildQueueSchedule(channel, channelPlaylist, channelNow)
          : buildChannelSchedule(channel, channelNow),
      });
    }
    for (const [id, value] of Object.entries(history)) {
      const film = playbackById.get(id);
      if (!film) continue;
      slides.push({
        kind: 'film',
        film,
        lastWatchedAt: value.lastWatchedAt,
        source: 'recent',
        progress: progress[id],
      });
    }
    return slides.sort((a, b) => b.lastWatchedAt - a.lastWatchedAt).slice(0, 4);
  }, [channelNow, channelPlaylist, history, playbackById, progress, progressReady, recentChannel]);

  const heroSlides = useMemo<HeroSlide[]>(() => {
    if (recentHeroSlides.length > 0) return recentHeroSlides;
    return heroFilms.map(film => ({
      kind: 'film',
      film,
      lastWatchedAt: 0,
      source: 'recommend',
      progress: progress[film.id],
    }));
  }, [heroFilms, progress, recentHeroSlides]);

  const hasRecentHero = recentHeroSlides.length > 0;
  const heroSlide = heroSlides[heroIndex % Math.max(1, heroSlides.length)]
    ?? heroSlides[0]
    ?? { kind: 'film', film: featured, lastWatchedAt: 0, source: 'recommend' as const };
  const heroFilm = heroSlide.kind === 'film' ? heroSlide.film : null;
  const heroArchive = heroFilm && !('previewType' in heroFilm) ? heroFilm : null;
  const heroAccent = heroSlide.kind === 'channel' ? heroSlide.channel.accent : heroArchive?.accent;
  const heroFilmMetadata = heroFilm && [
    heroArchive?.originalTitle,
    heroFilm.year,
    heroArchive ? copy.runtime(heroArchive.runtimeMinutes) : undefined,
    heroFilm.genres?.map(genre => genre[locale]).join(' / '),
  ].filter(Boolean).join(' · ');
  const heroCopyKey = heroSlide.kind === 'channel'
    ? `channel-${heroSlide.channel.id}-${heroSlide.schedule.current.film.id}`
    : `${heroSlide.source}-${heroSlide.film.id}`;

  const heroRecommendations = useMemo(() => {
    if (!hasRecentHero) return [];
    const recentIds = new Set(recentHeroSlides.map(slide => {
      if (slide.kind === 'channel') return slide.schedule.current.film.id;
      return 'previewType' in slide.film ? slide.film.seriesId ?? slide.film.id : slide.film.id;
    }));
    const unseen = (film: LibraryFilm) => !recentIds.has(film.id)
      && !history[film.id]?.finished && !isStarted(progress[film.id])
      && !seriesPlayback.has(film.id);
    const picks = new Map(recommendations.filter(unseen).slice(0, 3).map(film => [film.id, film]));
    // 偏好不足时，优先从还没看过的点播电影、剧集和公版电影各挑一部。
    const pools = [directFilms, directSeries, [...heroFilms, ...tvFilms]].map(pool => pool.filter(unseen));
    for (let index = 0; index < Math.max(...pools.map(pool => pool.length)) && picks.size < 3; index += 1) {
      for (const pool of pools) {
        const film = pool[index];
        if (film && picks.size < 3 && !picks.has(film.id)) picks.set(film.id, film);
      }
    }
    return [...picks.values()];
  }, [directFilms, directSeries, hasRecentHero, heroFilms, history, progress, recentHeroSlides, recommendations, seriesPlayback]);

  useEffect(() => {
    // 首页主视觉也会显示电影台当前场，不能只在电视台 tab 刷新。
    const timer = window.setInterval(() => setChannelNow(nowMs()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sync = () => setHeroVisible(document.visibilityState !== 'hidden');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  useEffect(() => {
    if (heroSlides.length < 2 || tab !== 'watch' || activeFilm || playingFilm || heroHovered || heroPagerFocused || !heroVisible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => {
      setHeroIndex(previous => (previous + 1) % heroSlides.length);
    }, HERO_ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [activeFilm, heroSlides.length, heroHovered, heroIndex, heroPagerFocused, heroVisible, playingFilm, tab]);

  useEffect(() => {
    // 遥控器停在分页圆点上时，自动轮播也跟着把焦点交给新的圆点。
    const active = document.activeElement;
    if (!(active instanceof HTMLElement) || !active.closest('[data-tv-rail="hero-pager"]')) return;
    const index = heroIndex % Math.max(1, heroSlides.length);
    document.querySelector<HTMLElement>(`[data-tv-card="hero-dot-${index}"]`)?.focus();
  }, [heroIndex, heroSlides.length]);

  const normalizedQuery = normalizeTvQuery(query);

  const { decadeOptions, yearOptions, tagOptions } = useMemo(() => {
    const decadeCounts = new Map<number, number>();
    const years = new Set<number>();
    const tags = new Map<string, FilmLabel>();
    for (const film of [...libraryFilms, ...officialTitles]) {
      if (typeof film.year === 'number') {
        years.add(film.year);
        const start = Math.floor(film.year / 10) * 10;
        decadeCounts.set(start, (decadeCounts.get(start) ?? 0) + 1);
      }
      for (const label of getTvLibraryTags(film)) tags.set(tvLibraryTagKey(label), label);
    }
    const featuredTags = ['黑色电影', '恐怖', '科幻', '喜剧'].flatMap(key => {
      const label = tags.get(key);
      if (!label) return [];
      tags.delete(key);
      return [[key, label] as const];
    });
    const otherTags = Array.from(tags).sort((a, b) => a[1][locale].localeCompare(b[1][locale], locale));
    return {
      decadeOptions: Array.from(decadeCounts).sort((a, b) => a[0] - b[0]).map(([value, count]) => ({ value, count })),
      yearOptions: Array.from(years).sort((a, b) => a - b),
      tagOptions: [...featuredTags, ...otherTags],
    };
  }, [libraryFilms, locale, officialTitles]);

  const filteredFilms = useMemo(() => libraryFilms.filter(film =>
    matchesTvLibraryFilters(film, { kind: libraryKind, decade, releaseYear, tags: libraryTags })
  ), [decade, libraryFilms, libraryKind, libraryTags, releaseYear]);

  // 片库分组只算一次；渲染时按 kind 取，避免每帧重复遍历两千多部片。
  const libraryByKind = useMemo(() => {
    const groups = new Map<TvLibraryKind, RankingFilm[]>();
    for (const kind of tvLibraryKinds) {
      groups.set(kind, filteredFilms.filter(film => getTvLibraryKind(film) === kind));
    }
    return groups;
  }, [filteredFilms]);

  // 搜索框的每次按键都过滤两千多部片；结果可以晚一帧，输入不能卡。
  const deferredQuery = useDeferredValue(normalizedQuery);
  // 外部片单独立分组，不参与随机播放、连播、观看记录或推荐。
  const officialResults = useMemo(() => {
    if (tab === 'search' && deferredQuery) {
      return officialTitles.filter(item => matchesOfficialTitle(item, deferredQuery, searchPhonetics));
    }
    if (tab !== 'library') return [];
    return officialTitles.filter(item =>
      matchesTvLibraryFilters(item, { kind: libraryKind, decade, releaseYear, tags: libraryTags }));
  }, [tab, deferredQuery, officialTitles, searchPhonetics, libraryKind, decade, releaseYear, libraryTags]);
  const searchResults = useMemo(() => libraryFilms.filter(film => {
    const fields = [
      film.title.zh,
      film.title.en,
      ...(film.year != null ? [String(film.year)] : []),
      ...(film.genres ?? []).flatMap(genre => [genre.zh, genre.en]),
    ];
    if ('previewType' in film || 'episodes' in film) {
      fields.push(...(film.tags ?? []).flatMap(tag => [tag.zh, tag.en]));
    } else {
      fields.push(film.originalTitle, film.director, ...film.cast, tvFilmCollectionLabel(film.collection, locale));
    }
    return matchesTvFilm(deferredQuery, fields, searchPhonetics?.[film.id]);
  }), [deferredQuery, libraryFilms, locale, searchPhonetics]);

  const continueWatching = useMemo(() => {
    if (!progressReady) return [];
    return Object.entries(progress)
      .flatMap(([id, value]) => {
        const film = playbackById.get(id);
        return film && isStarted(value) ? [{ film, value }] : [];
      })
      .sort((a, b) => b.value.updatedAt - a.value.updatedAt);
  }, [playbackById, progress, progressReady]);

  const recentPlays = useMemo(() => {
    if (!progressReady) return [];
    return Object.entries(history)
      .flatMap(([id, value]) => {
        const film = playbackById.get(id);
        if (!film) return [];
        // 已经在「继续观看」里的不重复出现，两排各自有明确含义。
        const live = progress[id];
        if (live && isStarted(live) && progressPercent(live) < 96) return [];
        return [{ film, value }];
      })
      .sort((a, b) => b.value.lastWatchedAt - a.value.lastWatchedAt)
      .slice(0, 10);
  }, [history, playbackById, progress, progressReady]);

  const historyItems = useMemo<HistoryItem[]>(() => {
    if (!progressReady) return [];
    return Object.entries(history)
      .flatMap(([id, value]) => {
        const film = playbackById.get(id);
        return film ? [{ film, value, progress: progress[id] }] : [];
      })
      .sort((a, b) => b.value.lastWatchedAt - a.value.lastWatchedAt);
  }, [history, playbackById, progress, progressReady]);

  const historyGroups = useMemo(() => {
    const buckets: Record<HistoryBucket, HistoryItem[]> = {
      today: [],
      yesterday: [],
      week: [],
      earlier: [],
    };
    for (const item of historyItems) buckets[historyBucketFor(item.value.lastWatchedAt)].push(item);
    const labels: Record<HistoryBucket, string> = {
      today: copy.historyGroupToday,
      yesterday: copy.historyGroupYesterday,
      week: copy.historyGroupWeek,
      earlier: copy.historyGroupEarlier,
    };
    return (['today', 'yesterday', 'week', 'earlier'] as const)
      .filter(id => buckets[id].length > 0)
      .map(id => ({ id, label: labels[id], items: buckets[id] }));
  }, [historyItems, copy]);

  // 播放结束后的“下一部”：电影台按频道顺序，点播按同类型里没看完的。
  // Plex / Jellyfin 的 Up Next 也是这样把“刚看完”排除掉，避免推回同一部。
  const playbackChannel = playbackContext.kind === 'channel'
    ? getChannelById(playbackContext.channelId)
    : null;
  const upNextFilm = useMemo(() => {
    if (!playingFilm || ('previewType' in playingFilm && !playingFilm.direct)) return null;
    if (playbackChannel) {
      return playbackChannel.kind === 'queue'
        ? nextQueueFilm(channelPlaylist, playingFilm.id)
        : nextChannelFilm(playbackChannel, playingFilm.id);
    }
    if ('previewType' in playingFilm) return null;
    const remaining = tvFilms.filter(film => {
      if (film.id === playingFilm.id) return false;
      if (history[film.id]?.finished) return false;
      return true;
    });
    const sameCollection = remaining.filter(film => film.collection === playingFilm.collection);
    // 全部看完时也给一个可播的落点，别把结束页留在纯黑屏。
    const fallback = tvFilms.find(film => film.id !== playingFilm.id) ?? null;
    return sameCollection[0] ?? remaining[0] ?? fallback;
  }, [channelPlaylist, history, playbackChannel, playingFilm]);

  const nextSeriesEpisode = useCallback((film: PlayerFilm): WatchedEpisode | null => {
    if (!('previewType' in film) || !film.seriesId || typeof film.episodeNumber !== 'number') return null;
    const series = seriesById.get(film.seriesId);
    if (!series) return null;
    const previous = film.episodeNumber;
    const next = getEpisodeNumbers(series).find(number => number > previous);
    return next === undefined ? null : episodeReference(series, next);
  }, [seriesById]);

  const markFilmFinished = (film: PlayerFilm) => {
    const finishedAt = Date.now();
    updateLocalWatch(current => {
      const entry = current.progress[film.id];
      return {
        ...current,
        progress: entry
          ? { ...current.progress, [film.id]: { ...entry, current: entry.duration, updatedAt: finishedAt } }
          : current.progress,
        history: {
          ...current.history,
          [film.id]: { lastWatchedAt: finishedAt, finished: true },
        },
      };
    });
  };

  const randomCandidateCount = useMemo(() => {
    const count = tvFilms.filter(film => {
      if (randomMode === 'unwatched' && (history[film.id] || isStarted(progress[film.id]))) return false;
      if (randomMode === 'short' && film.runtimeMinutes > 90) return false;
      return true;
    }).length;
    return count || tvFilms.length;
  }, [history, progress, randomMode]);

  const isSearching = Boolean(normalizedQuery);
  const showLocalResults = searchResults.length > 0 || officialResults.length === 0;
  const resultRows = useMemo(() => {
    const rows: LibraryFilm[][] = [];
    for (let index = 0; index < searchResults.length; index += 6) {
      rows.push(searchResults.slice(index, index + 6));
    }
    return rows;
  }, [searchResults]);
  const activeProgress = activeFilm ? progress[activeFilm.id] : undefined;
  const ambientFilm = (ambientId && tvFilms.find(film => film.id === ambientId)) || featured;

  const cancelPlaybackRequest = () => {
    playbackRequest.current?.abort();
    playbackRequest.current = null;
    setSourceNotice(null);
  };

  useEffect(() => () => playbackRequest.current?.abort(), [initialTab, initialQuery]);

  useEffect(() => {
    if (sourceNotice !== 'failed') return;
    const timer = window.setTimeout(() => setSourceNotice(null), 4500);
    return () => window.clearTimeout(timer);
  }, [sourceNotice]);

  const openFilm = (film: TvFilm) => {
    cancelPlaybackRequest();
    detailTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveFilm(film);
  };

  const beginPlayback = (
    film: PlayerFilm,
    context: PlaybackContext = { kind: 'vod' },
    options: StartFilmOptions = {},
  ) => {
    if (playingFilm && videoRef.current) rememberProgress(playingFilm, videoRef.current, true);
    sourceResumeRef.current = null;
    setSourceIndex(0);
    setAvailableQualities([]);
    setSelectedQuality(-1);
    playbackContextRef.current = context;
    setPlaybackContext(context);
    lastSavedAt.current = 0;
    setPlayhead(0);
    setRuntime(0);
    setGestureNotice(null);
    gestureStartRef.current = null;
    lastTapRef.current = null;
    restorePlaybackRate();
    clearHoldTimer();
    pointersRef.current.clear();
    pinchRef.current = null;
    applyVideoZoom(1);
    if (!options.preservePlayerModes) {
      setAudioOnly(false);
      setFloatingMini(false);
    }
    // 系统画中画绑定在旧的 video 元素上，换集后必须重新进入，不能假装还在小窗。
    setMiniMode(false);
    setPlayerHint(null);
    setVolumeNotice(null);
    revealChrome();
    setPlaybackError(false);
    setEnded(false);
    setActiveFilm(null);
    setSourceStatuses(null);
    setPlayingFilm(film);
    if (options.hint) flashPlayerHint(options.hint);
  };

  const startFilm = (
    film: LibraryFilm,
    context: PlaybackContext = { kind: 'vod' },
    options: StartFilmOptions = {},
  ) => {
    cancelPlaybackRequest();
    // 手动点播切换时，原频道倒计时不能在分集请求期间抢回播放器。
    if (channelAdvanceTimerRef.current) {
      window.clearTimeout(channelAdvanceTimerRef.current);
      channelAdvanceTimerRef.current = null;
    }
    const showSourceFailure = () => {
      setSourceNotice('failed');
      options.onUnavailable?.();
    };
    const seriesSelection = isSeriesSelection(film);
    if (!seriesSelection && !('direct' in film && film.direct)) {
      setActiveSeriesId(null);
      beginPlayback(film, context, options);
      return;
    }
    let id = film.id;
    let episodeNumber: number | undefined;
    if (seriesSelection) {
      id = 'episodes' in film ? film.id : film.seriesId;
      const summary = seriesById.get(id);
      const episodeId = 'episodes' in film ? seriesPlayback.get(id)?.resumeId : film.id;
      episodeNumber = summary && selectedEpisodeNumber(summary, episodeId);
      if (episodeNumber === undefined) {
        showSourceFailure();
        return;
      }
    }

    const request = new AbortController();
    playbackRequest.current = request;
    setSourceNotice('loading');
    const timeout = window.setTimeout(() => {
      if (playbackRequest.current !== request || request.signal.aborted) return;
      request.abort();
      showSourceFailure();
    }, 15000);
    void fetchDirectPlayback(id, episodeNumber, request.signal)
      .then(playback => {
        if (request.signal.aborted || playbackRequest.current !== request) return;
        setSourceNotice(null);
        setActiveSeriesId(seriesSelection ? id : null);
        beginPlayback(playback, context, options);
      })
      .catch(() => {
        if (!request.signal.aborted && playbackRequest.current === request) showSourceFailure();
      })
      .finally(() => {
        window.clearTimeout(timeout);
        if (playbackRequest.current === request) playbackRequest.current = null;
      });
  };

  const openWatchedFilm = (film: LibraryFilm, trigger: HTMLButtonElement) => {
    if ('episodes' in film || 'previewType' in film) {
      detailTriggerRef.current = trigger;
      startFilm(film);
    } else {
      openFilm(film);
    }
  };

  const cardProgress = (film: LibraryFilm) => 'episodes' in film
    ? progress[seriesPlayback.get(film.id)?.resumeId ?? '']
    : progress[film.id];

  const markChannelRecent = useCallback((channel: TvChannel) => {
    const entry: RecentChannel = { channelId: channel.id, lastWatchedAt: nowMs() };
    setRecentChannel(entry);
    saveRecentChannel(entry);
  }, []);

  const clearRecentChannel = () => {
    setRecentChannel(null);
    saveRecentChannel(null);
  };

  const startChannel = (channel: TvChannel) => {
    const startedAt = nowMs();
    const schedule = channel.kind === 'queue'
      ? buildQueueSchedule(channel, channelPlaylist, startedAt)
      : buildChannelSchedule(channel, startedAt);
    const program = schedule.current;
    markChannelRecent(channel);
    setActiveChannelId(channel.id);
    setChannelNow(startedAt);
    startFilm(program.film, {
      kind: 'channel',
      channelId: channel.id,
      channelName: channel.name[locale],
      offsetSeconds: program.elapsedSeconds,
    });
  };

  const startActiveChannel = () => {
    startChannel(activeChannel);
  };

  const startUpNext = () => {
    if (!upNextFilm) return;
    if (playbackChannel) {
      markChannelRecent(playbackChannel);
      startFilm(upNextFilm, {
        kind: 'channel',
        channelId: playbackChannel.id,
        channelName: playbackChannel.name[locale],
        offsetSeconds: 0,
      });
    } else {
      startFilm(upNextFilm);
    }
  };

  const pickRandomFilm = (mode: RandomMode) => {
    const eligible = tvFilms.filter(film => {
      if (mode === 'unwatched' && (history[film.id] || isStarted(progress[film.id]))) return false;
      if (mode === 'short' && film.runtimeMinutes > 90) return false;
      return true;
    });
    const pool = eligible.length > 0 ? eligible : tvFilms;
    const currentId = randomFilm?.id;
    const withoutCurrent = pool.length > 1 ? pool.filter(film => film.id !== currentId) : pool;
    return withoutCurrent[randomIndex(withoutCurrent.length)] ?? pool[0] ?? tvFilms[0];
  };

  const openRandom = () => {
    cancelPlaybackRequest();
    randomTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setRandomFilm(pickRandomFilm(randomMode));
    setRandomOpen(true);
  };

  const closeRandom = () => {
    setRandomOpen(false);
    window.setTimeout(() => randomTriggerRef.current?.focus(), 80);
  };

  const chooseRandomMode = (mode: RandomMode) => {
    setRandomMode(mode);
    setRandomFilm(pickRandomFilm(mode));
  };

  const startRandomFilm = () => {
    if (!randomFilm) return;
    setRandomOpen(false);
    startFilm(randomFilm);
  };

  const rememberProgress = (film: PlayerFilm, video: HTMLVideoElement, force = false) => {
    if (sourceResumeRef.current) return;
    // 电影台是“直播”，不写入点播进度；否则下次从片库打开会从半场开始。
    if (playbackContextRef.current.kind === 'channel') return;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    const watchedAt = nowMs();
    if (!force && watchedAt - lastSavedAt.current < 4000) return;
    lastSavedAt.current = watchedAt;
    updateLocalWatch(current => {
      const previousHistory = current.history[film.id];
      const nextFinished = previousHistory?.finished === true && video.currentTime >= video.duration - 8;
      return {
        ...current,
        progress: {
          ...current.progress,
          [film.id]: {
            current: Math.min(video.currentTime, video.duration),
            duration: video.duration,
            updatedAt: watchedAt,
          },
        },
        history: {
          ...current.history,
          [film.id]: { lastWatchedAt: watchedAt, finished: nextFinished },
        },
      };
    });
  };

  const revealChrome = (autoHide = true) => {
    setChromeOn(true);
    if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
    if (!autoHide) return;
    chromeTimer.current = window.setTimeout(() => setChromeOn(false), 3800);
  };

  const toggleChrome = () => {
    if (chromeOn) {
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
      chromeTimer.current = null;
      setChromeOn(false);
      return;
    }
    revealChrome();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setEnded(false);
      void video.play().catch(() => revealChrome(false));
    } else {
      video.pause();
    }
    revealChrome();
  };

  const seekTo = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    const target = seekTarget(video.duration, time);
    if (target === null) return;
    video.currentTime = target;
    setPlayhead(target);
    revealChrome();
  };

  const seekBy = (delta: number) => {
    if (videoRef.current) seekTo(videoRef.current.currentTime + delta);
  };

  const flashGestureNotice = (preview: PlayerSwipePreview) => {
    setGestureNotice(preview);
    if (gestureNoticeTimer.current) window.clearTimeout(gestureNoticeTimer.current);
    gestureNoticeTimer.current = window.setTimeout(() => setGestureNotice(null), 760);
  };

  const flashPlayerHint = (message: string) => {
    setPlayerHint(message);
    if (playerHintTimer.current) window.clearTimeout(playerHintTimer.current);
    playerHintTimer.current = window.setTimeout(() => setPlayerHint(null), 1800);
  };

  const flashVolumeNotice = (percent: number) => {
    setVolumeNotice(percent);
    if (volumeTimer.current !== null) window.clearTimeout(volumeTimer.current);
    volumeTimer.current = window.setTimeout(() => setVolumeNotice(null), 1200);
  };

  const canControlMediaVolume = () => {
    if (mediaVolumeControllableRef.current !== null) return mediaVolumeControllableRef.current;
    const probe = document.createElement('video');
    probe.volume = 0.5;
    mediaVolumeControllableRef.current = Math.abs(probe.volume - 0.5) < 0.01;
    return mediaVolumeControllableRef.current;
  };

  const applyVolumePreview = (preview: PlayerVolumePreview) => {
    if (!canControlMediaVolume()) {
      if (!volumeHintedRef.current) {
        volumeHintedRef.current = true;
        flashPlayerHint(locale === 'zh'
          ? '系统限制：请用设备音量键调节'
          : 'Use your device volume buttons');
      }
      return false;
    }
    const video = videoRef.current;
    if (!video) return false;
    const next = Math.min(1, Math.max(0, preview.percent / 100));
    video.volume = next;
    if (next > 0 && video.muted) video.muted = false;
    volume.current = next;
    flashVolumeNotice(preview.percent);
    return true;
  };

  const clearHoldTimer = () => {
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = null;
    holdStartRef.current = null;
  };

  const restorePlaybackRate = () => {
    if (!boostActiveRef.current) return;
    boostActiveRef.current = false;
    setSpeedBoost(false);
    if (videoRef.current) videoRef.current.playbackRate = playbackRateRef.current;
  };

  const applyVideoZoom = (value: number) => {
    const next = Math.min(2.5, Math.max(1, value));
    videoZoomRef.current = next;
    setVideoZoom(next);
  };

  const applyPlaybackRate = (rate: number) => {
    playbackRateRef.current = rate;
    setPlaybackRate(rate);
    if (boostActiveRef.current) boostRateRef.current = rate;
    else if (videoRef.current) videoRef.current.playbackRate = rate;
  };

  const cyclePlaybackRate = () => {
    const currentIndex = PLAYBACK_RATES.indexOf(playbackRateRef.current as typeof PLAYBACK_RATES[number]);
    const next = PLAYBACK_RATES[(currentIndex + 1) % PLAYBACK_RATES.length] ?? 1;
    applyPlaybackRate(next);
    flashPlayerHint(locale === 'zh'
      ? `倍速 ${next === 1 ? '1.0' : next}×`
      : `Speed ${next === 1 ? '1.0' : next}×`);
  };

  const toggleAudioOnly = () => {
    const next = !audioOnly;
    setAudioOnly(next);
    flashPlayerHint(next ? '已切到只听音频' : '已恢复视频画面');
  };

  const toggleMiniPlayer = async () => {
    const video = videoRef.current as WebkitVideo | null;
    if (!video) return;
    if (floatingMini) {
      setFloatingMini(false);
      revealChrome();
      return;
    }
    if (document.pictureInPictureElement === video) {
      try {
        await document.exitPictureInPicture();
      } catch {
        // 浏览器已经开始退出小窗。
      }
      return;
    }
    if (video.webkitPresentationMode === 'picture-in-picture') {
      video.webkitSetPresentationMode?.('inline');
      return;
    }

    if (document.fullscreenElement === playerRef.current) {
      try {
        await document.exitFullscreen();
      } catch {
        // 系统已经退出全屏。
      }
      nativeFullscreenRef.current = false;
      setFullscreen(false);
    }

    try {
      if (document.pictureInPictureEnabled && typeof video.requestPictureInPicture === 'function') {
        await video.requestPictureInPicture();
        setMiniMode(true);
        setFloatingMini(false);
        return;
      }
      if (video.webkitSupportsPresentationMode?.('picture-in-picture')) {
        video.webkitSetPresentationMode?.('picture-in-picture');
        setMiniMode(true);
        setFloatingMini(false);
        return;
      }
      // 没有系统级画中画时退到站内浮动窗，至少能在当前页面继续看。
      setAudioOnly(false);
      setFloatingMini(true);
      setMiniMode(false);
      flashPlayerHint('已切到站内小窗');
    } catch {
      setAudioOnly(false);
      setFloatingMini(true);
      setMiniMode(false);
      flashPlayerHint('已切到站内小窗');
    }
  };

  const startHoldTimer = (event: ReactPointerEvent<HTMLVideoElement>) => {
    clearHoldTimer();
    holdStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    const pointerId = event.pointerId;
    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      const gesture = gestureStartRef.current;
      const video = videoRef.current;
      if (!gesture || gesture.pointerId !== pointerId || !video || video.paused || pinchRef.current) return;
      boostRateRef.current = video.playbackRate || playbackRateRef.current;
      video.playbackRate = Math.max(2, playbackRateRef.current);
      boostActiveRef.current = true;
      setSpeedBoost(true);
      lastTapRef.current = null;
    }, 480);
  };

  const handleVideoTap = (event: ReactPointerEvent<HTMLVideoElement>) => {
    // 右键只用于长按倍速，短按不切换播放状态。
    if (event.pointerType === 'mouse' && event.button === 2) return;
    const pointerType = event.pointerType || 'mouse';
    const nextTap: PlayerTapWithPointer = {
      at: event.timeStamp,
      x: event.clientX,
      y: event.clientY,
      pointerType,
    };

    if (isPlayerDoubleTap(lastTapRef.current, nextTap)) {
      lastTapRef.current = null;
      // 鼠标第一下已经切换过播放状态；第二下只用来确认双击，不能再切一次。
      if (pointerType !== 'mouse') togglePlay();
      return;
    }

    lastTapRef.current = nextTap;
    if (pointerType === 'mouse') togglePlay();
    else toggleChrome();
  };

  const handleVideoPointerDown = (event: ReactPointerEvent<HTMLVideoElement>) => {
    const secondaryMouse = event.pointerType === 'mouse' && event.button === 2;
    if (event.pointerType === 'mouse' && event.button !== 0 && !secondaryMouse) return;
    if (secondaryMouse) event.preventDefault();
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size >= 2) {
      clearHoldTimer();
      gestureStartRef.current = null;
      setGestureNotice(null);
      restorePlaybackRate();
      const points = Array.from(pointersRef.current.values());
      if (points.length === 2) {
        pinchRef.current = {
          distance: Math.max(1, Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)),
          startZoom: videoZoomRef.current,
        };
      }
      return;
    }

    if (!event.isPrimary) return;
    volumeHintedRef.current = false;
    gestureStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startVolume: videoRef.current?.volume ?? volume.current,
      button: event.button,
      preview: null,
      volumePreview: null,
    };
    startHoldTimer(event);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // 某些 iOS 版本会在指针已经抬起时抛错；不影响后续的点击判定。
    }
  };

  const handleVideoPointerMove = (event: ReactPointerEvent<HTMLVideoElement>) => {
    if (pointersRef.current.has(event.pointerId)) {
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    }

    const pinch = pinchRef.current;
    if (pinch && pointersRef.current.size >= 2) {
      const points = Array.from(pointersRef.current.values());
      const distance = Math.max(1, Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y));
      applyVideoZoom(pinch.startZoom * (distance / pinch.distance));
      return;
    }

    const hold = holdStartRef.current;
    if (hold && Math.hypot(event.clientX - hold.x, event.clientY - hold.y) > 12) clearHoldTimer();

    const gesture = gestureStartRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    // 右键长按只负责倍速，不参与横向快进/纵向音量手势。
    if (gesture.button === 2) return;

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    if (Math.hypot(dx, dy) > 18) clearHoldTimer();
    const preview = playerSwipePreview(dx, dy);
    if (!preview && event.pointerType !== 'mouse') {
      const volumePreview = playerVolumePreview(dx, dy, gesture.startVolume);
      if (volumePreview) {
        gesture.preview = null;
        gesture.volumePreview = applyVolumePreview(volumePreview) ? volumePreview : null;
        setGestureNotice(null);
        return;
      }
    }
    if (gesture.volumePreview) gesture.volumePreview = null;

    if (!preview) {
      if (gesture.preview) {
        gesture.preview = null;
        setGestureNotice(null);
      }
      return;
    }

    gesture.preview = preview;
    setGestureNotice(current => (
      current?.direction === preview.direction && current.seconds === preview.seconds
        ? current
        : preview
    ));
  };

  const endVideoGesture = (event: ReactPointerEvent<HTMLVideoElement>) => {
    clearHoldTimer();
    const gesture = gestureStartRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gestureStartRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // 指针已经被系统回收时无需再释放。
    }
    return event;
  };

  const handleVideoPointerUp = (event: ReactPointerEvent<HTMLVideoElement>) => {
    pointersRef.current.delete(event.pointerId);

    if (pinchRef.current) {
      if (pointersRef.current.size < 2) {
        pinchRef.current = null;
        gestureStartRef.current = null;
        if (videoZoomRef.current < 1.05) applyVideoZoom(1);
      }
      return;
    }

    if (boostActiveRef.current) {
      restorePlaybackRate();
      gestureStartRef.current = null;
      clearHoldTimer();
      return;
    }

    const gesture = gestureStartRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    if (gesture.button === 2) {
      endVideoGesture(event);
      return;
    }

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    const preview = playerSwipePreview(dx, dy);
    const volumePreview = gesture.volumePreview ?? (
      event.pointerType !== 'mouse'
        ? playerVolumePreview(dx, dy, gesture.startVolume)
        : null
    );
    endVideoGesture(event);

    if (volumePreview && !preview) {
      lastTapRef.current = null;
      applyVolumePreview(volumePreview);
      return;
    }

    if (preview) {
      lastTapRef.current = null;
      if (Number.isFinite(runtime) && runtime > 0) {
        seekBy(preview.direction === 'back' ? -preview.seconds : preview.seconds);
        flashGestureNotice(preview);
      } else {
        setGestureNotice(null);
      }
      return;
    }

    // 手指拖了一段但没到快进/后退阈值：只当一次被取消的拖动，不触发暂停。
    if (Math.hypot(dx, dy) > 18) {
      lastTapRef.current = null;
      return;
    }

    handleVideoTap(event);
  };

  const handleVideoPointerCancel = (event: ReactPointerEvent<HTMLVideoElement>) => {
    pointersRef.current.delete(event.pointerId);
    restorePlaybackRate();
    clearHoldTimer();
    if (pinchRef.current) {
      pinchRef.current = null;
      if (videoZoomRef.current < 1.05) applyVideoZoom(1);
    }
    const gesture = gestureStartRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    endVideoGesture(event);
    setGestureNotice(null);
  };

  const toggleFullscreen = async () => {
    const player = playerRef.current;
    if (!player) return;

    if (document.fullscreenElement === player || nativeFullscreenRef.current) {
      if (document.fullscreenElement === player) {
        try {
          await document.exitFullscreen();
        } catch {
          // 浏览器已经被系统手势退出时，exitFullscreen 可能直接拒绝。
        }
      }
      nativeFullscreenRef.current = false;
      setFullscreen(false);
      revealChrome();
      return;
    }

    // iPhone Safari 不支持对普通 div 调标准 Fullscreen API；此时用固定全视口兜底。
    if (fullscreen) {
      setFullscreen(false);
      revealChrome();
      return;
    }

    // 触屏浏览器把下滑当成退出原生全屏；统一用站内全屏，保证只有 X 和退出按钮能离开。
    if (shouldUseCssFullscreen(tvMode)) {
      nativeFullscreenRef.current = false;
      setFullscreen(true);
      revealChrome();
      return;
    }

    if (typeof player.requestFullscreen === 'function') {
      try {
        await player.requestFullscreen();
        nativeFullscreenRef.current = true;
        setFullscreen(true);
        revealChrome();
        return;
      } catch {
        nativeFullscreenRef.current = false;
      }
    }

    nativeFullscreenRef.current = false;
    setFullscreen(true);
    revealChrome();
  };

  useEffect(() => {
    const sync = () => {
      const native = Boolean(playerRef.current && document.fullscreenElement === playerRef.current);
      if (native) {
        nativeFullscreenRef.current = true;
        setFullscreen(true);
      } else if (nativeFullscreenRef.current) {
        nativeFullscreenRef.current = false;
        setFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  useEffect(() => () => {
    if (gestureNoticeTimer.current) window.clearTimeout(gestureNoticeTimer.current);
    if (playerHintTimer.current) window.clearTimeout(playerHintTimer.current);
  }, []);

  useEffect(() => {
    const video = videoRef.current as WebkitVideo | null;
    if (!video) return;
    const enter = () => setMiniMode(true);
    const leave = () => {
      setMiniMode(false);
      revealChrome();
    };
    const webkitMode = () => {
      setMiniMode(video.webkitPresentationMode === 'picture-in-picture');
    };
    video.addEventListener('enterpictureinpicture', enter);
    video.addEventListener('leavepictureinpicture', leave);
    video.addEventListener('webkitpresentationmodechanged', webkitMode);
    return () => {
      video.removeEventListener('enterpictureinpicture', enter);
      video.removeEventListener('leavepictureinpicture', leave);
      video.removeEventListener('webkitpresentationmodechanged', webkitMode);
    };
  }, [playingFilm, sourceIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !sourceUrl || playingPreview?.previewType !== 'hls') return;
    const canPlayNative = Boolean(video.canPlayType('application/vnd.apple.mpegurl'));
    let active = true;
    let destroy: (() => void) | undefined;
    const playNative = () => {
      video.src = sourceUrl;
      if (!sourceResumeRef.current) {
        void video.play().catch(() => { if (active) setChromeOn(true); });
      }
    };
    if (!playingPreview.direct && canPlayNative) {
      playNative();
      return () => { active = false; };
    }
    const fallbackToNative = () => {
      if (!active) return;
      destroy?.();
      destroy = undefined;
      if (canPlayNative) playNative();
      else {
        recordSourcePlayback('unavailable');
        setPlaybackError(true);
      }
    };
    void import('hls.js').then(({ default: Hls }) => {
      if (!active) return;
      if (!Hls.isSupported()) {
        fallbackToNative();
        return;
      }
      const hls = new Hls({ enableWorker: false, manifestLoadingMaxRetry: 1, levelLoadingMaxRetry: 1 });
      hlsRef.current = hls;
      destroy = () => {
        if (hlsRef.current === hls) hlsRef.current = null;
        hls.destroy();
      };
      hls.on(Hls.Events.ERROR, (_, data) => {
        const manifestFailed = data.details === Hls.ErrorDetails.MANIFEST_LOAD_ERROR
          || data.details === Hls.ErrorDetails.MANIFEST_LOAD_TIMEOUT;
        if (!active || (!data.fatal && !manifestFailed)) return;
        recordSourcePlayback('unavailable');
        // 直连片源常有多条线路；主线路 403/断流时自动换下一条，避免连播卡在第一部。
        const nextSource = sourceIndex + 1;
        if (nextSource < (playingPreview.sources?.length ?? 0)) {
          sourceResumeRef.current = {
            time: Number.isFinite(video.duration) ? Math.min(video.currentTime, Math.max(0, video.duration - 2)) : 0,
            paused: false,
          };
          setPlaybackError(false);
          setSourceIndex(nextSource);
          return;
        }
        setPlaybackError(true);
      });
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!active) return;
        setAvailableQualities(qualityChoices(hls.levels));
        if (!sourceResumeRef.current) void video.play().catch(() => { if (active) setChromeOn(true); });
      });
      hls.attachMedia(video);
      hls.loadSource(sourceUrl);
    }).catch(fallbackToNative);
    return () => { active = false; destroy?.(); };
  }, [playingPreview, recordSourcePlayback, sourceIndex, sourceUrl]);

  const switchSource = (index: number) => {
    if (!playingPreview?.sources?.[index] || index === sourceIndex) return;
    const video = videoRef.current;
    if (video && !sourceResumeRef.current) rememberProgress(playingPreview, video, true);
    const resume = sourceResumeRef.current ?? { time: video?.currentTime ?? playhead, paused: video?.paused ?? paused };
    sourceResumeRef.current = resume;
    setPlayhead(resume.time);
    setPaused(resume.paused);
    setRuntime(0);
    setEnded(false);
    setPlaybackError(false);
    setAvailableQualities([]);
    setSelectedQuality(-1);
    setSourceIndex(index);
    revealChrome();
  };

  const selectQuality = (index: number) => {
    const hls = hlsRef.current;
    if (!hls || (index !== -1 && !availableQualities.some(choice => choice.index === index))) return;
    hls.nextLevel = index;
    setSelectedQuality(index);
    revealChrome();
  };

  const restoreSourcePlayback = (video: HTMLVideoElement) => {
    const resume = sourceResumeRef.current;
    if (!resume) return false;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return true;
    const position = seekTarget(Math.max(0, video.duration - 2), resume.time) ?? 0;
    video.currentTime = position;
    setPlayhead(position);
    sourceResumeRef.current = null;
    if (resume.paused) video.pause();
    else void video.play().catch(() => { setPaused(true); revealChrome(false); });
    return true;
  };

  const handleTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    if (sourceResumeRef.current) return;
    setPlayhead(video.currentTime);
    if (playingFilm) rememberProgress(playingFilm, video);
  };

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    setRuntime(event.currentTarget.duration || 0);
    if (restoreSourcePlayback(event.currentTarget) || !playingFilm) return;
    const duration = event.currentTarget.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;
    const context = playbackContextRef.current;
    if (context.kind === 'channel') {
      // 片长元数据会和真实片源差一两分钟；宁可落在结束前两秒，也不要 seek 到 NaN。
      event.currentTarget.currentTime = Math.min(context.offsetSeconds, Math.max(0, duration - 2));
      return;
    }
    const saved = progress[playingFilm.id];
    if (isStarted(saved)) {
      event.currentTarget.currentTime = saved.current;
    }
  };

  // 错误倒计时使用最新的播放入口，不能因进度更新而反复重置计时。
  const startFilmRef = useRef(startFilm);
  useEffect(() => {
    startFilmRef.current = startFilm;
  });

  useEffect(() => {
    if (!playbackError || !playingFilm) return;
    let next: LibraryFilm | null = null;
    let context: PlaybackContext = { kind: 'vod' };
    let hint = '';

    if (playbackContext.kind === 'channel') {
      const channel = getChannelById(playbackContext.channelId);
      if (channel.kind !== 'queue') return;
      next = nextQueueFilm(channelPlaylist, playingFilm.id);
      context = {
        kind: 'channel',
        channelId: channel.id,
        channelName: channel.name[locale],
        offsetSeconds: 0,
      };
      hint = locale === 'zh' ? '片源不可用，正在播放下一部' : 'Source unavailable, skipping to the next title';
    } else {
      // 点播剧集和连播台一样：下一集全部线路都失败时，不要停在错误页。
      next = nextSeriesEpisode(playingFilm);
      hint = locale === 'zh' ? '下一集片源不可用，正在尝试下一集' : 'Next episode unavailable, trying the following one';
    }

    if (!next) return;
    channelAdvanceTimerRef.current = window.setTimeout(() => {
      channelAdvanceTimerRef.current = null;
      startFilmRef.current(next, context, { preservePlayerModes: true, hint });
    }, 2200);
    return () => {
      if (channelAdvanceTimerRef.current) {
        window.clearTimeout(channelAdvanceTimerRef.current);
        channelAdvanceTimerRef.current = null;
      }
    };
  }, [channelPlaylist, locale, nextSeriesEpisode, playbackContext, playbackError, playingFilm]);

  const handleEnded = () => {
    if (!playingFilm) return;
    const film = playingFilm;
    const context = playbackContextRef.current;
    const showEndScreen = () => {
      setEnded(true);
      setPaused(false);
      setChromeOn(false);
    };
    if (context.kind === 'channel') {
      const channel = getChannelById(context.channelId);
      if (channel.kind === 'queue') {
        // 同一部剧优先接下一集；队列里没有被收录时才退回队列顺序。
        const sameSeries = nextSeriesEpisode(film);
        const next = sameSeries && channelPlaylist.some(item => item.id === sameSeries.id)
          ? sameSeries
          : nextQueueFilm(channelPlaylist, film.id);
        if (next) {
          // 连播台播完自动接下一部；最后一部才停在结束页。
          setEnded(false);
          setPaused(false);
          setChromeOn(false);
          markChannelRecent(channel);
          channelAdvanceTimerRef.current = window.setTimeout(() => {
            channelAdvanceTimerRef.current = null;
            startFilm(next, {
              kind: 'channel',
              channelId: channel.id,
              channelName: channel.name[locale],
              offsetSeconds: 0,
            }, {
              preservePlayerModes: true,
              onUnavailable: showEndScreen,
              hint: sameSeries
                ? (locale === 'zh' ? '正在播放下一集' : 'Playing the next episode')
                : (locale === 'zh' ? '正在播放下一部' : 'Playing the next title'),
            });
          }, 1200);
          return;
        }
      }
      // 循环台和连播台最后一部都停在结束页，不写观看进度。
      showEndScreen();
      return;
    }
    const nextEpisode = nextSeriesEpisode(film);
    markFilmFinished(film);
    if (nextEpisode) {
      // 点播剧集播完自动接下一集，和电视台连播一样不打断。
      setEnded(false);
      setPaused(false);
      setChromeOn(false);
      channelAdvanceTimerRef.current = window.setTimeout(() => {
        channelAdvanceTimerRef.current = null;
        startFilm(nextEpisode, { kind: 'vod' }, {
          preservePlayerModes: true,
          onUnavailable: showEndScreen,
          hint: locale === 'zh' ? '正在播放下一集' : 'Playing the next episode',
        });
      }, 1200);
      return;
    }
    showEndScreen();
  };

  const removeHistoryItem = (filmId: string) => {
    updateLocalWatch(current => {
      if (!(filmId in current.history)) return current;
      const history = { ...current.history };
      delete history[filmId];
      return {
        ...current,
        history,
        // 用墓碑记住“什么时候删的”：离线设备晚点上传旧记录也不会复活。
        historyRemoved: { ...current.historyRemoved, [filmId]: Date.now() },
      };
    });
    window.setTimeout(() => {
      const nextCard = document.querySelector<HTMLElement>('[data-tv-rail^="history-"] [data-tv-card]');
      (nextCard ?? document.querySelector<HTMLElement>('[data-tv-card="history-empty-action"]') ?? clearHistoryRef.current)?.focus();
    }, 60);
  };

  const requestClearHistory = () => {
    setClearConfirm(true);
    window.setTimeout(() => clearCancelRef.current?.focus(), 60);
  };

  const cancelClearHistory = () => {
    setClearConfirm(false);
    window.setTimeout(() => clearHistoryRef.current?.focus(), 60);
  };

  const confirmClearHistory = () => {
    // 只动历史，不动 progress：清历史不应该把「继续观看」也弄没。
    // clearedAt 是全局墓碑，旧设备手里的历史回来时会被它挡掉。
    updateLocalWatch(current => ({
      ...current,
      history: {},
      historyClearedAt: Date.now(),
      historyRemoved: {},
    }));
    clearRecentChannel();
    setClearConfirm(false);
    window.setTimeout(() => {
      document.querySelector<HTMLElement>('[data-tv-rail="history-empty"] [data-tv-card]')?.focus();
    }, 60);
  };

  useEffect(() => {
    if (!clearConfirm) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      cancelClearHistory();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [clearConfirm]);

  useEffect(() => {
    if (!randomOpen) return;
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLElement>('[data-tv-card="random-play"]')?.focus();
    }, 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      closeRandom();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey, true);
    };
    // closeRandom 是稳定的组件内函数，这里只关心浮层开关。
  }, [randomOpen]);

  useEffect(() => {
    // 浏览时才进入待机，播放、详情和随机弹层都不触发。
    if (playingFilm || activeFilm || liveChannel || randomOpen || screensaver) return;
    let timer: number | undefined;
    const arm = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== 'visible') return;
      timer = window.setTimeout(() => {
        if (document.visibilityState !== 'visible') return;
        const active = document.activeElement;
        screensaverReturnFocus.current = active instanceof HTMLElement ? active : null;
        if (!document.querySelector('dialog[data-tv-detail="official"][open]')) setScreensaver(true);
      }, AMBIENT_IDLE_MS);
    };

    const events = ['keydown', 'pointermove', 'pointerdown', 'wheel', 'focusin'] as const;
    for (const name of events) window.addEventListener(name, arm, true);
    document.addEventListener('visibilitychange', arm);
    arm();
    return () => {
      window.clearTimeout(timer);
      for (const name of events) window.removeEventListener(name, arm, true);
      document.removeEventListener('visibilitychange', arm);
    };
  }, [activeFilm, playingFilm, liveChannel, randomOpen, screensaver]);

  useEffect(() => {
    // /tv?ambient=1 直接打开待机画面，方便电视上验收屏保构图。
    const timer = window.setTimeout(() => {
      if (!new URLSearchParams(window.location.search).has('ambient')) return;
      const active = document.activeElement;
      screensaverReturnFocus.current = active instanceof HTMLElement ? active : null;
      setScreensaver(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!screensaver) return;
    const wake = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      setScreensaver(false);
      window.setTimeout(() => {
        const target = screensaverReturnFocus.current;
        if (target && target.offsetParent !== null) target.focus();
        else document.querySelector<HTMLElement>('[data-tv-card="hero-play"]')?.focus();
      }, 60);
    };
    window.addEventListener('keydown', wake, true);
    window.addEventListener('pointerdown', wake, true);
    window.addEventListener('wheel', wake, { capture: true, passive: false });
    return () => {
      window.removeEventListener('keydown', wake, true);
      window.removeEventListener('pointerdown', wake, true);
      window.removeEventListener('wheel', wake, true);
    };
  }, [screensaver]);

  useEffect(() => {
    // 「试播」还是测试中的入口，海报资源没齐；默认不占电视首屏，
    // 需要验证播放器时用 /tv?preview=1 打开。
    const timer = window.setTimeout(() => {
      setPreviewRailOpen(new URLSearchParams(window.location.search).has('preview'));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    // 壳启动时会把焦点丢给第一个 [data-tv-card]（现在第一个是 tab），
    // 首屏应该像 Apple TV 一样落在主视觉的「播放」上。
    const timer = window.setTimeout(() => {
      const active = document.activeElement;
      if (active && active !== document.body && !active.closest?.('[data-tv-rail="tabs"]')) return;
      document.querySelector<HTMLElement>('[data-tv-card="hero-play"]')?.focus();
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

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
    // 顶栏滚出首屏后变实心，别让 hero 的残影从栏后透出来；分页本身由 tab 决定。
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // tvOS 的 tab 是切页，不是网页锚点：切过去就是新的一屏。
  const saveTabMemory = () => {
    const active = document.activeElement;
    const card = active instanceof HTMLElement ? active.closest<HTMLElement>('[data-tv-card]') : null;
    if (!card || card.hasAttribute('data-tv-tab') || card.hasAttribute('data-tv-history-remove')) return;
    const id = card.getAttribute('data-tv-card');
    if (!id) return;
    tabMemory.current[tab] = { cardId: id, scrollY: window.scrollY };
  };

  const switchTab = (next: Tab) => {
    cancelPlaybackRequest();
    saveTabMemory();
    setTab(next);
    setClearConfirm(false);
    setKeyboardOpen(true);
    if (next === 'watch') setHeroIndex(0);
    if (next === 'channels') setChannelNow(nowMs());
    const memory = tabMemory.current[next];
    window.scrollTo({ top: memory?.scrollY ?? 0, behavior: 'auto' });
    window.setTimeout(() => {
      const remembered = memory ? cardById(memory.cardId) : null;
      if (remembered && remembered.offsetParent !== null) {
        remembered.focus();
        return;
      }
      if (next === 'watch') document.querySelector<HTMLElement>('[data-tv-card="hero-play"]')?.focus();
      else if (next === 'channels') document.querySelector<HTMLElement>('[data-tv-rail="channel-picker"] [data-tv-card]')?.focus();
      else if (next === 'library') document.querySelector<HTMLElement>('[data-tv-rail="filters"] [data-tv-card]')?.focus();
      else if (next === 'ranking') document.querySelector<HTMLElement>('[data-tv-rail="ranking-filters"] [data-tv-card][aria-pressed="true"]')?.focus();
      else if (next === 'history') document.querySelector<HTMLElement>('[data-tv-rail^="history-"] [data-tv-card]')?.focus();
      else document.querySelector<HTMLElement>('[data-tv-rail="quick"] [data-tv-card]')?.focus();
    }, 160);
  };

  useEffect(() => {
    if (tab !== 'search' || playingFilm || activeFilm || screensaver) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input,textarea,select,[contenteditable],dialog')) return;
      const { key } = event;
      if (key !== 'Backspace' && !/^[a-z0-9]$/i.test(key)) return;
      event.preventDefault();
      setQuery(current => key === 'Backspace' ? current.slice(0, -1) : (current + key).slice(0, MAX_QUERY_LENGTH));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, playingFilm, activeFilm, screensaver]);

  useEffect(() => {
    if (!playingFilm || ended) return;
    const firstHide = window.setTimeout(() => setChromeOn(false), 3800);
    const seekKeys = new Map<string, { startedAt: number; lastAt: number }>();
    const onKeyUp = (event: KeyboardEvent) => seekKeys.delete(event.key);
    const releaseKeys = () => seekKeys.clear();
    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.closest('select,textarea,[contenteditable]')) return;
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        const video = videoRef.current;
        if (!video) return;
        event.preventDefault();
        video.volume = stepVolume(video.volume, event.key === 'ArrowUp' ? 1 : -1);
        volume.current = video.volume;
        setVolumeNotice(Math.round(video.volume * 100));
        if (volumeTimer.current !== null) window.clearTimeout(volumeTimer.current);
        volumeTimer.current = window.setTimeout(() => setVolumeNotice(null), 1200);
        return;
      }
      if (target?.closest('input')) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const now = performance.now();
        const previous = event.repeat ? seekKeys.get(event.key) : undefined;
        if (previous && now - previous.lastAt < SEEK_REPEAT_MS) return;
        const startedAt = previous?.startedAt ?? now;
        seekKeys.set(event.key, { startedAt, lastAt: now });
        seekBy((event.key === 'ArrowLeft' ? -1 : 1) * seekStepForHold(now - startedAt));
      } else if (event.key === 'Enter' || event.key === ' ' || event.key === 'MediaPlayPause' || event.keyCode === 179) {
        if (target?.closest('button,a')) return;
        event.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', releaseKeys);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', releaseKeys);
      window.clearTimeout(firstHide);
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
      if (volumeTimer.current !== null) window.clearTimeout(volumeTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playingFilm, ended]);

  // 播放结束后的下一部：只保留一个主按钮，OK 直接接着放；返回键回片库。
  useEffect(() => {
    if (!ended || !upNextFilm) return;
    const focusTimer = window.setTimeout(() => nextPlayRef.current?.focus(), 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ' || event.keyCode === 13) {
        event.preventDefault();
        startUpNext();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended, upNextFilm]);

  const closePlayer = () => {
    cancelPlaybackRequest();
    if (channelAdvanceTimerRef.current) {
      window.clearTimeout(channelAdvanceTimerRef.current);
      channelAdvanceTimerRef.current = null;
    }
    const context = playbackContextRef.current;
    if (playingFilm && videoRef.current) rememberProgress(playingFilm, videoRef.current, true);
    if (context.kind === 'channel') markChannelRecent(getChannelById(context.channelId));
    if (playerRef.current && document.fullscreenElement === playerRef.current) {
      void document.exitFullscreen().catch(() => {});
    }
    const video = videoRef.current as WebkitVideo | null;
    if (video && document.pictureInPictureElement === video) {
      void document.exitPictureInPicture().catch(() => {});
    }
    if (video?.webkitPresentationMode === 'picture-in-picture') {
      video.webkitSetPresentationMode?.('inline');
    }
    nativeFullscreenRef.current = false;
    setFullscreen(false);
    boostActiveRef.current = false;
    playbackRateRef.current = 1;
    setPlaybackRate(1);
    setGestureNotice(null);
    gestureStartRef.current = null;
    lastTapRef.current = null;
    restorePlaybackRate();
    clearHoldTimer();
    pointersRef.current.clear();
    pinchRef.current = null;
    applyVideoZoom(1);
    setAudioOnly(false);
    setMiniMode(false);
    setFloatingMini(false);
    setPlayerHint(null);
    if (gestureNoticeTimer.current) window.clearTimeout(gestureNoticeTimer.current);
    if (playerHintTimer.current) window.clearTimeout(playerHintTimer.current);
    setPlaybackError(false);
    setEnded(false);
    setPlayingFilm(null);
    setActiveSeriesId(null);
    // 回到首页时从最新一条最近播放看起，而不是沿用上一轮的轮播位置。
    setHeroIndex(0);
  };

  useEffect(() => {
    if (!activeFilm && !playingFilm) return;
    document.body.style.overflow = miniMode || floatingMini ? '' : 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // 原生全屏的 Escape 由浏览器接管；CSS 伪全屏下也不把 Escape 当成关闭播放器。
      if (document.fullscreenElement === playerRef.current) return;
      // 站内全屏时返回键只唤出控制层；退出全屏必须点 X 或“退出全屏”。
      if (fullscreen) {
        revealChrome();
        return;
      }
      if (playingFilm) closePlayer();
      else setActiveFilm(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => {
      if (activeFilm) detailPlayRef.current?.focus();
      else playerRef.current?.focus();
    }, 80);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilm, playingFilm, fullscreen, miniMode, floatingMini]);

  useEffect(() => {
    if (playingFilm || activeFilm || liveChannel) return;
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
  }, [playingFilm, activeFilm, liveChannel]);

  // 遥控器/网页键盘的 Enter 兜底：APK 的合成键盘事件不会触发按钮原生 click，
  // 不能只靠浏览器的默认行为。可操作元素统一在这里激活一次。
  useEffect(() => {
    if (playingFilm || activeFilm || liveChannel || randomOpen || clearConfirm) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.defaultPrevented) return;
      const active = document.activeElement;
      if (!(active instanceof HTMLElement) || active === document.body || active === document.documentElement) return;
      if (active.matches('input, textarea, select')) return;
      const target = active.closest<HTMLElement>('button, a[href], [role="button"], [data-tv-card]');
      if (!target) return;
      event.preventDefault();
      target.click();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playingFilm, activeFilm, liveChannel, randomOpen, clearConfirm]);

  const handleCardKeyNav = (event: KeyboardEvent) => {
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    // 播放器自己处理方向键；详情浮层里只在浮层按钮之间走，不能穿透到背后的卡片。
    if (playingFilm || liveChannel || document.querySelector('dialog[data-tv-detail="official"][open]')) return;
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
    // 随机选片浮层：按空间关系走，不能穿透到背后的首页。
    if (randomOpen) {
      event.preventDefault();
      const active = document.activeElement;
      const id = active instanceof HTMLElement ? active.getAttribute('data-tv-card') ?? '' : '';
      const focusCard = (target: string) => {
        document.querySelector<HTMLElement>(`[data-tv-card="${target}"]`)?.focus();
      };
      const modes = ['all', 'unwatched', 'short'].map(mode => `random-mode-${mode}`);
      const actions = ['random-play', 'random-again'];
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        const group = id.startsWith('random-mode-') ? modes : actions.includes(id) ? actions : null;
        if (!group) return;
        const index = Math.max(0, group.indexOf(id));
        const step = key === 'ArrowRight' ? 1 : -1;
        focusCard(group[(index + step + group.length) % group.length]);
        return;
      }
      if (key === 'ArrowDown') {
        if (id === 'random-close') focusCard(`random-mode-${randomMode}`);
        else if (id.startsWith('random-mode-')) focusCard('random-play');
        return;
      }
      if (key === 'ArrowUp') {
        if (id.startsWith('random-mode-')) focusCard('random-close');
        else if (actions.includes(id)) focusCard(`random-mode-${randomMode}`);
      }
      return;
    }
    // 清空确认框打开时，方向键只在两个按钮之间走，不能漏到背后的历史卡片。
    if (clearConfirm) {
      const dialog = document.querySelector<HTMLElement>('[data-tv-history-confirm]');
      const items = dialog
        ? Array.from(dialog.querySelectorAll<HTMLElement>('button')).filter(item => item.offsetParent !== null)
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
    // 快捷词已经筛出结果时，下键直接进结果；不要先穿过四排键盘。
    if (
      key === 'ArrowDown'
      && normalizedQuery
      && target.closest('[data-tv-rail="quick"]')
    ) {
      const firstResult = document.querySelector<HTMLElement>('[data-tv-rail^="results-"] [data-tv-card]');
      if (firstResult) {
        event.preventDefault();
        firstResult.focus();
        return;
      }
    }
    // 电视上搜索框是焦点陷阱：上下键要能退回片库和导航。
    if (target.tagName === 'INPUT') {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        const next = key === 'ArrowDown'
          ? document.querySelector<HTMLElement>('[data-tv-rail^="results-"] [data-tv-card], [data-tv-rail="filters"] [data-tv-card]')
          : document.querySelector<HTMLElement>('[data-tv-tab][aria-current="page"], [data-tv-tab]');
        next?.focus();
      }
      return;
    }
    const current = target.closest<HTMLElement>('[data-tv-card]');
    if (current?.getAttribute('data-tv-card') === 'history-clear') {
      event.preventDefault();
      if (key === 'ArrowDown') {
        document.querySelector<HTMLElement>('[data-tv-rail^="history-"] [data-tv-card]')?.focus();
      } else if (key === 'ArrowUp') {
        const activeTab = document.querySelector<HTMLElement>('[data-tv-tab][aria-current="page"]');
        (activeTab ?? document.querySelector<HTMLElement>('[data-tv-tab]'))?.focus();
      }
      return;
    }
    if (current?.hasAttribute('data-tv-history-remove') && key === 'ArrowUp') {
      event.preventDefault();
      current.closest('[data-history-item]')
        ?.querySelector<HTMLElement>('button[data-tv-card]:not([data-tv-history-remove])')
        ?.focus();
      return;
    }
    if (key === 'ArrowDown' && current && !current.hasAttribute('data-tv-history-remove')) {
      const item = current.closest<HTMLElement>('[data-history-item]');
      const remove = item?.querySelector<HTMLElement>('[data-tv-history-remove]');
      if (remove) {
        event.preventDefault();
        remove.focus();
        return;
      }
    }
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
          .filter(card => card.offsetParent !== null && !card.hasAttribute('data-tv-history-remove'))
      : [current];
    const rect = current.getBoundingClientRect();
    const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
    const currentRailName = currentRail?.getAttribute('data-tv-rail') ?? '';

    // 网页搜索单独展示外部片单时会按屏宽换行，先在同一列上下移动。
    if (!horizontal && currentRail?.hasAttribute('data-tv-grid')) {
      const columns = railCards.filter(card => card.offsetTop === railCards[0].offsetTop).length;
      const index = railCards.indexOf(current);
      const next = index + (key === 'ArrowDown' ? columns : -columns);
      if (railCards[next]) {
        event.preventDefault();
        railCards[next].focus();
        return;
      }
    }

    // 推荐列是竖向 rail：上下在 3 张卡之间走，左键回主视觉 CTA。
    if (currentRailName === 'hero-side') {
      const index = railCards.indexOf(current);
      if (key === 'ArrowLeft') {
        event.preventDefault();
        document.querySelector<HTMLElement>('[data-tv-card="hero-play"]')?.focus();
        return;
      }
      if (key === 'ArrowUp' && index <= 0) {
        event.preventDefault();
        document.querySelector<HTMLElement>('[data-tv-card="hero-play"]')?.focus();
        return;
      }
      if (key === 'ArrowUp' || key === 'ArrowDown') {
        const next = railCards[index + (key === 'ArrowDown' ? 1 : -1)];
        if (next) {
          event.preventDefault();
          next.focus();
          return;
        }
        // 最后一张继续按向下键，交给通用逻辑去下一排。
        if (key === 'ArrowUp') return;
      }
    }

    // 主视觉按钮走到最右后，右键进入旁边的推荐列。
    if (currentRailName === 'hero' && key === 'ArrowRight' && railCards[railCards.length - 1] === current) {
      const firstSide = document.querySelector<HTMLElement>('[data-tv-rail="hero-side"] [data-tv-card]');
      if (firstSide) {
        event.preventDefault();
        firstSide.focus();
        return;
      }
    }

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

    // 首页 shelf 的上方是该行的「查看全部」；再往上才是 tab。
    if (key === 'ArrowUp' && tab === 'watch' && currentRail) {
      const railName = currentRail.getAttribute('data-tv-rail');
      const seeAll = railName === 'continue' ? seeAllContinueRef.current : railName === 'recent' ? seeAllRecentRef.current : null;
      if (seeAll) {
        event.preventDefault();
        seeAll.focus();
        return;
      }
    }

    // 历史页第一排的上方是页面标题栏：先落到「清空历史」，再往上才是 tab。
    if (key === 'ArrowUp' && tab === 'history' && current.closest('[data-history-item]')) {
      const firstHistoryRail = document.querySelector<HTMLElement>('[data-tv-rail^="history-"]');
      if (currentRail === firstHistoryRail && clearHistoryRef.current) {
        event.preventDefault();
        clearHistoryRef.current.focus();
        return;
      }
    }

    // 上下按整页的 row 移动；进入一行时优先回到这行上次停留的卡片（focus memory）。
    event.preventDefault();
    const direction = key === 'ArrowDown' ? 1 : -1;
    const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-tv-rail]'))
      .filter(rail => {
        if (rail === currentRail || rail.offsetParent === null) return false;
        // 侧栏最后一张往下是下一排内容，不能横跳回同一块主视觉里的按钮。
        if (currentRailName === 'hero-side' && key === 'ArrowDown' && rail.getAttribute('data-tv-rail') === 'hero') return false;
        return true;
      })
      .map(rail => ({ rail, box: rail.getBoundingClientRect() }))
      .filter(({ box }) => direction === 1
        ? box.top >= rect.bottom - 8
        : box.bottom <= rect.top + 8);
    if (rows.length === 0) {
      if (direction === -1) {
        const firstHistoryRail = document.querySelector<HTMLElement>('[data-tv-rail^="history-"]');
        if (tab === 'history' && currentRail === firstHistoryRail && clearHistoryRef.current) {
          clearHistoryRef.current.focus();
          return;
        }
        document.querySelector<HTMLElement>('[data-tv-tab]')?.focus();
      }
      return;
    }
    rows.sort((a, b) => {
      const gapA = direction === 1 ? a.box.top - rect.bottom : rect.top - a.box.bottom;
      const gapB = direction === 1 ? b.box.top - rect.bottom : rect.top - b.box.bottom;
      return gapA - gapB;
    });
    const targetRow = rows[0].rail;
    const candidates = Array.from(targetRow.querySelectorAll<HTMLElement>('[data-tv-card]'))
      .filter(card => card.offsetParent !== null && !card.hasAttribute('data-tv-history-remove'));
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
    if (!card || card.hasAttribute('data-tv-history-remove')) return;
    const rail = card.closest<HTMLElement>('[data-tv-rail]');
    const cardId = card.getAttribute('data-tv-card') ?? '';
    if (rail) {
      lastFocusedByRow.current[rail.getAttribute('data-tv-rail') ?? ''] = cardId;
    }
    if (cardId && !card.hasAttribute('data-tv-tab')) {
      tabMemory.current[tab] = { cardId, scrollY: window.scrollY };
    }
    setAmbientId(card.getAttribute('data-tv-film'));
    // 排行榜是竖向列表，焦点移动时把整张卡留在顶栏下方，而不是让卡片停在屏幕外。
    if (card.hasAttribute('data-tv-ranking-card') || rail?.hasAttribute('data-tv-grid')) {
      const rect = card.getBoundingClientRect();
      if (rect.top < 104 || rect.bottom > window.innerHeight - 24) {
        card.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      return;
    }
    // scrollIntoView 会被 rail 的横向滚动容器截住（overflow-x:auto 时另一轴也变成 auto），
    // 电视上表现为焦点移走了、画面却停在原地。这里显式算页面与 rail 的滚动量。
    if (card.hasAttribute('data-tv-film') || card.hasAttribute('data-tv-external')) {
      const rect = card.getBoundingClientRect();
      const bottomSafe = window.innerHeight - 140;
      const rail = card.closest<HTMLElement>('[data-tv-rail]');
      const section = rail?.closest<HTMLElement>('section') ?? null;
      const sectionTop = section ? section.getBoundingClientRect().top : rect.top;
      if (rect.top < 96 || rect.top > bottomSafe) {
        // 整行还在视口外：把这一段的标题一起顶到顶栏下方，tvOS / Plex 都是这个构图。
        window.scrollTo({
          top: Math.max(0, window.scrollY + sectionTop - 104),
          behavior: 'smooth',
        });
      } else if (rect.bottom > bottomSafe) {
        // 只差一点就出屏：轻推一下，不要把搜索框和筛选行整段顶走。
        window.scrollBy({ top: rect.bottom - bottomSafe + 24, behavior: 'smooth' });
      }
      if (rail && rail.scrollWidth > rail.clientWidth + 4) {
        const railRect = rail.getBoundingClientRect();
        // 与 CSS 的 --tv-safe-x 同口径：1080p 约 84px，窄屏不低于 24px。
        const pad = Math.min(84, Math.max(24, window.innerWidth * 0.044));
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

  const directFilmShelf = directFilms.length > 0 && (
    <section className={styles.section} aria-labelledby="meteor-tv-direct-title">
      <SectionHead
        id="meteor-tv-direct-title"
        title={copy.directFilmsTitle}
        blurb={copy.filmCount(directFilms.length)}
      />
      <div className={styles.rail} data-tv-rail="direct-films">
        {directFilms.slice(0, HOME_SHELF_SIZE).map(film => (
          <FilmCard key={film.id} film={film} locale={locale} copy={copy}
            progress={progress[film.id]} onOpen={openWatchedFilm} />
        ))}
      </div>
    </section>
  );

  const directSeriesShelf = directSeries.length > 0 && (
    <section className={styles.section} aria-labelledby="meteor-tv-series-title">
      <SectionHead
        id="meteor-tv-series-title"
        title={copy.seriesTitle}
        blurb={copy.seriesCount(directSeries.length)}
      />
      <div className={styles.rail} data-tv-rail="direct-series">
        {directSeries.slice(0, HOME_SHELF_SIZE).map(series => (
          <FilmCard key={series.id} film={series} locale={locale} copy={copy}
            progress={cardProgress(series)} onOpen={openWatchedFilm} />
        ))}
      </div>
    </section>
  );

  const standbyRecent = historyItems[0];
  const standbyFilm = standbyRecent?.film ?? recommendations[0] ?? featured;
  const standbyPosition = standbyRecent?.value.finished ? undefined : standbyRecent?.progress;
  const standbyArtwork = screensaver
    ? [...new Set([standbyFilm, ...recommendations, ...heroFilms].flatMap(film => {
        const image = 'episodes' in film || 'previewType' in film ? film.posterUrl : tvFilmHeroUrl(film);
        return image ? [image] : [];
      }))].slice(0, 4)
    : [];

  const playingSeries = playingPreview?.seriesId ? seriesById.get(playingPreview.seriesId) : undefined;
  const hasPreviewEpisodes = Boolean(playingPreview?.episode);
  const playingEpisodes = useMemo(() => playingSeries
    ? getEpisodeNumbers(playingSeries).map(number => episodeReference(playingSeries, number))
    : hasPreviewEpisodes ? previews.filter(item => item.episode) : [], [hasPreviewEpisodes, playingSeries, previews]);
  const playbackNotice = sourceNotice && (
    <div role="status" className={styles.playerHint}>
      {sourceNotice === 'loading'
        ? (locale === 'zh' ? '正在读取播放线路…' : 'Loading playback sources…')
        : (locale === 'zh' ? '未能加载播放线路，请重新选择。' : 'Could not load playback sources. Select it again to retry.')}
    </div>
  );

  return (
    <div className={styles.tv} id="top" data-tv-app="1" data-tv-shell={tvMode ? '1' : undefined} data-tv-version="1.8.0" onFocusCapture={handleFocusCapture}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true">
        <img key={ambientFilm.id} src={tvFilmHeroUrl(ambientFilm)} alt="" />
      </div>
      <header className={`${styles.topbar} ${scrolled ? styles.topbarSolid : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandGlyph} aria-hidden="true"><TvGlyph /></span>
          <span className={styles.brandName}>Meteor TV</span>
        </div>
        <nav className={styles.tabs} aria-label={copy.navAria} data-tv-rail="tabs">
          {([
            ['watch', copy.navWatch],
            ['channels', copy.navChannels],
            ['library', copy.navLibrary],
            ['ranking', copy.navRanking],
            ['history', copy.navHistory],
            ['search', copy.navSearch],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-tv-tab
              data-tv-card={`tab-${id}`}
              className={`${styles.tab} ${tab === id ? styles.tabActive : ''}`}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => switchTab(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <span className={styles.topbarMeta}>{clock}</span>
      </header>

      <main className={styles.main}>
        {tab === 'watch' && previewRailOpen && previews.length > 0 && (
          <section className={styles.previewRail} aria-label={locale === 'zh' ? '试播' : 'Preview'} data-tv-rail="preview">
            <h2>{locale === 'zh' ? '试播' : 'Preview'}</h2>
            <div className={styles.previewItems}>
              {previews.filter(item => !item.episode || item === previews.find(entry => entry.episode)).map(item => (
                <button key={item.id} type="button" className={styles.previewCard}
                  data-tv-card={item.id} onClick={() => startFilm(item)}>
                  {item.posterUrl && <img src={item.posterUrl} alt="" decoding="async" />}
                  <span>{item.episode ? (locale === 'zh' ? '风生水起' : 'Feng Sheng Shui Qi') : item.title[locale]}</span>
                </button>
              ))}
            </div>
          </section>
        )}
        {tab === 'watch' && (
        <section
          className={`${styles.hero} ${heroRecommendations.length > 0 ? styles.heroSplit : ''}`}
          style={{ '--film-accent': heroAccent } as CSSProperties}
          aria-labelledby="meteor-tv-featured-title"
          onMouseEnter={() => setHeroHovered(true)}
          onMouseLeave={() => setHeroHovered(false)}
        >
          <div className={`${styles.heroStage} ${heroFilm && !heroArchive ? styles.heroPortraitStage : ''}`}>
            <div className={styles.heroMedia} aria-hidden="true">
              {heroSlides.map((slide, index) => {
                const film = slide.kind === 'channel' ? slide.schedule.current.film : slide.film;
                const slideKey = slide.kind === 'channel' ? `channel-${slide.channel.id}` : `${slide.source}-${slide.film.id}`;
                const portrait = 'previewType' in film;
                const art = portrait ? film.posterUrl : tvFilmHeroUrl(film);
                if (!art) return null;
                return (
                  <img
                    key={slideKey}
                    src={art}
                    alt=""
                    className={`${styles.heroImage} ${index === heroIndex % Math.max(1, heroSlides.length) ? styles.heroImageActive : ''} ${portrait ? styles.heroPoster : ''}`}
                    style={portrait ? undefined : { '--hero-position': heroPosition(film) } as CSSProperties}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                );
              })}
            </div>
            <div className={styles.heroShade} aria-hidden="true" />
            <div className={styles.heroInner}>
              <div className={styles.heroContent}>
                <div key={heroCopyKey} className={styles.heroCopyText}>
                  {heroSlide.kind === 'channel' ? (
                    <>
                      <p className={styles.heroKicker}>
                        <span className={styles.liveDot} aria-hidden="true" />
                        {copy.channelEyebrow} · CH.{heroSlide.channel.number}
                      </p>
                      <h1 id="meteor-tv-featured-title" className={styles.heroTitle}>
                        {heroSlide.channel.name[locale]}
                      </h1>
                      <p className={styles.heroMetaSolid}>{heroSlide.channel.tagline[locale]}</p>
                      <div className={styles.heroNowLine}>
                        <span className={styles.heroNowLabel}>{copy.channelLive}</span>
                        <strong className={styles.heroNowTitle}>{heroSlide.schedule.current.film.title[locale]}</strong>
                        <span className={styles.heroNowTime}>
                          {heroSlide.channel.kind === 'queue'
                            ? copy.channelQueueMeta
                            : `${formatChannelTime(heroSlide.schedule.current.startAt, locale)}–${formatChannelTime(heroSlide.schedule.current.endAt, locale)}`}
                        </span>
                      </div>
                      <p className={styles.heroSummary}>{heroSlide.channel.description[locale]}</p>
                      {heroSlide.channel.kind === 'queue' ? (
                        <p className={styles.channelNextLine}>
                          <span>{copy.channelQueueNext} 《{heroSlide.schedule.next.film.title[locale]}》</span>
                          <span>·</span>
                          <span>{copy.channelQueueMeta}</span>
                        </p>
                      ) : (
                        <div className={styles.heroChannelProgress}>
                          <div className={styles.channelProgress}>
                            <span
                              style={{
                                width: `${Math.min(100, Math.max(0, (heroSlide.schedule.offsetSeconds / Math.max(1, heroSlide.schedule.current.film.runtimeMinutes * 60)) * 100))}%`,
                              }}
                            />
                          </div>
                          <p className={styles.channelNextLine}>
                            <span>{formatClock(heroSlide.schedule.offsetSeconds)} / {formatClock(heroSlide.schedule.current.film.runtimeMinutes * 60)}</span>
                            <span>·</span>
                            <span>{copy.channelNext} {formatChannelTime(heroSlide.schedule.next.startAt, locale)} 《{heroSlide.schedule.next.film.title[locale]}》</span>
                          </p>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <p className={styles.heroKicker}>
                        {heroSlide.source === 'recent' ? copy.heroRecentKicker : copy.featuredEyebrow}
                      </p>
                      <h1 id="meteor-tv-featured-title" className={styles.heroTitle}>
                        {heroSlide.film.title[locale]}
                      </h1>
                      {heroFilmMetadata && <p className={styles.heroMetaSolid}>{heroFilmMetadata}</p>}
                      {heroArchive && <p className={styles.heroSummary}>{heroArchive.summary[locale]}</p>}
                      {heroSlide.progress && isStarted(heroSlide.progress) && (
                        <div className={styles.heroRecentProgress}>
                          <div className={styles.heroRecentTrack} aria-hidden="true">
                            <span style={{ width: `${progressPercent(heroSlide.progress)}%` }} />
                          </div>
                          <p>{copy.historyProgress(formatClock(heroSlide.progress.current), formatClock(heroSlide.progress.duration), Math.round(progressPercent(heroSlide.progress)))}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <div className={styles.heroActions} data-tv-rail="hero">
                  {heroSlide.kind === 'channel' ? (
                    <>
                      <button type="button" data-tv-card="hero-play" className={styles.primaryButton} onClick={event => {
                        detailTriggerRef.current = event.currentTarget;
                        startChannel(heroSlide.channel);
                      }}>
                        <span aria-hidden="true"><PlayGlyph /></span>
                        {heroSlide.channel.kind === 'queue' ? copy.channelQueueStart : copy.channelJoin}
                      </button>
                      <button
                        type="button"
                        data-tv-card="hero-detail"
                        className={styles.secondaryButton}
                        onClick={() => {
                          setActiveChannelId(heroSlide.channel.id);
                          setChannelNow(nowMs());
                          switchTab('channels');
                        }}
                      >
                        {copy.heroChannelSchedule}
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" data-tv-card="hero-play" className={styles.primaryButton} onClick={event => {
                        detailTriggerRef.current = event.currentTarget;
                        startFilm(heroSlide.film);
                      }}>
                        <span aria-hidden="true"><PlayGlyph /></span>
                        {heroSlide.progress && isStarted(heroSlide.progress) ? copy.resume : copy.play}
                      </button>
                      {heroArchive && (
                        <button type="button" data-tv-card="hero-detail" className={styles.secondaryButton} onClick={() => openFilm(heroArchive)}>
                          {copy.details}
                        </button>
                      )}
                      {heroSlide.source === 'recommend' && (
                        <button type="button" data-tv-card="hero-random" className={styles.secondaryButton} onClick={openRandom}>
                          <span aria-hidden="true"><ShuffleGlyph /></span>
                          {copy.randomButton}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
            {heroSlides.length > 1 && (
              <div
                className={styles.heroPager}
                data-tv-rail="hero-pager"
                role="group"
                aria-label={hasRecentHero ? copy.heroRecentPagerAria : copy.heroPagerAria}
                onFocus={() => setHeroPagerFocused(true)}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeroPagerFocused(false);
                }}
              >
                {heroSlides.map((slide, index) => {
                  const title = slide.kind === 'channel'
                    ? `${slide.channel.name[locale]} · ${slide.schedule.current.film.title[locale]}`
                    : slide.film.title[locale];
                  return (
                    <button
                      key={`${slide.kind}-${slide.kind === 'channel' ? slide.channel.id : slide.film.id}-${index}`}
                      type="button"
                      data-tv-card={`hero-dot-${index}`}
                      className={`${styles.heroDot} ${index === heroIndex % Math.max(1, heroSlides.length) ? styles.heroDotActive : ''}`}
                      aria-label={copy.heroSlideAria(index + 1, heroSlides.length, title)}
                      aria-current={index === heroIndex % Math.max(1, heroSlides.length) ? 'true' : undefined}
                      onClick={() => setHeroIndex(index)}
                    >
                      <span className={styles.heroDotCore} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {hasRecentHero && heroRecommendations.length > 0 && (
            <aside className={styles.heroSide} data-tv-rail="hero-side" aria-labelledby="meteor-tv-hero-side-title">
              <div className={styles.heroSideHead}>
                <p className={styles.heroSideKicker}>{recommendations.length > 0 ? copy.heroSidePersonalizedKicker : copy.heroSideKicker}</p>
                <h2 id="meteor-tv-hero-side-title" className={styles.heroSideTitle}>{copy.heroSideTitle}</h2>
              </div>
              <div className={styles.heroSideList}>
                {heroRecommendations.map(film => {
                  const series = 'episodes' in film;
                  const direct = series || 'previewType' in film;
                  const poster = direct ? film.posterUrl : tvFilmPosterUrl(film);
                  const metadata = [
                    film.year,
                    series ? copy.episodeCount(episodeCount(film))
                      : direct ? film.genres?.[0]?.[locale] : tvFilmRuntime(film),
                  ].filter(Boolean).join(' · ');
                  return (
                    <button
                      key={film.id}
                      type="button"
                      className={styles.heroSideCard}
                      data-tv-card={`hero-side-${film.id}`}
                      data-tv-film={direct ? undefined : film.id}
                      style={direct ? undefined : accents(film)}
                      onClick={event => openWatchedFilm(film, event.currentTarget)}
                      aria-label={`${direct ? copy.play : copy.details}: ${film.title[locale]}`}
                    >
                      {poster && <img className={styles.heroSidePoster} src={poster} alt="" loading="lazy" decoding="async" />}
                      <span className={styles.heroSideText}>
                        <strong>{film.title[locale]}</strong>
                        {metadata && <span>{metadata}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}
        </section>
        )}

        <div className={`${styles.body} ${tab !== 'watch' ? styles.bodyPaged : ''}`}>
          {tab === 'watch' && (
            <>
              {continueWatching.length > 0 && (
                <section className={styles.section} aria-labelledby="meteor-tv-continue-title">
                  <div className={styles.sectionHead}>
                    <h2 id="meteor-tv-continue-title" className={styles.sectionTitle}>{copy.continueTitle}</h2>
                    <button type="button" ref={seeAllContinueRef} data-tv-card="see-all-continue" className={styles.ghostButton} onClick={() => switchTab('history')}>
                      {copy.viewAll}
                    </button>
                  </div>
                  <div className={`${styles.rail} ${styles.railWide}`} data-tv-rail="continue">
                    {continueWatching.slice(0, 10).map(({ film, value }) => (
                      <div key={film.id} className={styles.continueItem}>
                        <FilmCard
                          film={film}
                          locale={locale}
                          copy={copy}
                          progress={value}
                          wide
                          onOpen={openWatchedFilm}
                        />
                        <span className={styles.continueTime}>
                          {formatClock(value.current)} / {formatClock(value.duration)} · {Math.round(progressPercent(value))}%
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {recentPlays.length > 0 && (
                <section className={styles.section} aria-labelledby="meteor-tv-recent-title">
                  <div className={styles.sectionHead}>
                    <h2 id="meteor-tv-recent-title" className={styles.sectionTitle}>{copy.recentTitle}</h2>
                    <button type="button" ref={seeAllRecentRef} data-tv-card="see-all-recent" className={styles.ghostButton} onClick={() => switchTab('history')}>
                      {copy.viewAll}
                    </button>
                  </div>
                  <div className={styles.rail} data-tv-rail="recent">
                    {recentPlays.map(({ film, value }) => (
                      <div key={film.id} className={styles.recentItem}>
                        <FilmCard
                          film={film}
                          locale={locale}
                          copy={copy}
                          progress={progress[film.id]}
                          finished={value.finished}
                          onOpen={openWatchedFilm}
                        />
                        <span className={styles.recentStamp}>{formatHistoryStamp(value.lastWatchedAt, locale)}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className={styles.section} aria-labelledby="meteor-tv-picks-title">
                <SectionHead
                  id="meteor-tv-picks-title"
                  eyebrow={copy.featuredLabel}
                  title={copy.picksTitle}
                  blurb={recommendations.length > 0 ? copy.personalizedPicksBlurb : copy.picksBlurb}
                />
                <div className={styles.rail} data-tv-rail="picks">
                  {(recommendations.length > 0 ? recommendations : tvFilms.slice(0, 9)).map(film => (
                    <FilmCard
                      key={film.id}
                      film={film}
                      locale={locale}
                      copy={copy}
                      progress={cardProgress(film)}
                      onOpen={openWatchedFilm}
                    />
                  ))}
                </div>
              </section>

              {directFilmShelf}
              {directSeriesShelf}
            </>
          )}

          {tab === 'channels' && (
            <>
              <header className={styles.channelHeader}>
                <p className={styles.sectionEyebrow}>{copy.channelEyebrow}</p>
                <h1 className={styles.channelTitle}>{copy.channelTitle}</h1>
                <p className={styles.channelLede}>{copy.channelLede}</p>
              </header>

              <div className={styles.channelPicker} data-tv-rail="channel-picker" role="group" aria-label={copy.channelBadge}>
                {tvChannels.map(channel => (
                  <button
                    key={channel.id}
                    type="button"
                    data-tv-card={`channel-${channel.id}`}
                    className={`${styles.channelChip} ${activeChannel.id === channel.id ? styles.channelChipActive : ''}`}
                    aria-pressed={activeChannel.id === channel.id}
                    onClick={() => {
                      cancelPlaybackRequest();
                      setActiveChannelId(channel.id);
                      setChannelNow(Date.now());
                    }}
                  >
                    <span className={styles.channelChipNo}>CH.{channel.number}</span>
                    <strong>{channel.name[locale]}</strong>
                    <span>{channel.tagline[locale]}</span>
                  </button>
                ))}
              </div>

              <section className={styles.channelHero} style={accents(channelSchedule.current.film)} aria-labelledby="meteor-tv-channel-now">
                <div className={styles.channelHeroArt} aria-hidden="true">
                  <img src={tvFilmHeroUrl(channelSchedule.current.film)} alt="" decoding="async" />
                </div>
                <div className={styles.channelHeroShade} aria-hidden="true" />
                <div className={styles.channelHeroBody}>
                  <p className={styles.channelLiveLine}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    CH.{activeChannel.number} · {copy.channelLive}
                  </p>
                  <h2 id="meteor-tv-channel-now" className={styles.channelHeroTitle}>
                    {channelSchedule.current.film.title[locale]}
                  </h2>
                  <p className={styles.channelHeroMeta}>
                    {channelSchedule.current.film.originalTitle} · {channelSchedule.current.film.year} · {activeChannel.kind === 'queue' ? copy.channelQueueMeta : copy.runtime(channelSchedule.current.film.runtimeMinutes)} ·{' '}
                    {channelSchedule.current.film.genres.map(genre => genre[locale]).join(' / ')}
                  </p>
                  {activeChannel.kind !== 'queue' && (
                    <div className={styles.channelProgress} aria-hidden="true">
                      <span style={{ width: `${Math.min(100, (channelSchedule.offsetSeconds / Math.max(1, channelSchedule.current.film.runtimeMinutes * 60)) * 100)}%` }} />
                    </div>
                  )}
                  <p className={styles.channelNextLine}>
                    {activeChannel.kind === 'queue' ? (
                      <>
                        <span>{copy.channelQueueNext} 《{channelSchedule.next.film.title[locale]}》</span>
                        <span>·</span>
                        <span>{copy.channelQueueMeta}</span>
                      </>
                    ) : (
                      <>
                        {formatClock(channelSchedule.offsetSeconds)} / {formatClock(channelSchedule.current.film.runtimeMinutes * 60)}
                        <span>·</span>
                        {copy.channelNext} {formatChannelTime(channelSchedule.next.startAt, locale)} 《{channelSchedule.next.film.title[locale]}》
                      </>
                    )}
                  </p>
                  <div className={styles.channelActions} data-tv-rail="channel-actions">
                    <button type="button" data-tv-card="channel-join" className={styles.primaryButton} onClick={startActiveChannel}>
                      <span aria-hidden="true"><PlayGlyph /></span>
                      {activeChannel.kind === 'queue' ? copy.channelQueueStart : copy.channelJoin}
                    </button>
                    <button type="button" data-tv-card="channel-detail" className={styles.secondaryButton} onClick={() => openFilm(channelSchedule.current.film)}>
                      {copy.channelDetail}
                    </button>
                  </div>
                </div>
              </section>

              <section className={styles.section} aria-labelledby="meteor-tv-channel-schedule">
                <SectionHead
                  id="meteor-tv-channel-schedule"
                  eyebrow={`CH.${activeChannel.number}`}
                  title={activeChannel.kind === 'queue' ? copy.channelQueueTitle : copy.channelScheduleTitle}
                  blurb={activeChannel.kind === 'queue' ? copy.channelQueueBlurb : copy.channelScheduleBlurb}
                />
                <div className={`${styles.rail} ${styles.channelScheduleRail}`} data-tv-rail="channel-schedule">
                  {channelSchedule.upcoming.map((program, index) => (
                    <button
                      key={`${program.film.id}-${index}`}
                      type="button"
                      data-tv-card={`channel-program-${index}`}
                      className={`${styles.channelProgram} ${index === 0 ? styles.channelProgramLive : ''}`}
                      onClick={() => {
                        if (index === 0) startActiveChannel();
                        else openFilm(program.film);
                      }}
                    >
                      <span className={styles.channelProgramTime}>
                        {index === 0
                          ? copy.channelLive
                          : activeChannel.kind === 'queue'
                            ? copy.channelQueueNext
                            : formatChannelTime(program.startAt, locale)}
                      </span>
                      <span className={styles.channelProgramPoster}>
                        <img src={program.film.hero ?? tvFilmPosterUrl(program.film)} alt="" loading="lazy" decoding="async" />
                      </span>
                      <strong>{program.film.title[locale]}</strong>
                      <span className={styles.channelProgramMeta}>
                        {program.film.year} · {activeChannel.kind === 'queue' ? copy.channelQueueMeta : copy.runtime(program.film.runtimeMinutes)}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.section} aria-labelledby="meteor-tv-live-title">
                <SectionHead
                  id="meteor-tv-live-title"
                  title={copy.liveTitle}
                  blurb={copy.liveBlurb}
                />
                {(['cctv', 'satellite'] as const).map(group => (
                  <div key={group} className={styles.liveGroup}>
                    <div className={styles.liveGroupHead}>
                      <h3>{tvLiveGroupLabels[group][locale]}</h3>
                      <span>{tvLiveChannels.filter(channel => channel.group === group).length}</span>
                    </div>
                    <div className={styles.liveRail} data-tv-rail={`live-${group}`}>
                      {tvLiveChannels.filter(channel => channel.group === group).map(channel => {
                        const cardProps = {
                          'data-tv-card': `live-${channel.id}`,
                          className: styles.liveCard,
                          style: { '--live-accent': channel.accent } as CSSProperties,
                        };
                        const content = <>
                          <span className={styles.liveCardMark}>{channel.shortName}</span>
                          <strong>{channel.name[locale]}</strong>
                          <span className={styles.liveCardNote}>{channel.note[locale]}</span>
                          <span className={styles.liveCardAction}>{channel.youtubeLiveId ? copy.liveInApp : copy.liveOfficial}</span>
                        </>;
                        return channel.youtubeLiveId
                          ? <button key={channel.id} {...cardProps} type="button" onClick={() => {
                              cancelPlaybackRequest();
                              setLiveChannel(channel);
                            }}>{content}</button>
                          : <a key={channel.id} {...cardProps} href={channel.officialUrl} target="_blank" rel="noreferrer">{content}</a>;
                      })}
                    </div>
                  </div>
                ))}
              </section>
            </>
          )}

          {tab === 'library' && (
            <>
              <div className={`${styles.filters} ${styles.filtersPage}`} role="group" aria-label={copy.libraryKindTitle} data-tv-rail="filters">
                {(['all', ...tvLibraryKinds] as const).map(kind => (
                  <button
                    key={kind}
                    type="button"
                    data-tv-card={`filter-${kind}`}
                    className={`${styles.filterChip} ${libraryKind === kind ? styles.filterActive : ''}`}
                    onClick={() => setLibraryKind(kind)}
                    aria-pressed={libraryKind === kind}
                  >
                    {kind === 'all' ? copy.all : copy.libraryKind[kind]}
                  </button>
                ))}
              </div>

              {tagOptions.length > 0 && (
                <section className={styles.libraryFacet} aria-labelledby="meteor-tv-facet-tag">
                  <h2 id="meteor-tv-facet-tag">{copy.tagFilterTitle}</h2>
                  <div className={`${styles.filters} ${styles.filtersPage}`} data-tv-rail="facet-tag">
                    <button type="button" data-tv-card="facet-tag-all"
                      className={`${styles.filterChip} ${libraryTags.length === 0 ? styles.filterActive : ''}`}
                      aria-pressed={libraryTags.length === 0}
                      onClick={() => setLibraryTags([])}
                    >{copy.all}</button>
                    {tagOptions.map(([value, label]) => (
                      <button key={value} type="button" data-tv-card={`facet-tag-${value}`}
                        className={`${styles.filterChip} ${libraryTags.includes(value) ? styles.filterActive : ''}`}
                        aria-pressed={libraryTags.includes(value)}
                        onClick={() => setLibraryTags(current => current.includes(value)
                          ? current.filter(tag => tag !== value)
                          : [...current, value])}
                      >{label[locale]}</button>
                    ))}
                  </div>
                </section>
              )}

              <section className={styles.decadeBlock} aria-labelledby="meteor-tv-decades-title">
                <div className={styles.decadeHead}>
                  <h2 id="meteor-tv-decades-title">{copy.decadeTitle}</h2>
                  <span>{copy.decadeHint}</span>
                </div>
                <div className={styles.decadeRail} data-tv-rail="decades" role="group" aria-label={copy.decadeTitle}>
                  <button
                    type="button"
                    data-tv-card="decade-all"
                    className={`${styles.decadeCard} ${decade === null ? styles.decadeCardActive : ''}`}
                    onClick={() => { setDecade(null); setReleaseYear(null); }}
                    aria-pressed={decade === null}
                  >
                    <strong>{copy.decadeAll}</strong>
                    <span>{copy.decadeCount(libraryFilms.length + officialTitles.length)}</span>
                  </button>
                  {decadeOptions.map(option => (
                    <button
                      key={option.value}
                      type="button"
                      data-tv-card={`decade-${option.value}`}
                      className={`${styles.decadeCard} ${decade === option.value ? styles.decadeCardActive : ''}`}
                      onClick={() => {
                        setDecade(decade === option.value ? null : option.value);
                        setReleaseYear(null);
                      }}
                      aria-pressed={decade === option.value}
                    >
                      <strong>{copy.decadeLabel(option.value)}</strong>
                      <span>{copy.decadeCount(option.count)}</span>
                    </button>
                  ))}
                </div>
              </section>

              {decade !== null && (
                <section className={styles.libraryFacet} aria-labelledby="meteor-tv-facet-year">
                  <h2 id="meteor-tv-facet-year">{copy.year}</h2>
                  <div className={`${styles.filters} ${styles.filtersPage}`} data-tv-rail="facet-year">
                    <button type="button" data-tv-card="facet-year-all"
                      className={`${styles.filterChip} ${releaseYear === null ? styles.filterActive : ''}`}
                      aria-pressed={releaseYear === null}
                      onClick={() => setReleaseYear(null)}
                    >{copy.all}</button>
                    {yearOptions.filter(year => year >= decade && year < decade + 10).map(year => (
                      <button key={year} type="button" data-tv-card={`facet-year-${year}`}
                        className={`${styles.filterChip} ${releaseYear === String(year) ? styles.filterActive : ''}`}
                        aria-pressed={releaseYear === String(year)}
                        onClick={() => setReleaseYear(String(year))}
                      >{year}</button>
                    ))}
                  </div>
                </section>
              )}

              <OfficialShelf items={officialResults} locale={locale} tvMode={tvMode} search={false} />
              {tvLibraryKinds.map(kind => {
                const films = libraryByKind.get(kind) ?? [];
                if (films.length === 0) return null;
                const limit = Math.min(films.length, libraryLimits[kind] ?? LIBRARY_PAGE_SIZE);
                const visible = films.slice(0, limit);
                const remaining = films.length - visible.length;
                const headingId = `meteor-tv-library-${kind}-title`;
                return (
                  <section key={kind} className={styles.section} aria-labelledby={headingId}>
                    <SectionHead
                      id={headingId}
                      title={copy.libraryKind[kind]}
                      blurb={kind === 'series' ? copy.seriesCount(films.length) : copy.filmCount(films.length)}
                    />
                    <div className={styles.rail} data-tv-rail={`library-${kind}`}>
                      {visible.map(film => (
                        <FilmCard key={film.id} film={film} locale={locale} copy={copy}
                          progress={cardProgress(film)} onOpen={openWatchedFilm} />
                      ))}
                      {remaining > 0 && (
                        <button
                          type="button"
                          data-tv-card={`library-more-${kind}`}
                          className={styles.moreCard}
                          onClick={() => {
                            const next = Math.min(films.length, limit + LIBRARY_PAGE_SIZE);
                            setLibraryLimits(current => ({ ...current, [kind]: next }));
                            // 新卡片挂载后再把焦点送过去；不能停在已经消失的“加载更多”上。
                            window.setTimeout(() => {
                              const rail = document.querySelector<HTMLElement>(`[data-tv-rail="library-${kind}"]`);
                              const cards = rail ? Array.from(rail.querySelectorAll<HTMLElement>('[data-tv-card]')) : [];
                              cards[Math.min(limit, cards.length - 1)]?.focus();
                            }, 80);
                          }}
                        >
                          <span className={styles.morePlus} aria-hidden="true">+</span>
                          <strong>{copy.libraryMore}</strong>
                          <span className={styles.moreCount}>{kind === 'series' ? copy.seriesCount(remaining) : copy.filmCount(remaining)}</span>
                        </button>
                      )}
                    </div>
                  </section>
                );
              })}

              {filteredFilms.length === 0 && officialResults.length === 0 && (
                <p className={styles.emptyNote}>{copy.collectionEmpty}</p>
              )}
            </>
          )}

          {tab === 'ranking' && (
            <>
              <header className={styles.rankingHeader}>
                <div className={styles.rankingHeadline}>
                  <div>
                    <p className={styles.rankingKicker}>{copy.rankingKicker}</p>
                    <h1 id="meteor-tv-ranking-title" className={styles.rankingTitle}>{copy.rankingTitle}</h1>
                    <p className={styles.rankingBlurb}>
                      {rankingMode === 'classics' ? copy.rankingClassicBlurb : copy.rankingBlurb}
                    </p>
                    <p className={styles.rankingSource}>
                      {copy.rankingSource(rankingSource.name[locale], rankingSource.updatedLabel[locale])}
                    </p>
                  </div>
                  <span className={styles.rankingCount}>
                    {copy.rankingCount(rankingEntries.length)}
                  </span>
                </div>
                <div
                  className={styles.rankingTabs}
                  role="group"
                  aria-label={copy.rankingTitle}
                  data-tv-rail="ranking-filters"
                >
                  {([
                    ['week', copy.rankingWeek],
                    ['month', copy.rankingMonth],
                    ['classics', copy.rankingClassics],
                    ['all', copy.rankingAll],
                  ] as const).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      data-tv-card={`ranking-tab-${id}`}
                      className={`${styles.rankingTab} ${rankingMode === id ? styles.rankingTabActive : ''}`}
                      aria-pressed={rankingMode === id}
                      onClick={() => setRankingMode(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </header>
              {rankingEntries.length > 0 ? (
                <div className={styles.rankingList} aria-labelledby="meteor-tv-ranking-title">
                  {visibleRanking.map(entry => (
                    <div key={entry.id} className={styles.rankingRow} data-tv-rail={`ranking-item-${entry.rank}`}>
                      <RankingCard
                        entry={entry}
                        locale={locale}
                        copy={copy}
                        onOpen={openWatchedFilm}
                      />
                    </div>
                  ))}
                  {rankingEntries.length > visibleRanking.length && (
                    <div className={styles.rankingMoreRow} data-tv-rail="ranking-more">
                      <button
                        type="button"
                        data-tv-card="ranking-more"
                        className={styles.ghostButton}
                        onClick={() => {
                          const nextEntry = rankingEntries[rankingLimit];
                          const next = Math.min(rankingEntries.length, rankingLimit + RANKING_PAGE_SIZE);
                          setRankingLimit(next);
                          window.setTimeout(() => {
                            if (!nextEntry) return;
                            document.querySelector<HTMLElement>(`[data-tv-rail="ranking-item-${nextEntry.rank}"] [data-tv-card]`)?.focus();
                          }, 80);
                        }}
                      >
                        {copy.rankingMore(rankingEntries.length - visibleRanking.length)}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p className={styles.emptyNote}>{copy.collectionEmpty}</p>
              )}
            </>
          )}

          {tab === 'history' && (
            <>
              <header className={styles.historyHeader}>
                <div>
                  <h1 className={styles.historyTitle}>{copy.historyTitle}</h1>
                  {historyItems.length > 0 && (
                    <p className={styles.historyBlurb}>{copy.historyCount(historyItems.length)}</p>
                  )}
                </div>
                {historyItems.length > 0 && (
                  <button
                    ref={clearHistoryRef}
                    type="button"
                    data-tv-card="history-clear"
                    className={styles.ghostButton}
                    onClick={requestClearHistory}
                  >
                    {copy.historyClear}
                  </button>
                )}
              </header>

              {clearConfirm && (
                <div
                  className={styles.historyConfirm}
                  role="alertdialog"
                  aria-labelledby="meteor-tv-history-clear-title"
                  data-tv-history-confirm
                >
                  <div className={styles.historyConfirmCopy}>
                    <strong id="meteor-tv-history-clear-title">{copy.historyClearTitle}</strong>
                    <p>{copy.historyClearBody}</p>
                  </div>
                  <button
                    ref={clearCancelRef}
                    type="button"
                    className={styles.historyCancel}
                    onClick={cancelClearHistory}
                  >
                    {copy.historyClearCancel}
                  </button>
                  <button
                    type="button"
                    className={`${styles.historyCancel} ${styles.historyDanger}`}
                    onClick={confirmClearHistory}
                  >
                    {copy.historyClearConfirm}
                  </button>
                </div>
              )}

              {historyItems.length === 0 ? (
                <div className={styles.historyEmpty} data-tv-rail="history-empty">
                  <span className={styles.historyEmptyGlyph} aria-hidden="true"><HistoryGlyph /></span>
                  <h2 className={styles.historyEmptyTitle}>{copy.historyEmptyTitle}</h2>
                  <p className={styles.historyEmptyBody}>{copy.historyEmptyBody}</p>
                  <button
                    type="button"
                    data-tv-card="history-empty-action"
                    className={styles.primaryButton}
                    onClick={() => switchTab('library')}
                  >
                    {copy.historyGoLibrary}
                  </button>
                </div>
              ) : (
                historyGroups.map(group => (
                  <section
                    key={group.id}
                    className={`${styles.section} ${styles.historySection}`}
                    aria-labelledby={`meteor-tv-history-${group.id}-title`}
                  >
                    <div className={styles.historyGroupHead}>
                      <h2 id={`meteor-tv-history-${group.id}-title`} className={styles.historyGroupTitle}>
                        {group.label}
                      </h2>
                      <span className={styles.historyGroupCount}>{group.items.length}</span>
                    </div>
                    <div className={`${styles.rail} ${styles.railWide}`} data-tv-rail={`history-${group.id}`}>
                      {group.items.map(({ film, value, progress: itemProgress }) => {
                        const percent = itemProgress ? Math.round(progressPercent(itemProgress)) : 0;
                        const state = value.finished
                          ? copy.finishedLabel
                          : itemProgress && isStarted(itemProgress)
                            ? copy.historyProgress(formatClock(itemProgress.current), formatClock(itemProgress.duration), percent)
                            : copy.historyWatched;
                        return (
                          <div key={film.id} className={styles.historyItem} data-history-item>
                            <FilmCard
                              film={film}
                              locale={locale}
                              copy={copy}
                              progress={itemProgress}
                              finished={value.finished}
                              wide
                              onOpen={openWatchedFilm}
                            />
                            <div className={styles.historyMeta}>
                              <span className={styles.historyStamp}>{formatHistoryStamp(value.lastWatchedAt, locale)}</span>
                              <span className={styles.historyState}>{state}</span>
                              <button
                                type="button"
                                className={styles.historyRemove}
                                data-tv-card={`history-remove-${film.id}`}
                                data-tv-history-remove
                                aria-label={copy.historyRemoveAria(film.title[locale])}
                                onClick={() => removeHistoryItem(film.id)}
                              >
                                {copy.historyRemove}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))
              )}
              <p
                className={`${styles.historyFootnote} ${syncStatus === 'local' ? styles.historyFootnoteWarn : ''}`}
                data-tv-sync-status={syncStatus}
              >
                {syncStatus === 'synced'
                  ? copy.historySyncSynced
                  : syncStatus === 'checking'
                    ? copy.historySyncChecking
                    : copy.historySyncLocal}
              </p>
            </>
          )}

          {tab === 'search' && (
            <>
              <div className={styles.controls}>
                <div className={styles.searchField} role="search" aria-label={copy.searchLabel}>
                  <span className={styles.searchIcon} aria-hidden="true"><SearchGlyph /></span>
                  <input
                    type="search"
                    className={styles.searchInput}
                    value={query}
                    onChange={event => setQuery(event.currentTarget.value)}
                    aria-label={copy.searchLabel}
                    placeholder={copy.searchPlaceholder}
                    autoComplete="off"
                    maxLength={MAX_QUERY_LENGTH}
                  />
                  {query && <span className={styles.searchCount} role="status">{copy.filmCount(searchResults.length + officialResults.length)}</span>}
                </div>
              </div>

              <div className={styles.quickRow} data-tv-rail="quick" role="group" aria-label={copy.searchQuick}>
                {(locale === 'zh'
                  ? ['柯南剧场版', '恐怖', '黑色电影', '科幻', '希区柯克', '默片']
                  : ['Conan Movies', 'Horror', 'Film Noir', 'Sci-Fi', 'Hitchcock', 'Silent']
                ).map(term => (
                  <button
                    key={term}
                    type="button"
                    data-tv-card={`quick-${term}`}
                    className={`${styles.filterChip} ${normalizedQuery === term.toLowerCase() ? styles.filterActive : ''}`}
                    aria-pressed={normalizedQuery === term.toLowerCase()}
                    onClick={() => {
                      const active = normalizedQuery === term.toLowerCase();
                      setQuery(active ? '' : term);
                      setKeyboardOpen(false);
                    }}
                  >
                    {term}
                  </button>
                ))}
                <button
                  type="button"
                  data-tv-card="quick-clear"
                  className={styles.filterChip}
                  onClick={() => {
                    setQuery('');
                    setKeyboardOpen(true);
                  }}
                >
                  {copy.keyClear}
                </button>
                <button
                  type="button"
                  data-tv-card="quick-keyboard"
                  className={styles.filterChip}
                  onClick={() => {
                    setKeyboardOpen(true);
                    window.setTimeout(() => {
                      document.querySelector<HTMLElement>('[data-tv-card="key-A"]')?.focus();
                    }, 160);
                  }}
                >
                  {copy.keyKeyboard}
                </button>
              </div>

              {keyboardOpen && (
              <div className={styles.keyboard} role="group" aria-label={copy.searchKeyboard}>
                <p className={styles.keyboardHint}>{copy.searchKeyboard}</p>
                {[
                  ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
                  ['H', 'I', 'J', 'K', 'L', 'M', 'N'],
                  ['O', 'P', 'Q', 'R', 'S', 'T', 'U'],
                  ['V', 'W', 'X', 'Y', 'Z', copy.keySpace, copy.keyDelete, copy.keyDone],
                ].map((row, rowIndex) => (
                  <div key={`keys-${rowIndex}`} className={styles.keyRow} data-tv-rail={`keys-${rowIndex}`}>
                    {row.map(label => (
                      <button
                        key={label}
                        type="button"
                        data-tv-card={`key-${label}`}
                        className={styles.key}
                        onClick={() => {
                          if (label === copy.keySpace) setQuery(current => (current + ' ').slice(0, MAX_QUERY_LENGTH));
                          else if (label === copy.keyDelete) setQuery(current => current.slice(0, -1));
                          else if (label === copy.keyDone) {
                            setKeyboardOpen(false);
                            window.setTimeout(() => {
                              const next = document.querySelector<HTMLElement>('[data-tv-rail^="results-"] [data-tv-card]')
                                ?? document.querySelector<HTMLElement>('[data-tv-card="quick-clear"]');
                              next?.focus();
                            }, 160);
                          } else setQuery(current => (current + label.toLowerCase()).slice(0, MAX_QUERY_LENGTH));
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              )}

              <OfficialShelf items={officialResults} locale={locale} tvMode={tvMode} search grid={!showLocalResults} />
              {showLocalResults && (
                <section className={styles.section} aria-labelledby="meteor-tv-results-title">
                  <SectionHead
                    id="meteor-tv-results-title"
                    title={isSearching ? copy.resultsTitle : copy.all}
                    blurb={copy.filmCount(searchResults.length)}
                  />
                  {resultRows.map((row, index) => (
                    <div key={`results-${index}`} className={styles.rail} data-tv-rail={`results-${index}`}>
                      {row.map(film => (
                        <FilmCard
                          key={film.id}
                          film={film}
                          locale={locale}
                          copy={copy}
                          progress={cardProgress(film)}
                          onOpen={openWatchedFilm}
                        />
                      ))}
                    </div>
                  ))}
                  {searchResults.length === 0 && <p className={styles.emptyNote}>{copy.resultsEmpty}</p>}
                </section>
              )}
            </>
          )}

        </div>
      </main>

      {!playingFilm && playbackNotice && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100 }}>{playbackNotice}</div>
      )}

      {screensaver && (
        <div
          className={styles.screensaver}
          data-tv-screensaver
          role="dialog"
          aria-modal="true"
          aria-label={copy.screensaverHint}
        >
          <div className={styles.screensaverWall} aria-hidden="true">
            {standbyArtwork.map((image, index) => (
              <img
                key={image}
                src={image}
                alt=""
                className={styles.screensaverStill}
                style={{ '--still-index': index } as CSSProperties}
                decoding="async"
              />
            ))}
          </div>
          <div className={styles.screensaverShade} aria-hidden="true" />
          <div className={styles.screensaverCopy}>
            <p className={styles.screensaverKicker}>{copy.screensaverKicker}</p>
            <time className={styles.screensaverClock}>{clock}</time>
            <p className={styles.screensaverNow}>{standbyRecent ? copy.recentTitle : copy.screensaverRecommendation}</p>
            <h2 className={styles.screensaverTitle}>{standbyFilm.title[locale]}</h2>
            {standbyPosition && isStarted(standbyPosition) && (
              <p className={styles.screensaverProgress}>{copy.progress} {formatClock(standbyPosition.current)}</p>
            )}
            <p className={styles.screensaverHint}>{copy.screensaverHint}</p>
          </div>
        </div>
      )}

      {activeFilm && (
        <div
          className={styles.detailBackdrop}
          role="presentation"
          onClick={() => setActiveFilm(null)}
        >
          <div
            className={`glass-lg ${styles.detailSheet}`}
            data-tv-detail="1"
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
              data-tv-detail-close="1"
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

      {randomOpen && randomFilm && (
        <div className={styles.randomBackdrop} role="presentation" onClick={closeRandom}>
          <div
            className={`glass-lg ${styles.randomSheet}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="meteor-tv-random-title"
            data-tv-random
            onClick={event => event.stopPropagation()}
          >
            <button
              type="button"
              data-tv-card="random-close"
              className={styles.closeButton}
              onClick={closeRandom}
              aria-label={copy.randomClose}
            >
              <CloseGlyph />
            </button>
            <div className={styles.randomPosterWrap}>
              <img src={tvFilmPosterUrl(randomFilm)} alt="" className={styles.randomPoster} decoding="async" />
            </div>
            <div className={styles.randomBody}>
              <p className={styles.detailKicker}>{copy.randomKicker}</p>
              <h2 id="meteor-tv-random-title" className={styles.randomTitle}>{randomFilm.title[locale]}</h2>
              <p className={styles.randomMeta}>
                {randomFilm.originalTitle} · {randomFilm.year} · {copy.runtime(randomFilm.runtimeMinutes)} ·{' '}
                {randomFilm.genres.map(genre => genre[locale]).join(' / ')}
              </p>
              <p className={styles.randomSummary}>{randomFilm.summary[locale]}</p>
              <p className={styles.randomLede}>{copy.randomLede}</p>
              <div className={styles.randomModes} data-tv-rail="random-modes">
                {([
                  ['all', copy.randomAll],
                  ['unwatched', copy.randomUnwatched],
                  ['short', copy.randomShort],
                ] as const).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    data-tv-card={`random-mode-${mode}`}
                    className={`${styles.filterChip} ${randomMode === mode ? styles.filterActive : ''}`}
                    aria-pressed={randomMode === mode}
                    onClick={() => chooseRandomMode(mode)}
                  >
                    {label}
                  </button>
                ))}
                <span className={styles.randomCount}>{copy.randomCount(randomCandidateCount)}</span>
              </div>
              <div className={styles.randomActions} data-tv-rail="random-actions">
                <button type="button" data-tv-card="random-play" className={styles.primaryButton} onClick={startRandomFilm}>
                  <span aria-hidden="true"><PlayGlyph /></span>
                  {copy.randomPlay}
                </button>
                <button type="button" data-tv-card="random-again" className={styles.secondaryButton} onClick={() => setRandomFilm(pickRandomFilm(randomMode))}>
                  <span aria-hidden="true"><ShuffleGlyph /></span>
                  {copy.randomAgain}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {liveChannel && (
        <LiveChannelDialog channel={liveChannel} locale={locale} onClose={() => {
          setLiveChannel(null);
          cardById(`live-${liveChannel.id}`)?.focus({ preventScroll: true });
        }} />
      )}

      {playingFilm && (
        <div
          ref={playerRef}
          className={`${styles.playerBackdrop} ${fullscreen ? styles.playerFullscreen : ''} ${audioOnly ? styles.playerAudioOnly : ''} ${miniMode ? styles.playerMini : ''} ${floatingMini ? styles.playerFloating : ''}`}
          data-tv-player="1"
          data-tv-player-fullscreen={fullscreen ? '1' : '0'}
          role="dialog"
          aria-modal={miniMode || floatingMini ? undefined : true}
          aria-hidden={miniMode || undefined}
          tabIndex={-1}
          aria-label={playingFilm.title[locale]}
          onPointerMove={() => revealChrome()}
        >
          {playbackNotice}
          {floatingMini && (
            <div className={styles.playerFloatingBar}>
              <span>{playingFilm.title[locale]}</span>
              <button type="button" onClick={() => { setFloatingMini(false); revealChrome(); }}>
                {locale === 'zh' ? '还原' : 'Expand'}
              </button>
              <button type="button" className={styles.playerFloatingClose} onClick={closePlayer} aria-label={copy.close}>
                <CloseGlyph />
              </button>
            </div>
          )}
          {audioOnly && (
            <div
              className={styles.playerAudioArt}
              style={playerPoster ? { backgroundImage: `url("${playerPoster}")` } : undefined}
              aria-hidden="true"
            >
              <span className={styles.playerAudioShade} />
              <span className={styles.playerAudioCopy}>
                <span>{locale === 'zh' ? '正在播放 · 只听音频' : 'Audio only'}</span>
                <strong>{playingFilm.title[locale]}</strong>
              </span>
            </div>
          )}
          <video
            key={`${playingFilm.id}-${sourceIndex}`}
            className={`${styles.playerVideo} ${videoZoom > 1 ? styles.playerVideoZoomed : ''}`}
            style={videoZoom > 1 ? { transform: `scale(${videoZoom})` } : undefined}
            src={'previewType' in playingFilm
              ? playingFilm.previewType === 'mp4' ? sourceUrl : undefined
              : tvFilmPlaybackUrl(playingFilm)}
            poster={'previewType' in playingFilm ? undefined : tvFilmHeroUrl(playingFilm)}
            ref={videoRef}
            autoPlay={(playingPreview?.sources?.length ?? 0) < 2}
            playsInline
            preload="metadata"
            draggable={false}
            onContextMenu={event => event.preventDefault()}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={event => {
              event.currentTarget.volume = volume.current;
              event.currentTarget.playbackRate = playbackRateRef.current;
              handleLoadedMetadata(event);
            }}
            onDurationChange={event => setRuntime(event.currentTarget.duration || 0)}
            onCanPlay={event => restoreSourcePlayback(event.currentTarget)}
            onPlaying={() => recordSourcePlayback('playing')}
            onPlay={() => { setPaused(false); revealChrome(); }}
            onPause={event => {
              setPaused(true);
              rememberProgress(playingFilm, event.currentTarget, true);
              revealChrome(false);
            }}
            onEnded={handleEnded}
            onError={event => {
              recordSourcePlayback('unavailable');
              const total = playingPreview?.sources?.length ?? 0;
              if (sourceIndex + 1 < total) {
                const video = event.currentTarget;
                sourceResumeRef.current = {
                  time: Number.isFinite(video.duration) ? Math.min(video.currentTime, Math.max(0, video.duration - 2)) : 0,
                  paused: false,
                };
                setPlaybackError(false);
                setSourceIndex(sourceIndex + 1);
                return;
              }
              setPlaybackError(true);
            }}
            onPointerDown={handleVideoPointerDown}
            onPointerMove={handleVideoPointerMove}
            onPointerUp={handleVideoPointerUp}
            onPointerCancel={handleVideoPointerCancel}
          />
          {playbackContext.kind === 'channel' && !runtime && !playbackError && (
            <div className={styles.channelLoading} aria-live="polite">
              <span className={styles.channelLoadingDot} aria-hidden="true" />
              <strong>{copy.channelConnecting}</strong>
              <span>{formatClock(playbackContext.offsetSeconds)} · {copy.channelLive}</span>
            </div>
          )}
          {speedBoost && (
            <div className={styles.playerSpeedBadge} role="status">
              <strong>2×</strong>
              <span>{locale === 'zh' ? '倍速播放中' : 'Speed boost'}</span>
            </div>
          )}
          {playerHint && (
            <div className={styles.playerHint} role="status" aria-live="polite">
              {playerHint}
            </div>
          )}
          <div className={`${styles.playerChrome} ${(!ended && (chromeOn || paused || playbackError) || ended && Boolean(playingPreview)) ? styles.playerChromeOn : ''}`}>
            <div className={styles.playerChromeTop}>
              <div>
                <strong>{playingFilm.title[locale]}</strong>
                {playbackContext.kind === 'channel' ? (
                  <span className={styles.playerLive}>
                    <i aria-hidden="true" />
                    LIVE · CH.{getChannelById(playbackContext.channelId).number} {playbackContext.channelName}
                  </span>
                ) : 'previewType' in playingFilm ? (
                  playingFilm.direct ? null : <span>{locale === 'zh' ? '试播' : 'Preview'}</span>
                ) : (
                  <span>{playingFilm.year} · {playingFilm.originalTitle}</span>
                )}
              </div>
              <button
                type="button"
                className={styles.playerClose}
                data-tv-player-close="1"
                onClick={closePlayer}
                aria-label={copy.close}
              >
                <CloseGlyph />
              </button>
            </div>
            {paused && !playbackError && (
              <button
                type="button"
                className={styles.playerPauseGlyph}
                onClick={togglePlay}
                aria-label={locale === 'zh' ? '继续播放' : 'Resume playback'}
              >
                <svg viewBox="0 0 24 24" width="86" height="86" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            )}
            {gestureNotice && !ended && (
              <div className={styles.playerGesture} role="status" aria-live="polite">
                <span className={styles.playerGestureCard}>
                  <span className={styles.playerGestureArrow} aria-hidden="true">
                    {gestureNotice.direction === 'back' ? (
                      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 6 3 12l6 6" />
                        <path d="M3 12h12a6 6 0 0 1 0 12" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 6 6 6-6 6" />
                        <path d="M21 12H9a6 6 0 0 0 0 12" />
                      </svg>
                    )}
                  </span>
                  <strong>
                    {gestureNotice.direction === 'back'
                      ? (locale === 'zh' ? '后退' : 'Rewind')
                      : (locale === 'zh' ? '快进' : 'Forward')}{' '}
                    {gestureNotice.seconds}s
                  </strong>
                  {Number.isFinite(runtime) && runtime > 0 && (
                    <span>
                      {formatClock(Math.max(0, Math.min(
                        runtime,
                        playhead + (gestureNotice.direction === 'back' ? -gestureNotice.seconds : gestureNotice.seconds),
                      )))}
                    </span>
                  )}
                </span>
              </div>
            )}
            <div className={styles.playerBar}>
              <button type="button" className={styles.playerToggle} onClick={togglePlay} aria-label={paused ? '播放' : '暂停'}>
                {paused ? <PlayGlyph /> : <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>}
              </button>
              <span className={styles.playerClock}>{Number.isFinite(runtime) && runtime > 0 ? formatClock(playhead) : '--:--'}</span>
              <input type="range" className={styles.playerSeek} min={0}
                max={Number.isFinite(runtime) && runtime > 0 ? runtime : 1} step="0.1"
                value={Number.isFinite(runtime) && runtime > 0 ? Math.min(runtime, playhead) : 0}
                disabled={!Number.isFinite(runtime) || runtime <= 0}
                aria-label={locale === 'zh' ? '播放进度' : 'Playback position'}
                aria-valuetext={formatClock(playhead)}
                onChange={event => seekTo(event.currentTarget.valueAsNumber)}
              />
              <span className={styles.playerClock}>{Number.isFinite(runtime) && runtime > 0 ? formatClock(runtime) : '--:--'}</span>
              <span className={styles.playerBarBreak} aria-hidden="true" />
              <button
                type="button"
                className={`${styles.playerAction} ${styles.playerUtilityAction}`}
                aria-pressed={audioOnly}
                onClick={toggleAudioOnly}
              >
                {audioOnly
                  ? (locale === 'zh' ? '显示画面' : 'Show video')
                  : (locale === 'zh' ? '只听音频' : 'Audio only')}
              </button>
              <button
                type="button"
                className={`${styles.playerAction} ${styles.playerUtilityAction}`}
                onClick={() => void toggleMiniPlayer()}
              >
                {locale === 'zh' ? '小窗' : 'Mini player'}
              </button>
              <button
                type="button"
                className={`${styles.playerAction} ${styles.playerUtilityAction}`}
                onClick={cyclePlaybackRate}
              >
                {locale === 'zh' ? '倍速' : 'Speed'} {playbackRate === 1 ? '1.0' : playbackRate}×
              </button>
              {playingPreview?.sources && playingPreview.sources.length > 1 && (
                <select
                  className={styles.playerAction}
                  aria-label={copy.playbackSource}
                  value={sourceIndex}
                  onChange={event => switchSource(Number(event.currentTarget.value))}
                >
                  {playingPreview.sources.map(({ label, url }, index) => {
                    const status = sourceStatuses?.preview === playingPreview
                      ? sourceStatuses.observed[url] ?? sourceStatuses.probed[url] : undefined;
                    return <option key={url} value={index}>
                      {playbackSourceLabel(label[locale], status ?? 'checking', locale)}
                    </option>;
                  })}
                </select>
              )}
              {availableQualities.length > 1 && (
                <select
                  className={styles.playerAction}
                  aria-label={copy.playbackQuality}
                  value={selectedQuality}
                  onChange={event => selectQuality(Number(event.currentTarget.value))}
                >
                  <option value={-1}>{copy.playbackQualityAuto}</option>
                  {availableQualities.map(({ index, label }) => <option key={index} value={index}>{label}</option>)}
                </select>
              )}
              {playingPreview && playingEpisodes.length > 0 && (
                <select className={styles.playerAction} aria-label={copy.episodePicker}
                  value={playingPreview.id} onChange={event => {
                    const next = playingEpisodes.find(item => item.id === event.currentTarget.value);
                    if (next && next.id !== playingPreview.id) startFilm(next);
                  }}>
                  {playingEpisodes.map(item => (
                    <option key={item.id} value={item.id}>{copy.episodeLabel(String(item.episode))}</option>
                  ))}
                </select>
              )}
              <button type="button" className={`${styles.playerAction} ${styles.playerUtilityAction} ${styles.playerFullscreenButton}`} onClick={() => void toggleFullscreen()}>
                {fullscreen ? (locale === 'zh' ? '退出全屏' : 'Exit fullscreen') : (locale === 'zh' ? '全屏' : 'Fullscreen')}
              </button>
            </div>
          </div>
          {!ended && volumeNotice !== null && (
            <div className={styles.volumeNotice} role="status">
              {locale === 'zh' ? '音量' : 'Volume'} {volumeNotice}%
            </div>
          )}
          {ended && upNextFilm && (
            <div className={styles.upNext}>
              <div className={styles.upNextArt} aria-hidden="true">
                <img src={tvFilmHeroUrl(upNextFilm)} alt="" decoding="async" />
              </div>
              <div className={styles.upNextShade} aria-hidden="true" />
              <div className={styles.upNextContent}>
                <p className={styles.upNextKicker}>{playbackChannel ? copy.channelUpNext : copy.upNext}</p>
                <h2 className={styles.upNextTitle}>{upNextFilm.title[locale]}</h2>
                <p className={styles.upNextMeta}>
                  {upNextFilm.originalTitle} · {upNextFilm.year} · {playbackChannel?.kind === 'queue' ? copy.channelQueueMeta : copy.runtime(upNextFilm.runtimeMinutes)} ·{' '}
                  {upNextFilm.genres.map(genre => genre[locale]).join(' / ')}
                </p>
                <p className={styles.upNextSummary}>{upNextFilm.summary[locale]}</p>
                <div className={styles.upNextActions}>
                  <button
                    ref={nextPlayRef}
                    type="button"
                    className={styles.primaryButton}
                    onClick={startUpNext}
                  >
                    <span aria-hidden="true"><PlayGlyph /></span>
                    {copy.play}
                  </button>
                </div>
                <p className={styles.upNextHint}>{copy.upNextHint}</p>
              </div>
            </div>
          )}
          {playbackError && (
            <div className={styles.playerError} role="alert">
              <p>{playingPreview?.direct ? copy.directPlayError : copy.playError}</p>

            </div>
          )}
        </div>
      )}
    </div>
  );
}
