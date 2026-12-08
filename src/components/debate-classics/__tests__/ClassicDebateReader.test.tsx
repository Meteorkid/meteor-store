import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { ClassicStage } from '@/lib/debate-classics/types';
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

describe('经典全场阅读器对照高亮', () => {
  it('给同一回合的中英段落相同的配对键，并显示提示', () => {
    const html = renderToStaticMarkup(<ClassicDebateReader locale="zh" stages={stages} />);
    expect(html).toContain('data-pair-key="opening-aff-0"');
    expect(html).toContain('data-pair-lang="zh"');
    expect(html).toContain('data-pair-lang="en"');
    expect(html).toContain('另一侧会高亮对照');
  });
});
