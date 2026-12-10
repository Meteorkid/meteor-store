export type DanmakuFontSize = 'small' | 'medium' | 'large';
export type DanmakuSpeed = 'slow' | 'normal' | 'fast';
export type DanmakuArea = 'quarter' | 'half' | 'threeQuarter' | 'full';
export type DanmakuDensity = 'sparse' | 'normal' | 'dense';

export interface DanmakuSettings {
  enabled: boolean;
  /** 0.2–1，弹幕层整体不透明度。 */
  opacity: number;
  fontSize: DanmakuFontSize;
  speed: DanmakuSpeed;
  area: DanmakuArea;
  density: DanmakuDensity;
}

export const DANMAKU_SETTINGS_KEY = 'meteor:danmaku:settings:v1';

export const DEFAULT_DANMAKU_SETTINGS: DanmakuSettings = {
  enabled: true,
  opacity: 0.72,
  fontSize: 'medium',
  speed: 'normal',
  area: 'full',
  density: 'normal',
};

export const DANMAKU_FONT_PX: Record<DanmakuFontSize, number> = { small: 18, medium: 24, large: 30 };
export const DANMAKU_SPEED_PX: Record<DanmakuSpeed, number> = { slow: 96, normal: 148, fast: 210 };
export const DANMAKU_AREA_RATIO: Record<DanmakuArea, number> = { quarter: 0.25, half: 0.5, threeQuarter: 0.75, full: 1 };
export const DANMAKU_DENSITY_GAP_MS: Record<DanmakuDensity, number> = { sparse: 280, normal: 110, dense: 55 };

const FONT_SIZES = Object.keys(DANMAKU_FONT_PX) as DanmakuFontSize[];
const SPEEDS = Object.keys(DANMAKU_SPEED_PX) as DanmakuSpeed[];
const AREAS = Object.keys(DANMAKU_AREA_RATIO) as DanmakuArea[];
const DENSITIES = Object.keys(DANMAKU_DENSITY_GAP_MS) as DanmakuDensity[];

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? value as T : fallback;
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
    density: oneOf(value.density, DENSITIES, DEFAULT_DANMAKU_SETTINGS.density),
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
