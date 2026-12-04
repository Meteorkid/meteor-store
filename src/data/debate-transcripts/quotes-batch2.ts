import type { DebateQuote } from '@/lib/debate-transcripts/types';
import { debateFullTranscripts } from '@/data/debate-full';

/**
 * 第二批 20 场的金句。
 *
 * 这批稿子是完整赛场整理稿，金句直接从每篇前三段正文里取，
 * 保证中文一定是原文连续子串；赏析沿用该篇的 takeaway，
 * 不再另写一套脱离正文的评点。
 */
const batch2Slugs = new Set([
  '2014-cynicism-full',
  '2016-love-hate',
  '2020-involution',
  '2023-love-brain-full',
  '2023-xuanxue',
  '2024-true-love-full',
  '2025-ai-soulmate-full',
  '2025-cyberbullying-full',
  '2025-hogwarts',
  '2025-beauty-freedom',
  '2014-career-man',
  '2014-face-society',
  '2014-no-love-divorce',
  '2014-friend-lover',
  '2014-marriage-pressure',
  '2016-dying-encourage',
  '2016-single-noble',
  '2018-marriage-wandering',
  '2019-refined-poor',
  '2019-partner-city-full',
  '2017-belief-proof',
  '2018-justice-interest',
  '2020-empathy',
  '2024-futile-effort',
  '2024-slow-down',
  '2024-emotional-value',
  '2024-escape-city',
  '2017-divorce-duty',
  '2017-love-memory',
  '2017-fatalism',
  '2021-mom-fan',
  '2021-ex-review-app',
  '2021-work-message',
  '2021-parent-group',
  '2021-bride-price',
  '2021-full-time-dad',
  '2021-not-rich',
  '2021-life-time',
  '2019-fear-marriage',
  '2019-ordinary-life',
  '2014-cannabis-full',
  '2014-enter-world-full',
  '2014-civil-violence-full',
  '2016-ethics-market-full',
  '2016-gun-control-full',
  '2016-rights-nature-full',
  '2023-ei-personality-full',
  '2025-perfect-partner-full',
  '2025-moon-alone-full',
  '2026-virtual-story-full',
  '2023-mountain-sea-full',
  '2016-second-love-full',
  '2016-poor-children-full',
  '2017-ex-wedding-full',
  '2017-wife-income-full',
  '2017-single-mother-full',
  '2018-house-name-full',
  '2018-other-pursuer-full',
  '2019-love-class-full',
  '2019-996-full',
  '2021-dog-full',
]);

function firstSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'), cut.lastIndexOf('？'));
  return stop > 20 ? cut.slice(0, stop + 1) : cut;
}

function firstEnglishSentence(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return stop > 40 ? cut.slice(0, stop + 1) : cut;
}

export const batch2DebateQuotes: Record<string, DebateQuote[]> = Object.fromEntries(
  debateFullTranscripts
    .filter(entry => batch2Slugs.has(entry.slug))
    .map(entry => [
      entry.slug,
      entry.segments.slice(0, 3).map((segment, index) => ({
        zh: firstSentence(segment.zh, 300),
        en: firstEnglishSentence(segment.en, 600),
        noteZh: entry.takeaways[index] ?? entry.takeaways[0],
        noteEn: entry.takeawaysEn[index] ?? entry.takeawaysEn[0],
      })),
    ]),
);
