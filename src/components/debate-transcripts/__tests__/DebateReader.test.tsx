import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import DebateReader from '../DebateReader';
import type { DebateAlignmentFile } from '@/lib/debate-transcripts/alignment';

vi.mock('@/components/ielts/IeltsWordLookupPanel', () => ({ default: () => null }));

const segments = [{
  time: '00:00',
  zh: '“制”不是制裁，是制止。',
  en: 'Sanction is not the point; stopping the violence is.',
}];

// 与 build-debate-alignments.py 输出同构：token 拼接必须还原原文。
const alignment: DebateAlignmentFile = {
  v: 1,
  p: [{
    z: ['“', '制', '”', '不是', '制裁', '，', '是', '制止', '。'],
    zc: [0, 1, 0, 1, 1, 0, 1, 1, 0],
    e: ['Sanction', ' ', 'is', ' ', 'not', ' ', 'the', ' ', 'point', ';', ' ', 'stopping', ' ', 'the', ' ', 'violence', ' ', 'is', '.'],
    ec: [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    zl: [[], [11], [], [2, 4], [0], [], [17], [11], []],
    el: [[4], [], [3], [], [3], [], [], [], [], [], [], [1, 7], [], [], [], [], [], [6], []],
  }],
};

function render(locale: 'zh' | 'en', withAlignment = true) {
  return renderToStaticMarkup(<DebateReader
    locale={locale}
    slug="2014-civil-violence"
    segments={segments}
    videoUrl="https://www.bilibili.com/video/BV1Du411Z75x?p=2"
    alignment={withAlignment ? alignment : null}
  />);
}

describe('辩论阅读器逐词对照', () => {
  it('中英正文都按词渲染，标点不生成可点节点', () => {
    const html = render('zh');
    expect(html).toContain('data-align-side="zh"');
    expect(html).toContain('data-align-side="en"');
    expect(html).toContain('data-align-index="4"');
    expect(html).toContain('>制裁</span>');
    expect(html).toContain('>Sanction</span>');
    expect(html).not.toContain('>，</span>');
    expect(html).not.toContain('data-align-index="18"');
    expect(html).not.toContain('data-lookup-word');

    // 能查词但没有词级对应的英文词，不再画虚线下划线，只保留悬停底色。
    const lookupOnly = html.match(/<span[^>]*aria-label="查词：point"[^>]*>/)?.[0] ?? '';
    expect(lookupOnly).toContain('hover:bg-white/[0.07]');
    expect(lookupOnly).not.toContain('underline');
  });

  it('提示语写明只高亮真正对应的词，不再宣传段落互亮', () => {
    const html = render('zh');
    expect(html).toContain('只高亮它在另一侧真正对应的词');
    expect(html).toContain('没有下划点的词没有建立可靠对应');
  });

  it('英文单词没有对应词时也可以单击查词，提示语同步说明', () => {
    const html = render('en');
    expect(html).toContain('a word without a counterpart opens the lookup on a single click');
    expect(html).toContain('Double-click an English word');
  });

  it('每个段落有一个可 Tab 进入的词，其余词用方向键移动', () => {
    const html = render('en');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('tabindex="-1"');
  });

  it('没有对齐数据时退回纯文本，不渲染假的逐词节点', () => {
    const html = render('zh', false);
    expect(html).not.toContain('data-align-token');
    expect(html).toContain('“制”不是制裁，是制止。');
  });

  it('每段有回跳锚点，生词本可从原段打开', () => {
    const html = render('zh');
    expect(html).toContain('id="segment-1"');
  });
});
