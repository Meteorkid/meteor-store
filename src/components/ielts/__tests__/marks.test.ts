import { describe, expect, it } from 'vitest';
import { markKey, parseIeltsMarked, parseIeltsMarkedSnapshot } from '../marks';

describe('marks helpers', () => {
  it('derives a per-slug localStorage key', () => {
    expect(markKey('task2-advantage-remote-work')).toBe('ielts:marked:task2-advantage-remote-work');
  });

  it('drops invalid entries, dedupes and sorts', () => {
    expect(parseIeltsMarked('[7,1,1,-2,3.5,"4",null,0]')).toEqual([0, 1, 7]);
    expect(parseIeltsMarked('{"a":1}')).toEqual([]);
    expect(parseIeltsMarked('not json')).toEqual([]);
    expect(parseIeltsMarked(null)).toEqual([]);
  });

  it('parses the aggregated snapshot used by the library', () => {
    const map = parseIeltsMarkedSnapshot('a=2;b-1=5;broken;c=0;d=abc');
    expect([...map.entries()]).toEqual([['a', 2], ['b-1', 5]]);
    expect(parseIeltsMarkedSnapshot('').size).toBe(0);
  });
});
