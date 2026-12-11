import { describe, expect, it } from 'vitest';
import type { AlignedParagraph } from '../alignment';
import { alignedContextForWord, dictionarySupportsContext, wordOccurrence } from '../word-context';

function paragraph(overrides: Partial<AlignedParagraph>): AlignedParagraph {
  return {
    z: [], zc: [], e: [], ec: [], zl: [], el: [],
    ...overrides,
  };
}

describe('逐词对齐语境义', () => {
  it('单词短链接直接作为语境义', () => {
    const p = paragraph({ z: ['道德'], zc: [1], e: ['moral'], ec: [1], zl: [[0]], el: [[0]] });
    expect(alignedContextForWord(p, 'moral', 0)).toMatchObject({ text: '道德', wordIndex: 0, zhIndices: [0] });
  });

  it('整句碎片、重复词、数量短语都不给语境义', () => {
    for (const text of ['值得值得', '一个多元', '从小到大']) {
      const p = paragraph({ z: [text], zc: [1], e: ['x'], ec: [1], zl: [[0]], el: [[0]] });
      expect(alignedContextForWord(p, 'x', 0)).toBeNull();
    }
  });

  it('没有链接、纯虚词、标点、长跨度都不给语境义', () => {
    expect(alignedContextForWord(paragraph({ z: ['道德'], zc: [1], e: ['moral'], ec: [1], zl: [[]], el: [[]] }), 'moral', 0)).toBeNull();
    expect(alignedContextForWord(paragraph({ z: ['的'], zc: [1], e: ['of'], ec: [1], zl: [[0]], el: [[0]] }), 'of', 0)).toBeNull();
    expect(alignedContextForWord(paragraph({ z: ['，'], zc: [0], e: ['comma'], ec: [1], zl: [[0]], el: [[0]] }), 'comma', 0)).toBeNull();
    const long = paragraph({
      z: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'],
      zc: Array(10).fill(1), e: ['span'], ec: [1], zl: [[0, 9]], el: [[0, 9]],
    });
    expect(alignedContextForWord(long, 'span', 0)).toBeNull();
  });

  it('只保留中文链接，并在边缘裁掉虚词', () => {
    const p = paragraph({
      z: ['的', '道德', '的'], zc: [0, 1, 0], e: ['moral'], ec: [1], zl: [[0], [0], [0]], el: [[0, 1, 2]],
    });
    expect(alignedContextForWord(p, 'moral', 0)?.text).toBe('道德');
  });

  it('同段重复出现必须靠词下标定位；没有下标时宁可不给', () => {
    const p = paragraph({
      z: ['暴力', '武力'], zc: [1, 1], e: ['force', 'force'], ec: [1, 1],
      zl: [[0], [1]], el: [[0], [1]],
    });
    expect(alignedContextForWord(p, 'force', 1)?.text).toBe('武力');
    expect(alignedContextForWord(p, 'force')).toBeNull();
    expect(wordOccurrence(p, 'force', 1)).toBe(1);
  });

  it('词下标与词不一致时拒绝，避免把别的词的解释串进来', () => {
    const p = paragraph({ z: ['道德'], zc: [1], e: ['moral'], ec: [1], zl: [[0]], el: [[0]] });
    expect(alignedContextForWord(p, 'moral', 3)).toBeNull();
  });

  it('四字词和多词拼接不再作为语境义', () => {
    const four = paragraph({ z: ['葵花宝典'], zc: [1], e: ['sunflower'], ec: [1], zl: [[0]], el: [[0]] });
    expect(alignedContextForWord(four, 'sunflower', 0)).toBeNull();
    const multi = paragraph({
      z: ['告诉', '说'], zc: [1, 1], e: ['tell'], ec: [1], zl: [[0], [0]], el: [[0, 1]],
    });
    expect(alignedContextForWord(multi, 'tell', 0)).toBeNull();
  });

  it('基础词典义项校验挡掉同形错链，保留确切的语境义', () => {
    expect(dictionarySupportsContext('force', '暴力')).toBe(true);
    expect(dictionarySupportsContext('model', '模特儿')).toBe(true);
    expect(dictionarySupportsContext('medical', '医学界')).toBe(true);
    expect(dictionarySupportsContext('sunflower', '葵花宝典')).toBe(false);
    expect(dictionarySupportsContext('lesson', '背课')).toBe(false);
    expect(dictionarySupportsContext('love', '爱是')).toBe(false);
    expect(dictionarySupportsContext('control', '管不住')).toBe(false);
  });
});
