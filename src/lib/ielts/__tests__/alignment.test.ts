import { describe, expect, it } from 'vitest';
import { loadIeltsAlignment } from '../alignment';

describe('雅思逐词对齐数据', () => {
  it('每一侧的长度、双向索引和 token 拼接都自洽', async () => {
    const data = await loadIeltsAlignment('task1-general-formal-volunteer-application');
    expect(data?.v).toBe(1);
    expect(data?.segments.length).toBeGreaterThan(0);

    for (const segment of data!.segments) {
      for (const side of ['low', 'high'] as const) {
        const alignment = segment[side];
        expect(alignment).toBeTruthy();
        expect(alignment!.z.length).toBe(alignment!.zc.length);
        expect(alignment!.z.length).toBe(alignment!.zl.length);
        expect(alignment!.e.length).toBe(alignment!.ec.length);
        expect(alignment!.e.length).toBe(alignment!.el.length);
        expect(alignment!.z.join('')).not.toBe('');
        expect(alignment!.e.join('')).not.toBe('');

        alignment!.zl.forEach((links, zhIndex) => {
          for (const enIndex of links) {
            expect(alignment!.el[enIndex]).toContain(zhIndex);
          }
        });
        alignment!.el.forEach((links, enIndex) => {
          for (const zhIndex of links) {
            expect(alignment!.zl[zhIndex]).toContain(enIndex);
          }
        });
      }
    }
  });

  it('未知 slug 返回 null，交由页面回退纯文本', async () => {
    expect(await loadIeltsAlignment('not-a-real-pair')).toBeNull();
  });
});
