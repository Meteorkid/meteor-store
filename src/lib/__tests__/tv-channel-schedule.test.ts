import { describe, expect, it } from 'vitest';
import { tvChannels } from '@/data/tv-channels';
import {
  TV_CHANNEL_EPOCH,
  buildChannelSchedule,
  nextChannelFilm,
} from '@/lib/tv/channel-schedule';

describe('电影台排片', () => {
  it('从固定 epoch 开始播放频道片单的第一部', () => {
    const channel = tvChannels.find(item => item.id === 'classics')!;
    const schedule = buildChannelSchedule(channel, TV_CHANNEL_EPOCH);

    expect(schedule.current.film.id).toBe('metropolis');
    expect(schedule.offsetSeconds).toBe(0);
    expect(schedule.upcoming).toHaveLength(5);
    expect(schedule.next.film.id).toBe('nosferatu');
  });

  it('按片长循环，半场接入时给出已播秒数', () => {
    const channel = tvChannels.find(item => item.id === 'classics')!;
    const first = buildChannelSchedule(channel, TV_CHANNEL_EPOCH).current.film;
    const at = TV_CHANNEL_EPOCH + (first.runtimeMinutes * 60 + 125) * 1000;
    const schedule = buildChannelSchedule(channel, at);

    expect(schedule.current.film.id).toBe('nosferatu');
    expect(schedule.offsetSeconds).toBe(125);
    expect(schedule.current.startAt).toBe(at - 125_000);
  });

  it('下一场从当前场结束时开始，频道片尾按片单顺序轮转', () => {
    const channel = tvChannels.find(item => item.id === 'noir')!;
    const schedule = buildChannelSchedule(channel, TV_CHANNEL_EPOCH);
    expect(schedule.next.startAt).toBe(schedule.current.endAt);
    expect(nextChannelFilm(channel, schedule.current.film.id)).toBe(schedule.next.film);
    expect(nextChannelFilm(channel, channel.filmIds.at(-1)!)).toBe(schedule.current.film);
  });

  it('每个频道都能给出连续的 5 场，不会出现空档', () => {
    for (const channel of tvChannels) {
      const schedule = buildChannelSchedule(channel, TV_CHANNEL_EPOCH + 123_456_000);
      expect(schedule.films.length).toBeGreaterThan(0);
      for (let index = 1; index < schedule.upcoming.length; index += 1) {
        expect(schedule.upcoming[index].startAt).toBe(schedule.upcoming[index - 1].endAt);
      }
    }
  });
});
