import { describe, expect, it } from 'vitest';
import { resolveAlignedWordAction } from '../AlignedText';

describe('逐词点击行为', () => {
  it('有对应词时只高亮对应的那几个词', () => {
    expect(resolveAlignedWordAction([2, 4], false, false)).toEqual({ kind: 'select', targets: [2, 4] });
  });

  it('再次点同一个词取消高亮', () => {
    expect(resolveAlignedWordAction([2, 4], false, true)).toEqual({ kind: 'clear' });
  });

  it('英文词没有对应词时单击直接查词', () => {
    expect(resolveAlignedWordAction([], true, false)).toEqual({ kind: 'lookup' });
  });

  it('中文词没有对应词时不查词，只清空选择', () => {
    expect(resolveAlignedWordAction([], false, false)).toEqual({ kind: 'clear' });
  });
});
