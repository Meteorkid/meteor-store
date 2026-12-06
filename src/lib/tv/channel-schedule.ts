import { tvFilms, type TvFilm } from '@/data/tv-films';
import type { TvChannel, TvChannelId } from '@/data/tv-channels';
import { tvChannels } from '@/data/tv-channels';

/** 所有频道共用同一个起点，保证电视、手机、刷新后的排片一致。 */
export const TV_CHANNEL_EPOCH = Date.UTC(2026, 0, 1, 0, 0, 0);

export type TvChannelProgram = {
  film: TvFilm;
  /** 本场在时间轴上的开始/结束时间（毫秒）。 */
  startAt: number;
  endAt: number;
  /** 当前场次已经播了多少秒；非当前场次为 0。 */
  elapsedSeconds: number;
  index: number;
};

export type TvChannelSchedule = {
  channel: TvChannel;
  films: TvFilm[];
  cycleSeconds: number;
  /** 当前场次已经播出的秒数。 */
  offsetSeconds: number;
  current: TvChannelProgram;
  next: TvChannelProgram;
  /** 当前场次 + 后续四场，用于“今日排片”。 */
  upcoming: TvChannelProgram[];
};

export function getChannelById(id: TvChannelId): TvChannel {
  return tvChannels.find(channel => channel.id === id) ?? tvChannels[0];
}

export function getChannelFilms(channel: TvChannel): TvFilm[] {
  const byId = new Map(tvFilms.map(film => [film.id, film]));
  const films = channel.filmIds.flatMap(id => {
    const film = byId.get(id);
    return film ? [film] : [];
  });
  return films.length > 0 ? films : tvFilms;
}

function positiveModulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

/**
 * 把频道片单按“片长循环”换算成当前正在播的场次。
 *
 * 这里只做时间计算，不启动转码或推流：客户端拿到 offsetSeconds 后直接
 * seek 到对应位置，所以多端会落在同一场、同一分钟。实际片源时长与片长
 * 元数据可能有一两分钟误差，对“电视”来说在可接受范围内。
 */
export function buildChannelSchedule(channel: TvChannel, now = Date.now()): TvChannelSchedule {
  const films = getChannelFilms(channel);
  const durations = films.map(film => Math.max(1, film.runtimeMinutes) * 60);
  const cycleSeconds = durations.reduce((sum, seconds) => sum + seconds, 0);
  const nowSeconds = Math.floor(now / 1000);
  const elapsed = positiveModulo(nowSeconds - Math.floor(TV_CHANNEL_EPOCH / 1000), cycleSeconds);

  let cursor = 0;
  let currentIndex = 0;
  for (let index = 0; index < films.length; index += 1) {
    const duration = durations[index];
    if (elapsed < cursor + duration) {
      currentIndex = index;
      break;
    }
    cursor += duration;
  }

  const offsetSeconds = elapsed - cursor;
  const currentStart = now - offsetSeconds * 1000;
  const currentFilm = films[currentIndex];
  const currentDuration = durations[currentIndex];
  const current: TvChannelProgram = {
    film: currentFilm,
    startAt: currentStart,
    endAt: currentStart + currentDuration * 1000,
    elapsedSeconds: offsetSeconds,
    index: currentIndex,
  };

  const upcoming: TvChannelProgram[] = [current];
  let programStart = current.endAt;
  for (let step = 1; step < 5; step += 1) {
    const index = (currentIndex + step) % films.length;
    const duration = durations[index] * 1000;
    upcoming.push({
      film: films[index],
      startAt: programStart,
      endAt: programStart + duration,
      elapsedSeconds: 0,
      index,
    });
    programStart += duration;
  }

  return {
    channel,
    films,
    cycleSeconds,
    offsetSeconds,
    current,
    next: upcoming[1],
    upcoming,
  };
}

/** 播放器在频道片尾使用：按频道片单顺序拿下一部，而不是按“个性化推荐”。 */
export function nextChannelFilm(channel: TvChannel, filmId: string): TvFilm | null {
  const films = getChannelFilms(channel);
  const index = films.findIndex(film => film.id === filmId);
  if (index < 0) return films[0] ?? null;
  return films[(index + 1) % films.length] ?? null;
}

export function formatChannelTime(timestamp: number, locale: 'zh' | 'en'): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale !== 'zh',
  }).format(timestamp);
}
/**
 * 最近上架连播台：按调用方给的顺序排，不按时间轴循环。
 * 当前场次从片头开始；播完由播放器拿下一部，最后一部之后停下。
 */
export function buildQueueSchedule(
  channel: TvChannel,
  films: TvFilm[],
  now = Date.now(),
): TvChannelSchedule {
  if (films.length === 0) {
    throw new Error('buildQueueSchedule requires at least one film');
  }
  const upcoming: TvChannelProgram[] = films.slice(0, 5).map((film, index) => ({
    film,
    startAt: now,
    endAt: now + Math.max(1, film.runtimeMinutes) * 60 * 1000,
    elapsedSeconds: 0,
    index,
  }));
  return {
    channel,
    films,
    cycleSeconds: 0,
    offsetSeconds: 0,
    current: upcoming[0],
    next: upcoming[1] ?? upcoming[0],
    upcoming,
  };
}

/** 连播台不循环：到片单末尾返回 null，让播放器停在结束页。 */
export function nextQueueFilm(films: TvFilm[], filmId: string): TvFilm | null {
  const index = films.findIndex(film => film.id === filmId);
  if (index < 0) return films[0] ?? null;
  return films[index + 1] ?? null;
}
