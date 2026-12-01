import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { opportunity2017 } from './2017-opportunity-vision';
import { worldCup2018 } from './2018-world-cup-final';
import { refinedPoverty2019 } from './2019-refined-poverty';
import { partnerCity2019 } from './2019-partner-city';
import { friendsDebate2019 } from './2019-entertainment-abuse';
import { fulltimeChild2023 } from './2023-fulltime-child';
import { independentWoman2023 } from './2023-independent-woman';
import { sincerity2023 } from './2023-sincerity';
import { trueLove2024 } from './2024-true-love';
import { competition2024 } from './2024-competition-self';
import { caotai2024 } from './2024-ragtag-troupe';
import { passion2025 } from './2025-passion-baseline';
import { friendFamily2026 } from './2026-friend-family';
import { girlhoodSuccess2026 } from './2026-girlhood-success';

/**
 * 随代码上线的辩论双语文稿。
 *
 * 收录标准：有完整、可公开引用的结辩或决赛发言视频；议题适合公开学习；
 * 中文原声与英文译文都能逐段核对。电视综艺的碎片化发言、议题敏感或版权
 * 状态不清的片段暂不收录。
 *
 * 排序不在这里做：`lib/debate-transcripts/catalog.ts` 统一按年份升序，
 * 列表、上一篇/下一篇、sitemap 都用同一顺序。
 */
export const debateTranscripts: DebateTranscript[] = [
  opportunity2017,
  worldCup2018,
  refinedPoverty2019,
  partnerCity2019,
  friendsDebate2019,
  fulltimeChild2023,
  independentWoman2023,
  sincerity2023,
  trueLove2024,
  competition2024,
  caotai2024,
  passion2025,
  friendFamily2026,
  girlhoodSuccess2026,
];
