import { describe, expect, it } from 'vitest';
import { latinSearchPatternSource } from '../search-patterns';

function matches(term: string, text: string): boolean {
  return new RegExp(latinSearchPatternSource(term), 'i').test(text);
}

describe('latinSearchPatternSource', () => {
  it('长词允许词首扩展，omni 仍命中 OmniCrawl', () => {
    expect(matches('omni', 'OmniCrawl is a crawler')).toBe(true);
    expect(matches('network', 'networking')).toBe(true);
  });

  it('短词只接受原词和复数，不命中词中间', () => {
    expect(matches('api', 'api')).toBe(true);
    expect(matches('api', 'apis')).toBe(true);
    expect(matches('api', 'apiece')).toBe(false);
    expect(matches('go', 'go')).toBe(true);
    expect(matches('go', 'goes')).toBe(true);
    expect(matches('go', 'google')).toBe(false);
  });

  it('任何长度都不从词中间开始', () => {
    expect(matches('scope', 'API scope')).toBe(true);
    expect(matches('scope', 'telescope')).toBe(false);
    expect(matches('ai', 'email')).toBe(false);
    expect(matches('ml', 'html')).toBe(false);
  });

  it('带正则特殊字符的词按字面量处理', () => {
    expect(matches('c++', 'C++ compiler')).toBe(true);
  });
});
