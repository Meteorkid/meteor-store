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
import { knowledgeZhanFull } from './2018-knowledge-zhan';
import { salaryFull } from './2018-salary';
import { privacyFull } from './2014-privacy';
import { escapeBeijingFull } from './2019-escape-beijing';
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
 * 新增的 81 场“完整全场”与旧“名场面节选”的合并层。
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
  ['2019-litan-escape-beijing', escapeBeijingFull],
  ['2018-chen-knowledge', knowledgeChenFull],
  ['2018-zhan-knowledge', knowledgeZhanFull],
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
    return {
      ...entry,
      ...full,
      format: 'full' as const,
      excerpt: false,
    };
  });

export const debateFullTranscripts: DebateTranscript[] = [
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
