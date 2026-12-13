import type { Locale } from '@/i18n/routing';

export interface FourRegionEntry {
  label: string;
  description: string;
}

export interface FourRegionsCopy {
  eyebrow: string;
  entries: {
    azureDragon: FourRegionEntry;
    blackTortoise: FourRegionEntry;
    vermilionBird: FourRegionEntry;
    whiteTiger: FourRegionEntry;
  };
}

/**
 * 首页站内导航只用简单标签，点进去是什么一眼看懂。
 *
 * 四象与行星轨道的世界观故事统一放在 /story 讲，
 * 首页不再要求访客先学会「青龙 = 作品」这类映射。
 * entries 的 key 沿用四象 id，仅用于复用原有配色与星连线图形。
 */
export const fourRegionsCopy: Record<Locale, FourRegionsCopy> = {
  zh: {
    eyebrow: '站内导航',
    entries: {
      azureDragon: { label: '作品', description: '主线产品与下载' },
      blackTortoise: { label: '实验室', description: '免费实验与小工具' },
      vermilionBird: { label: '纪事', description: '文章与更新记录' },
      whiteTiger: { label: '手册', description: '安装、激活与常见问题' },
    },
  },
  en: {
    eyebrow: 'Explore',
    entries: {
      azureDragon: { label: 'Work', description: 'Flagship products & downloads' },
      blackTortoise: { label: 'Lab', description: 'Free experiments & tools' },
      vermilionBird: { label: 'Blog', description: 'Articles & updates' },
      whiteTiger: { label: 'Help', description: 'Setup, activation & FAQ' },
    },
  },
};
