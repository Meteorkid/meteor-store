import { describe, expect, it } from 'vitest';
import type { TvChannel } from '@/data/tv-channels';
import type { TvFilm } from '@/data/tv-films';
import { buildQueueSchedule, nextQueueFilm } from '@/lib/tv/channel-schedule';

const channel: TvChannel = {
  id: 'classics',
  kind: 'queue',
  number: '01',
  name: { zh: '新片台', en: 'Now' },
  tagline: { zh: '连播', en: 'Queue' },
  description: { zh: '连播', en: 'Queue' },
  filmIds: [],
  accent: '#fff',
};

function film(id: string, runtimeMinutes: number): TvFilm {
  return {
    id,
    title: { zh: id, en: id },
    originalTitle: id,
    year: 2024,
    runtimeMinutes,
    genres: [],
    summary: { zh: '', en: '' },
    archiveId: '',
    file: '',
    collection: 'scifi',
    director: '',
    cast: [],
    license: 'cc0',
    accent: '#fff',
  };
}

describe('queue channel schedule', () => {
  it('starts the first film from the beginning and lists the next four', () => {
    const films = [film('a', 100), film('b', 45), film('c', 120), film('d', 90), film('e', 80), film('f', 70)];
    const schedule = buildQueueSchedule(channel, films, 1_700_000_000_000);
    expect(schedule.cycleSeconds).toBe(0);
    expect(schedule.offsetSeconds).toBe(0);
    expect(schedule.current.film.id).toBe('a');
    expect(schedule.next.film.id).toBe('b');
    expect(schedule.upcoming.map(program => program.film.id)).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  it('advances in order and stops at the end without looping', () => {
    const films = [film('a', 100), film('b', 45), film('c', 120)];
    expect(nextQueueFilm(films, 'a')?.id).toBe('b');
    expect(nextQueueFilm(films, 'b')?.id).toBe('c');
    expect(nextQueueFilm(films, 'c')).toBeNull();
  });
});
