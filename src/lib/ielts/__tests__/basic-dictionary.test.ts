import { describe, expect, it } from 'vitest';
import { basicDictionarySize, lookupBasicDictionary } from '../basic-dictionary';

describe('内置基础词典', () => {
  it('收录 2 万词，并带英美音标与中文释义', () => {
    expect(basicDictionarySize()).toBe(20_000);
    const entry = lookupBasicDictionary('contentious');
    expect(entry).toMatchObject({
      word: 'contentious',
      lemma: 'contentious',
      partOfSpeech: 'adjective',
      phoneticUk: expect.stringMatching(/^\/.*\/$/),
      phoneticUs: expect.stringMatching(/^\/.*\/$/),
      meaningZh: expect.stringContaining('争吵'),
    });
  });

  it('大小写、撇号与英美拼写输入都能归一化', () => {
    expect(lookupBasicDictionary('The')?.meaningZh).toContain('定冠词');
    expect(lookupBasicDictionary('O’CLOCK')?.word).toBe("o'clock");
  });

  it('词形变化回退到主词条，主词条优先', () => {
    expect(lookupBasicDictionary('began')).toMatchObject({ word: 'began', lemma: 'begin', meaningZh: '开始' });
    expect(lookupBasicDictionary('read')).toMatchObject({ word: 'read', lemma: 'read' });
  });

  it('未收录词返回 null，交给上游决定是否提示配置模型', () => {
    expect(lookupBasicDictionary('zzzz-not-a-word')).toBeNull();
  });
});
