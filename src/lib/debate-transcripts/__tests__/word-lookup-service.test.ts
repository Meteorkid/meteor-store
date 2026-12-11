import { beforeEach, describe, expect, it, vi } from 'vitest';

const mock = vi.hoisted(() => ({ meaning: vi.fn(), receipt: vi.fn() }));
vi.mock('@/lib/ielts/word-lookup-service', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/ielts/word-lookup-service')>(),
  requestMeaningCached: mock.meaning,
}));
vi.mock('@/lib/ielts/vocabulary-receipt', () => ({ issueVocabularyReceipt: mock.receipt }));

import { lookupDebateWord, sentenceContainingWord } from '../word-lookup-service';
import { WordLookupError } from '@/lib/ielts/word-lookup-service';

const meaning = {
  entry: { word: 'swapping', lemma: 'swap', partOfSpeech: 'verb', meaningZh: '把……替换成', usageZh: '现在分词' },
  source: 'ai' as const,
};

beforeEach(() => {
  vi.resetAllMocks();
  mock.meaning.mockResolvedValue(meaning);
  mock.receipt.mockReturnValue({ saveToken: 'signed.receipt', sourceKey: 'a'.repeat(64) });
});

describe('辩论查词上下文', () => {
  it('从整段英文中截出包含目标词的完整句', () => {
    const text = 'Thank you, Chair. The other side began by swapping “meeting violence with violence” for revenge. That is not the motion.';
    expect(sentenceContainingWord(text, 'swapping')).toBe('The other side began by swapping “meeting violence with violence” for revenge.');
  });

  it('句子过长时退回目标词附近的有界窗口，仍包含目标词', () => {
    const before = 'word '.repeat(160);
    const after = ' more'.repeat(160);
    const text = `${before} sanctuary ${after}`;
    const sentence = sentenceContainingWord(text, 'sanctuary');
    expect(sentence).toBeTruthy();
    expect(sentence!.length).toBeLessThanOrEqual(600);
    expect(sentence).toContain('sanctuary');
  });

  it('词不在原文时返回 null', () => {
    expect(sentenceContainingWord('A short sentence.', 'missing')).toBeNull();
  });

  it('同词多次出现时按 occurrence 取对应那一句', () => {
    const text = 'First force matters. Second force matters more.';
    expect(sentenceContainingWord(text, 'force', 0)).toBe('First force matters.');
    expect(sentenceContainingWord(text, 'force', 1)).toBe('Second force matters more.');
  });
});

describe('辩论查词服务', () => {
  it('只查公开文稿当前段里的词，并签发带本段定位的收藏凭据', async () => {
    const result = await lookupDebateWord({ slug: '2014-civil-violence', segmentIndex: 0, word: 'swapping' });
    expect(result.saveToken).toBe('signed.receipt');
    expect(mock.meaning).toHaveBeenCalledWith(
      expect.stringContaining('"debate"'), 'swapping', expect.stringContaining('swapping'), undefined,
    );
    expect(mock.receipt).toHaveBeenCalledWith(expect.objectContaining({
      word: 'swapping', source: 'ai', sentence: expect.stringContaining('swapping'),
      sentenceZh: expect.stringContaining('对方'), debateSlug: '2014-civil-violence', segmentIndex: 0,
      titleZh: '以暴制暴是不是正义', titleEn: 'Is Fighting Violence with Violence Just?',
    }));
  });

  it.each([
    { slug: '2014-civil-violence', segmentIndex: 99, word: 'swapping' },
    { slug: '2014-civil-violence', segmentIndex: 0, word: 'missing' },
    { slug: '2014-civil-violence', segmentIndex: 0, word: 'two words' },
    { slug: '2014-civil-violence', segmentIndex: 0, word: 'swapping', extra: true },
  ])('拒绝非法请求 %j', async input => {
    await expect(lookupDebateWord(input)).rejects.toMatchObject({ code: 'invalid' });
    expect(mock.meaning).not.toHaveBeenCalled();
  });

  it('未知篇目返回 not_found，不调用模型', async () => {
    await expect(lookupDebateWord({ slug: 'missing-slug', segmentIndex: 0, word: 'swapping' }))
      .rejects.toBeInstanceOf(WordLookupError);
    await expect(lookupDebateWord({ slug: 'missing-slug', segmentIndex: 0, word: 'swapping' }))
      .rejects.toMatchObject({ code: 'not_found' });
    expect(mock.meaning).not.toHaveBeenCalled();
  });

  it('模型不可用且词表命中时回退基础词典，仍签发本段收藏凭据', async () => {
    mock.meaning.mockRejectedValue(new WordLookupError('timeout'));
    const result = await lookupDebateWord({ slug: '2014-civil-violence', segmentIndex: 0, word: 'swapping' });
    expect(result).toMatchObject({ source: 'dictionary', entry: { word: 'swapping', lemma: 'swap' } });
    expect(result.entry.contextZh).toBeUndefined();
    expect(mock.receipt).toHaveBeenCalledWith(expect.objectContaining({ source: 'dictionary', debateSlug: '2014-civil-violence' }));
    expect(mock.receipt.mock.calls.at(-1)?.[0]).not.toHaveProperty('contextZh');
  });

  it('无模型时用逐词对齐补当前句语境义，基础词典常用义保留', async () => {
    mock.meaning.mockRejectedValue(new WordLookupError('config_required'));
    const result = await lookupDebateWord({
      slug: '2014-civil-violence', segmentIndex: 0, word: 'force', wordIndex: 146,
    });
    expect(result.source).toBe('dictionary');
    expect(result.entry).toMatchObject({ word: 'force', contextZh: '暴力' });
    expect(result.entry.contextZh).not.toBe(result.entry.meaningZh);
    expect(mock.receipt).toHaveBeenCalledWith(expect.objectContaining({ sentence: expect.stringContaining('state force') }));
    expect(mock.receipt.mock.calls.at(-1)?.[0]).not.toHaveProperty('contextZh');
  });

  it('对齐义项与基础词典完全不重合时，不把错链包装成语境义', async () => {
    mock.meaning.mockRejectedValue(new WordLookupError('config_required'));
    const result = await lookupDebateWord({
      slug: '2014-civil-violence', segmentIndex: 0, word: 'motion', wordIndex: 168,
    });
    expect(result.source).toBe('dictionary');
    expect(result.entry.contextZh).toBeUndefined();
  });

  it('“说真的”“一个多元”这类整句碎片不算语境义', async () => {
    mock.meaning.mockRejectedValue(new WordLookupError('config_required'));
    const result = await lookupDebateWord({
      slug: '2014-xiao-first', segmentIndex: 1, word: 'honest', wordIndex: 88,
    });
    expect(result.source).toBe('dictionary');
    expect(result.entry.contextZh).toBeUndefined();
  });

  it('同段重复词没有词下标时不给语境义，避免串到另一句', async () => {
    mock.meaning.mockRejectedValue(new WordLookupError('config_required'));
    const result = await lookupDebateWord({ slug: '2014-civil-violence', segmentIndex: 0, word: 'force' });
    expect(result.source).toBe('dictionary');
    expect(result.entry.contextZh).toBeUndefined();
  });

  it('词下标指向的词不一致时返回 invalid', async () => {
    await expect(lookupDebateWord({
      slug: '2014-civil-violence', segmentIndex: 0, word: 'force', wordIndex: 20,
    })).rejects.toMatchObject({ code: 'invalid' });
    expect(mock.meaning).not.toHaveBeenCalled();
  });

  it('凭据签发失败时仍返回释义，只是不可收藏', async () => {
    mock.receipt.mockReturnValue(null);
    const result = await lookupDebateWord({ slug: '2014-civil-violence', segmentIndex: 0, word: 'swapping' });
    expect(result.entry.meaningZh).toBe('把……替换成');
    expect(result.saveToken).toBeUndefined();
  });
});
