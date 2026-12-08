import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { ClassicStage } from '@/lib/debate-classics/types';
import type { DebateAlignmentFile } from '@/lib/debate-transcripts/alignment';
import ClassicDebateReader from '../ClassicDebateReader';

const stages: ClassicStage[] = [{
  id: 'opening-aff',
  kind: 'opening',
  label: { zh: '正方立论', en: 'Affirmative opening' },
  title: { zh: '正方一辩', en: 'First affirmative' },
  duration: '03:00',
  turns: [{
    side: 'aff',
    zh: '人人生而有恻隐之心。',
    en: 'Everyone is born with a heart that cannot bear the suffering of others.',
  }],
}];

const alignment: DebateAlignmentFile = {
  v: 1,
  p: [{
    z: ['人人', '生而', '有', '恻隐之心', '。'],
    zc: [1, 1, 1, 1, 0],
    e: ['Everyone', ' ', 'is', ' ', 'born', ' ', 'with', ' ', 'a', ' ', 'heart', ' ', 'that', ' ', 'cannot', ' ', 'bear', ' ', 'the', ' ', 'suffering', ' ', 'of', ' ', 'others', '.'],
    ec: [1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    zl: [[0], [], [2], [10], []],
    el: [[0], [], [2], [], [4], [], [6], [], [], [], [3], [], [], [], [], [], [], [], [], [], [3], [], [], [], [], []],
  }],
};

describe('经典全场阅读器逐词对照', () => {
  it('回合正文按词渲染，提示语说明只高亮对应词', () => {
    const html = renderToStaticMarkup(<ClassicDebateReader locale="zh" stages={stages} alignment={alignment} />);
    expect(html).toContain('data-align-side="zh"');
    expect(html).toContain('data-align-side="en"');
    expect(html).toContain('data-align-index="3"');
    expect(html).toContain('只高亮它在另一侧真正对应的词');
  });

  it('没有对齐数据时退回纯文本', () => {
    const html = renderToStaticMarkup(<ClassicDebateReader locale="zh" stages={stages} />);
    expect(html).not.toContain('data-align-token');
    expect(html).toContain('人人生而有恻隐之心。');
  });
});
