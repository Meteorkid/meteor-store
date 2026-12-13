export type DanmakuFontSize = 'small' | 'medium' | 'large';
export type DanmakuSpeed = 'slow' | 'normal' | 'fast';
export type DanmakuArea = 'quarter' | 'half' | 'threeQuarter' | 'full';
export type DanmakuDensity = 'sparse' | 'normal' | 'dense';
export type DanmakuAlign = 'top' | 'center' | 'bottom';
/** 场景导演强度：自动按页面剧本走；克制只留低刺激场景；狂欢加快并保留全部场景。 */
export type DanmakuSceneMode = 'auto' | 'restrained' | 'wild';

export interface DanmakuSettings {
  enabled: boolean;
  /** 0.2–1，弹幕层整体不透明度。 */
  opacity: number;
  fontSize: DanmakuFontSize;
  speed: DanmakuSpeed;
  area: DanmakuArea;
  /** 弹幕区域在可用高度里的垂直锚点；全屏时无视觉差异。 */
  align: DanmakuAlign;
  /** 同屏最多保留多少条；手机另有更低的上限。 */
  count: number;
  density: DanmakuDensity;
  /** 场景导演强度；没有这个字段的旧设置按自动处理。 */
  sceneMode: DanmakuSceneMode;
}

export const DANMAKU_SETTINGS_KEY = 'meteor:danmaku:settings:v1';

export const DEFAULT_DANMAKU_SETTINGS: DanmakuSettings = {
  enabled: true,
  opacity: 0.86,
  fontSize: 'medium',
  speed: 'normal',
  area: 'full',
  align: 'center',
  count: 300,
  density: 'normal',
  sceneMode: 'auto',
};

/** 设置面板里可选的同屏条数；手机端会被 DANMAKU_MOBILE_MAX_COUNT 再夹一次。 */
export const DANMAKU_COUNT_OPTIONS = [100, 200, 300, 500] as const;
export const DANMAKU_MOBILE_MAX_COUNT = 100;

export const DANMAKU_FONT_PX: Record<DanmakuFontSize, number> = { small: 18, medium: 24, large: 30 };
export const DANMAKU_SPEED_PX: Record<DanmakuSpeed, number> = { slow: 96, normal: 148, fast: 210 };
export const DANMAKU_AREA_RATIO: Record<DanmakuArea, number> = { quarter: 0.25, half: 0.5, threeQuarter: 0.75, full: 1 };
export const DANMAKU_DENSITY_GAP_MS: Record<DanmakuDensity, number> = { sparse: 160, normal: 30, dense: 14 };

const FONT_SIZES = Object.keys(DANMAKU_FONT_PX) as DanmakuFontSize[];
const SPEEDS = Object.keys(DANMAKU_SPEED_PX) as DanmakuSpeed[];
const AREAS = Object.keys(DANMAKU_AREA_RATIO) as DanmakuArea[];
const ALIGNS = ['top', 'center', 'bottom'] as const satisfies readonly DanmakuAlign[];
const DENSITIES = Object.keys(DANMAKU_DENSITY_GAP_MS) as DanmakuDensity[];
const SCENE_MODES = ['auto', 'restrained', 'wild'] as const satisfies readonly DanmakuSceneMode[];

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? value as T : fallback;
}

function countOption(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_DANMAKU_SETTINGS.count;
  const rounded = Math.round(value);
  return (DANMAKU_COUNT_OPTIONS as readonly number[]).includes(rounded)
    ? rounded
    : DEFAULT_DANMAKU_SETTINGS.count;
}

/** 任何历史值/脏值都回落到默认，不让设置把弹幕层弄成一条也看不见。 */
export function parseDanmakuSettings(raw: unknown): DanmakuSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_DANMAKU_SETTINGS;
  const value = raw as Partial<Record<keyof DanmakuSettings, unknown>>;
  const opacity = typeof value.opacity === 'number' && Number.isFinite(value.opacity)
    ? Math.min(1, Math.max(0.2, value.opacity))
    : DEFAULT_DANMAKU_SETTINGS.opacity;
  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : DEFAULT_DANMAKU_SETTINGS.enabled,
    opacity,
    fontSize: oneOf(value.fontSize, FONT_SIZES, DEFAULT_DANMAKU_SETTINGS.fontSize),
    speed: oneOf(value.speed, SPEEDS, DEFAULT_DANMAKU_SETTINGS.speed),
    area: oneOf(value.area, AREAS, DEFAULT_DANMAKU_SETTINGS.area),
    align: oneOf(value.align, ALIGNS, DEFAULT_DANMAKU_SETTINGS.align),
    count: countOption(value.count),
    density: oneOf(value.density, DENSITIES, DEFAULT_DANMAKU_SETTINGS.density),
    sceneMode: oneOf(value.sceneMode, SCENE_MODES, DEFAULT_DANMAKU_SETTINGS.sceneMode),
  };
}

export function readDanmakuSettings(): DanmakuSettings {
  try {
    const raw = window.localStorage.getItem(DANMAKU_SETTINGS_KEY);
    return raw ? parseDanmakuSettings(JSON.parse(raw)) : DEFAULT_DANMAKU_SETTINGS;
  } catch {
    return DEFAULT_DANMAKU_SETTINGS;
  }
}

export function writeDanmakuSettings(settings: DanmakuSettings): void {
  try {
    window.localStorage.setItem(DANMAKU_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // 隐私模式下不可写，只在本轮生效。
  }
}
