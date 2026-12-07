import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { xinGuobianA } from '@/data/debate-transcripts/xin-guobian-a';
import { xinGuobianB } from '@/data/debate-transcripts/xin-guobian-b';
import { qiPaShuoA } from '@/data/debate-transcripts/qi-pa-shuo-a';
import { qiPaShuoB } from '@/data/debate-transcripts/qi-pa-shuo-b';

import { coldHeadFull } from './2015-cold-head';
import { comingOutFull } from './2015-coming-out';
import { freeWillFull } from './2016-free-will';
import { nursingHomeFull } from './2017-nursing-home';
import { knowledgeChenFull } from './2018-knowledge-chen';
import { salaryFull } from './2018-salary';
import { privacyFull } from './2014-privacy';
import { rescueCatFull } from './2019-rescue-cat';
import { daoFull } from './2019-dao';
import { misunderstoodFull } from './2019-misunderstood';
import { obesityTaxFull } from './2019-obesity';
import { panEntertainmentFull } from './2020-pan-entertainment';
import { collapseFull } from './2021-collapse';
import { saltedFishFull } from './2021-salted-fish';
import { aiArtFull } from './2023-ai-art';
import { loveNecessityFull } from './2023-love-full';
import { traffickingFull } from './2023-trafficking';
import { trackWildernessFull } from './2025-track-wilderness';
import { beliefProofFull } from './batch2-xin-a';
import { justiceInterestFull } from './batch2-xin-b';
import { empathyFull, futileEffortFull } from './batch2-xin-c';
import { slowDownFull, emotionalValueFull, escapeCityFull } from './batch2-xin-d';
import { divorceDutyFull, loveMemoryFull, fatalismFull } from './batch2-xin-e';
import { momFanFull, exReviewFull, workMessageFull, parentGroupFull, bridePriceFull } from './batch2-qipa-a';
import { fullTimeDadFull, notRichFull, lifeTimeFull, fearMarriageFull, ordinaryLifeFull } from './batch2-qipa-b';
import { cynicismFull, loveHateFull, involutionFull } from './batch3-xin-a';
import { loveBrainFull, xuanxueFull, trueLoveFull, aiSoulmateFull, cyberbullyingFull, hogwartsFull, beautyFreedomFull } from './batch3-xin-b';
import { careerManFull, faceSocietyFull, noLoveDivorceFull, friendLoverFull, marriagePressureFull } from './batch3-qipa-a';
import { dyingEncourageFull, singleNobleFull, marriageWanderingFull, refinedPoorFull, partnerCityFull } from './batch3-qipa-b';
import { cannabisFull, enterWorldFull, civilViolenceFull } from './batch4-xin-a';
import { ethicsMarketFull, gunControlFull, rightsNatureFull, eiPersonalityFull } from './batch4-xin-b';
import { perfectPartnerFull, moonAloneFull, virtualStoryFull } from './batch4-xin-c';
import { secondLoveFull, poorChildrenFull, exWeddingFull, wifeIncomeFull, singleMotherFull } from './batch4-qipa-a';
import { houseNameFull, otherPursuerFull, loveClassFull, overtime996Full, dogFull } from './batch4-qipa-b';
import { worldCupFinalFull } from './2026-world-cup-final';

/**
 * 新增的 69 场“完整全场”与旧“名场面节选”的合并层。
 *
 * 旧文件仍保留，作为元数据、金句和 segments 的基底；这里只把
 * 对应 slug 的正文替换为完整七个阶段。爱情决赛原来的正反两篇
 * 是同一场，合并为 `2023-love-necessity`；为保持 20 场，补入
 * 2016 新国辩决赛“自由意志存不存在”。
 */
const overrides: Array<[string, Partial<DebateTranscript>]> = [
  ['2015-cold-head-warm-heart', coldHeadFull],
  ['2019-dao-ke-dao', daoFull],
  ['2019-misunderstood-fate', misunderstoodFull],
  ['2019-obesity-tax', obesityTaxFull],
  ['2020-pan-entertainment', panEntertainmentFull],
  ['2023-trafficking-same-crime', traffickingFull],
  ['2023-ai-art', aiArtFull],
  ['2025-track-wilderness', trackWildernessFull],
  ['2019-litan-rescue-cat', rescueCatFull],
  ['2018-chen-knowledge', knowledgeChenFull],
  ['2017-ma-nursing-home', nursingHomeFull],
  ['2021-fu-collapse', collapseFull],
  ['2021-fu-salted-fish', saltedFishFull],
  ['2014-ma-privacy', privacyFull],
  ['2015-cai-coming-out', comingOutFull],
  ['2018-zhan-salary', salaryFull],
];

const overrideMap = new Map(overrides);

const base = [...xinGuobianA, ...xinGuobianB, ...qiPaShuoA, ...qiPaShuoB]
  .filter((entry) => entry.slug !== '2023-love-necessity-pro' && entry.slug !== '2023-love-necessity-con')
  .map((entry) => {
    const full = overrideMap.get(entry.slug);
    if (!full) return entry;
    const format = full.format === 'study' ? 'study' as const : 'full' as const;
    return {
      ...entry,
      ...full,
      format,
      excerpt: format === 'study',
    };
  });

const rawTranscripts: DebateTranscript[] = [
  ...base,
  loveNecessityFull,
  freeWillFull,
  beliefProofFull,
  justiceInterestFull,
  empathyFull,
  futileEffortFull,
  slowDownFull,
  emotionalValueFull,
  escapeCityFull,
  divorceDutyFull,
  loveMemoryFull,
  fatalismFull,
  momFanFull,
  exReviewFull,
  workMessageFull,
  parentGroupFull,
  bridePriceFull,
  fullTimeDadFull,
  notRichFull,
  lifeTimeFull,
  fearMarriageFull,
  ordinaryLifeFull,
  cynicismFull,
  loveHateFull,
  involutionFull,
  loveBrainFull,
  xuanxueFull,
  trueLoveFull,
  aiSoulmateFull,
  cyberbullyingFull,
  hogwartsFull,
  beautyFreedomFull,
  careerManFull,
  faceSocietyFull,
  noLoveDivorceFull,
  friendLoverFull,
  marriagePressureFull,
  dyingEncourageFull,
  singleNobleFull,
  marriageWanderingFull,
  refinedPoorFull,
  partnerCityFull,
  cannabisFull,
  enterWorldFull,
  civilViolenceFull,
  ethicsMarketFull,
  gunControlFull,
  rightsNatureFull,
  eiPersonalityFull,
  perfectPartnerFull,
  moonAloneFull,
  virtualStoryFull,
  secondLoveFull,
  poorChildrenFull,
  exWeddingFull,
  wifeIncomeFull,
  singleMotherFull,
  houseNameFull,
  otherPursuerFull,
  loveClassFull,
  overtime996Full,
  dogFull,
  worldCupFinalFull,
];


/**
 * 2026-12 来源复核：以下场次的 `videoUrl` 要么只是 B 站搜索结果页，
 * 要么指向一段几分钟的单人 cut / 合集片段，没有一场可核对的全场视频。
 * 正文保留七段论证复原，但不能再计入“完整全场”，否则等于把整理稿
 * 冒充成有全场源的实录。
 *
 * 2019 救画/救猫同样用了搜索链接，但正文是从爱奇艺官方正片三段音轨
 * 重新转写的，来源写在 sourceNote 里，因此不在此列。
 */
const noFullSourceSlugs = new Set([
  '2021-mom-fan',
  '2021-parent-group',
  '2021-full-time-dad',
  '2021-not-rich',
  '2021-life-time',
  '2019-fear-marriage',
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
  // 2026-12 时长复核：具体视频只有几分钟到二十几分钟的 cut / 合集片段。
  '2021-ex-review-app',
  '2021-work-message',
  '2021-bride-price',
  '2019-ordinary-life',
  '2014-cynicism-full',
  '2016-love-hate',
  '2020-involution',
  '2024-true-love-full',
  '2023-love-brain-full',
  '2023-xuanxue',
  '2023-ei-personality-full',
  '2025-ai-soulmate-full',
  '2025-cyberbullying-full',
  '2025-hogwarts',
  '2025-perfect-partner-full',
  '2025-moon-alone-full',
  '2026-virtual-story-full',
  '2014-cannabis-full',
  '2014-enter-world-full',
  '2014-civil-violence-full',
  '2016-ethics-market-full',
  '2016-gun-control-full',
  '2016-rights-nature-full',
]);

function markNoFullSourceAsStudy(entry: DebateTranscript): DebateTranscript {
  if (!noFullSourceSlugs.has(entry.slug)) return entry;

  const sourceNoteZh = entry.sourceNote?.zh ?? '';
  const sourceNoteEn = entry.sourceNote?.en ?? '';
  return {
    ...entry,
    format: 'study',
    study: true,
    excerpt: true,
    formatLabel: {
      zh: '节目流程整理 · 非现场实录',
      en: 'Programme reconstruction · not a live transcript',
    },
    side: {
      zh: '主题整理 · 正反双方',
      en: 'Thematic reconstruction · both sides',
    },
    tags: entry.tags.map(tag => (tag === '完整全场' ? '主题整理' : tag)),
    sourceNote: {
      zh: `公开源只有片段或检索页，未找到可确认的全场视频；${sourceNoteZh} 本篇属主题整理稿，不是逐字听写。`,
      en: `Only clips or search pages were available, not a confirmed full recording; ${sourceNoteEn} This is a thematic reconstruction, not a verbatim transcript.`,
    },
  };
}

function annotateStudyVideoLabel(entry: DebateTranscript): DebateTranscript {
  if (entry.format !== 'study') return entry;
  if (entry.videoLabel.includes('相关片段') || entry.videoLabel.includes('检索')) return entry;
  return { ...entry, videoLabel: `${entry.videoLabel} · 相关片段` };
}

export const debateFullTranscripts: DebateTranscript[] = rawTranscripts
  .map(markNoFullSourceAsStudy)
  .map(annotateStudyVideoLabel);
