import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { cynicism2014 } from './2014-cynicism';
import { cannabis2014 } from './2014-cannabis';
import { enterWorld2014 } from './2014-enter-world';
import { civilViolence2014 } from './2014-civil-violence';
import { civilViolenceCon2014 } from './2014-civil-violence-con';
import { eliteEmigration2015 } from './2015-elite-emigration';
import { aiWork2016 } from './2016-ai-work';
import { goodPerson2016 } from './2016-good-person';
import { loveMemory2016 } from './2016-love-memory';
import { hateMemory2016 } from './2016-hate-memory';
import { opportunity2017 } from './2017-opportunity-vision';
import { worldCup2018 } from './2018-world-cup-final';
import { godProof2018 } from './2018-god-proof';
import { burnMoneyPro2018 } from './2018-burn-money-pro';
import { burnMoneyCon2018 } from './2018-burn-money-con';
import { anxietyMarketing2018 } from './2018-anxiety-marketing';
import { subtraction2018 } from './2018-subtraction';
import { refinedPoverty2019 } from './2019-refined-poverty';
import { catPainting2019 } from './2019-cat-painting';
import { reviveLovedOne2019 } from './2019-revive-loved-one';
import { partnerCity2019 } from './2019-partner-city';
import { friendsDebate2019 } from './2019-entertainment-abuse';
import { verbalDestiny2019 } from './2019-verbal-destiny';
import { absurdity2019 } from './2019-absurdity';
import { busyLeisure2019 } from './2019-busy-leisure';
import { supermom2020 } from './2020-supermom';
import { godAbove2022 } from './2022-god-above';
import { fulltimeChild2023 } from './2023-fulltime-child';
import { independentWoman2023 } from './2023-independent-woman';
import { sincerity2023 } from './2023-sincerity';
import { trueLove2024 } from './2024-true-love';
import { competition2024 } from './2024-competition-self';
import { caotai2024 } from './2024-ragtag-troupe';
import { publicResource2024 } from './2024-public-resource';
import { alternativeLife2024 } from './2024-alternative-life';
import { passion2025 } from './2025-passion-baseline';
import { restart2025 } from './2025-restart';
import { womenException2025 } from './2025-women-exception';
import { beauty2025 } from './2025-beauty';
import { friendFamily2026 } from './2026-friend-family';
import { girlhoodSuccess2026 } from './2026-girlhood-success';
import { newDebate2026 } from './2026-new-debate';
import { situationship2026 } from './2026-situationship';
import { growthPain2026 } from './2026-growth-pain';
import { huangChihChungTranscripts } from './huang-chih-chung';
import { xiRuiTranscripts } from './xi-rui';
import { xiongHaoTranscripts } from './xiong-hao';
import { pangYingTranscripts } from './pang-ying';
import { pangYingThirty } from './pang-ying-30';
import { zhanQingyunThirty } from './zhan-qingyun-30';
import { zhanQingyunThirtyRecent } from './zhan-qingyun-30-recent';
import { pangYingThirtyRecent } from './pang-ying-30-recent';
import { xiaoXiaoTranscripts } from './xiao-xiao';
import { debateFullTranscripts } from '@/data/debate-full';

/**
 * 随代码上线的辩论双语文稿。
 *
 * 收录标准：有公开视频、能核对原声的完整全场、结辩或综艺名场面；议题适合
 * 公开学习，中文与英文都能逐段对照。20 场完整全场按正反方七段展开，其余
 * 单篇发言标注“名场面节选”，不把整理稿冒充逐字听写。
 *
 * 排序不在这里做：`lib/debate-transcripts/catalog.ts` 统一按年份升序，
 * 列表、上一篇/下一篇、sitemap 都用同一顺序。
 */
const rawDebateTranscripts: DebateTranscript[] = [
  cynicism2014,
  cannabis2014,
  enterWorld2014,
  civilViolence2014,
  civilViolenceCon2014,
  eliteEmigration2015,
  aiWork2016,
  goodPerson2016,
  loveMemory2016,
  hateMemory2016,
  opportunity2017,
  worldCup2018,
  godProof2018,
  burnMoneyPro2018,
  burnMoneyCon2018,
  anxietyMarketing2018,
  subtraction2018,
  refinedPoverty2019,
  catPainting2019,
  reviveLovedOne2019,
  partnerCity2019,
  friendsDebate2019,
  verbalDestiny2019,
  absurdity2019,
  busyLeisure2019,
  supermom2020,
  godAbove2022,
  fulltimeChild2023,
  independentWoman2023,
  sincerity2023,
  trueLove2024,
  competition2024,
  caotai2024,
  publicResource2024,
  alternativeLife2024,
  passion2025,
  restart2025,
  womenException2025,
  beauty2025,
  friendFamily2026,
  girlhoodSuccess2026,
  newDebate2026,
  situationship2026,
  growthPain2026,
  ...huangChihChungTranscripts,
  ...xiRuiTranscripts,
  ...xiongHaoTranscripts,
  ...pangYingTranscripts,
  ...zhanQingyunThirty,
  ...zhanQingyunThirtyRecent,
  ...pangYingThirty,
  ...pangYingThirtyRecent,
  ...xiaoXiaoTranscripts,
  ...debateFullTranscripts,
];


/**
 * 2026-12 全库复核：以下“08:00 / 四段”条目是按公开视频与文字记录写的
 * 学习整理稿，不是逐字听写，也不是某一段完整现场发言。它们原先只标
 * `excerpt: true`，列表会显示成“名场面节选”，容易被当成现场原话。
 * 统一补上 `study: true`，让列表和详情明确显示“主题整理”。
 * 不改成 format: 'study'，因为它们仍是单篇发言的整理，不是七段全场。
 */
const normalizedDebateTranscripts = rawDebateTranscripts.map((entry) => {
  const isFourPartStudy =
    entry.duration === '08:00' &&
    entry.segments.length === 4 &&
    entry.excerpt === true &&
    (entry.sourceNote?.zh ?? '').includes('学习整理稿');
  return isFourPartStudy ? { ...entry, study: true } : entry;
});

export const debateTranscripts: DebateTranscript[] = normalizedDebateTranscripts;
