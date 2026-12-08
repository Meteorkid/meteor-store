import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import DebateReader from '../DebateReader';

vi.mock('@/components/ielts/IeltsWordLookupPanel', () => ({ default: () => null }));

const segments = [{
  time: '00:00',
  zh: '“制”不是制裁，是制止。',
  en: 'Sanction is not the point; stopping the violence is.',
}];

describe('辩论阅读器查词入口', () => {
  it('英文正文逐词可点，标点不生成查词节点', () => {
    const html = renderToStaticMarkup(<DebateReader
      locale="zh"
      slug="2014-civil-violence"
      segments={segments}
      videoUrl="https://www.bilibili.com/video/BV1Du411Z75x?p=2"
    />);
    expect(html).toContain('data-lookup-word="sanction"');
    expect(html).toContain('data-lookup-word="stopping"');
    expect(html).not.toContain('data-lookup-word="."');
    expect(html).not.toContain('data-lookup-word=";"');
    expect(html).toContain('点选英文段落中的任意单词');
  });

  it('双语模式给中英段落相同的配对键，便于互相高亮', () => {
    const html = renderToStaticMarkup(<DebateReader
      locale="zh"
      slug="2014-civil-violence"
      segments={segments}
      videoUrl="https://www.bilibili.com/video/BV1Du411Z75x?p=2"
    />);
    expect(html).toContain('data-pair-key="segment-0"');
    expect(html).toContain('data-pair-lang="zh"');
    expect(html).toContain('data-pair-lang="en"');
    expect(html).toContain('另一侧会高亮对照');
  });

  it('每个英文段落有一个可 Tab 进入的词，其余词用方向键移动', () => {
    const html = renderToStaticMarkup(<DebateReader
      locale="en"
      slug="2014-civil-violence"
      segments={segments}
      videoUrl="https://www.bilibili.com/video/BV1Du411Z75x?p=2"
    />);
    expect(html).toContain('data-lookup-word="sanction"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('tabindex="-1"');
  });

  it('每段有回跳锚点，生词本可从原段打开', () => {
    const html = renderToStaticMarkup(<DebateReader
      locale="zh"
      slug="2014-civil-violence"
      segments={segments}
      videoUrl="https://www.bilibili.com/video/BV1Du411Z75x?p=2"
    />);
    expect(html).toContain('id="segment-1"');
  });
});
