import type { RoastArea } from '@/data/roast/types';
import type { DanmakuSceneMode } from './settings';

/**
 * 弹幕场的九种视觉语法。
 *
 * 顺序只用于 HUD 编号，不再作为随机换场的完整池子：导演会按页面挑一小段剧本，
 * 让同一个页面里的场景切换有起承转合，而不是每十几秒掷一次骰子。
 */
export type DanmakuSceneKind =
  | 'rainbow'
  | 'red'
  | 'mono'
  | 'threeD'
  | 'spiral'
  | 'diagonal'
  | 'holo'
  | 'glitch'
  | 'editorial';

export const SCENE_KINDS: readonly DanmakuSceneKind[] = [
  'rainbow',
  'red',
  'mono',
  'threeD',
  'spiral',
  'diagonal',
  'holo',
  'glitch',
  'editorial',
];

/** 每个页面区域一套默认剧本；只改这里，不要在组件里再写一套 if/else。 */
const SCENE_SCRIPTS: Record<RoastArea, readonly DanmakuSceneKind[]> = {
  home: ['rainbow', 'threeD', 'red', 'holo', 'mono', 'glitch'],
  product: ['holo', 'threeD', 'diagonal', 'mono', 'glitch', 'rainbow'],
  pricing: ['red', 'mono', 'threeD', 'holo'],
  blog: ['editorial', 'mono', 'rainbow', 'threeD'],
  study: ['rainbow', 'mono', 'threeD', 'editorial'],
  daily: ['rainbow', 'holo', 'mono', 'threeD'],
  tv: ['glitch', 'threeD', 'red', 'holo'],
  docs: ['editorial', 'mono', 'holo'],
  account: ['mono', 'holo', 'rainbow'],
  legal: ['editorial', 'mono'],
  global: ['rainbow', 'mono', 'holo', 'threeD'],
  nav: ['rainbow', 'mono'],
  hero: ['rainbow', 'threeD', 'red'],
};

const RESTRAINED_KINDS: ReadonlySet<DanmakuSceneKind> = new Set(['rainbow', 'mono', 'holo', 'editorial']);

/**
 * 克制的导演只保留低刺激场景；狂欢沿用完整剧本，但把切换间隔压短。
 * 去重后至少留一个场景，避免设置组合把舞台变成空场。
 */
export function buildSceneScript(area: RoastArea, mode: DanmakuSceneMode): readonly DanmakuSceneKind[] {
  const base = SCENE_SCRIPTS[area] ?? SCENE_SCRIPTS.global;
  if (mode !== 'restrained') return base;
  const filtered = base.filter(kind => RESTRAINED_KINDS.has(kind));
  return filtered.length > 0 ? filtered : ['mono'];
}

/** 场景导演的节拍：克制慢、狂欢快、自动居中。 */
export function sceneIntervalMs(mode: DanmakuSceneMode, random = Math.random): number {
  if (mode === 'restrained') return 18000 + random() * 7000;
  if (mode === 'wild') return 7000 + random() * 4000;
  return 11000 + random() * 7000;
}

/**
 * 按剧本顺序推进；当前场景不在剧本里时从第一幕重新开始。
 * 这样切换区域或强度后不会卡在剧本外的场景上。
 */
export function nextDirectedScene(
  current: DanmakuSceneKind,
  script: readonly DanmakuSceneKind[],
): DanmakuSceneKind {
  if (script.length === 0) return 'rainbow';
  const index = script.indexOf(current);
  return script[(index + 1) % script.length] ?? script[0];
}
