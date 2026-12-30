export type StudyColorScheme = 'light' | 'dark' | 'system';
export type StudyWidgetId = 'calendar' | 'stats' | 'index';
export type StudyDensity = 'comfortable' | 'compact';
export type StudyLayoutPreset = 'standard' | 'focus' | 'wide';
export type StudyCoreLayout = 'bento' | 'grid' | 'list';
export type StudyWallpaper = 'pearl' | 'aurora' | 'slate';
export type StudyAccent = 'blue' | 'purple' | 'green' | 'orange' | 'pink';

export interface StudyDesktopPrefs {
  colorScheme: StudyColorScheme;
  wallpaper: StudyWallpaper;
  accent: StudyAccent;
  density: StudyDensity;
  layout: StudyLayoutPreset;
  coreLayout: StudyCoreLayout;
  showDock: boolean;
  showCoreSubtitles: boolean;
  showStatusChips: boolean;
  widgetOrder: StudyWidgetId[];
  hiddenWidgets: StudyWidgetId[];
  coreOrder: string[];
  hiddenCore: string[];
  pinnedQuick: string[];
  hiddenQuick: string[];
}

export const STUDY_PREFS_STORAGE_KEY = 'meteor:study-desktop:prefs:v1';

export const ALL_WIDGET_IDS: readonly StudyWidgetId[] = ['calendar', 'stats', 'index'] as const;

export const DEFAULT_CORE_IDS: readonly string[] = [
  'study', 'daily',
  'algorithms', 'listening', 'products', 'masters', 'blog', 'docs', 'courses', 'pathfinder',
  'ielts', 'tem8', 'debate', 'vocabulary', 'competitions', 'phd',
] as const;

export const VALID_SCHEMES: readonly StudyColorScheme[] = ['light', 'dark', 'system'] as const;
export const VALID_WALLPAPERS: readonly StudyWallpaper[] = ['pearl', 'aurora', 'slate'] as const;
export const VALID_ACCENTS: readonly StudyAccent[] = ['blue', 'purple', 'green', 'orange', 'pink'] as const;
export const VALID_DENSITIES: readonly StudyDensity[] = ['comfortable', 'compact'] as const;
export const VALID_LAYOUTS: readonly StudyLayoutPreset[] = ['standard', 'focus', 'wide'] as const;
export const VALID_CORE_LAYOUTS: readonly StudyCoreLayout[] = ['bento', 'grid', 'list'] as const;

export const ACCENT_SWATCHES: { id: StudyAccent; hex: string; zh: string; en: string }[] = [
  { id: 'blue', hex: '#0a84ff', zh: '系统蓝', en: 'Blue' },
  { id: 'purple', hex: '#af52de', zh: '星云紫', en: 'Purple' },
  { id: 'green', hex: '#34c759', zh: '森翠绿', en: 'Green' },
  { id: 'orange', hex: '#ff9f0a', zh: '暖琥珀', en: 'Orange' },
  { id: 'pink', hex: '#ff375f', zh: '珊瑚粉', en: 'Pink' },
];

export const WALLPAPER_OPTIONS: { id: StudyWallpaper; zh: string; en: string }[] = [
  { id: 'pearl', zh: '珍珠微光', en: 'Pearl' },
  { id: 'aurora', zh: '冷雾银灰', en: 'Mist' },
  { id: 'slate', zh: '钛灰石板', en: 'Titanium' },
];

export const WIDGET_META: Record<StudyWidgetId, { zh: string; en: string; zhDesc: string; enDesc: string }> = {
  calendar: { zh: '月历', en: 'Calendar', zhDesc: '当月日历与每日一新入口', enDesc: 'Monthly grid & daily reading' },
  stats: { zh: '站点概览', en: 'Site overview', zhDesc: '免费占比进度环与统计', enDesc: 'Free ratio ring & counts' },
  index: { zh: '桌面索引', en: 'Workspace index', zhDesc: '全站入口计数与快跳胶囊', enDesc: 'Entry counts & jump chips' },
};

export const DEFAULT_STUDY_PREFS: StudyDesktopPrefs = {
  colorScheme: 'light',
  wallpaper: 'pearl',
  accent: 'blue',
  density: 'comfortable',
  layout: 'standard',
  coreLayout: 'bento',
  showDock: true,
  showCoreSubtitles: true,
  showStatusChips: true,
  widgetOrder: [...ALL_WIDGET_IDS],
  hiddenWidgets: [],
  coreOrder: [...DEFAULT_CORE_IDS],
  hiddenCore: [],
  pinnedQuick: [],
  hiddenQuick: [],
};

function sanitizeOrder<T extends string>(raw: unknown, allowed: readonly T[]): T[] {
  const result: T[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === 'string' && (allowed as readonly string[]).includes(item) && !result.includes(item as T)) {
        result.push(item as T);
      }
    }
  }
  for (const id of allowed) {
    if (!result.includes(id)) result.push(id);
  }
  return result;
}

function sanitizeIdList<T extends string>(raw: unknown, allowed?: readonly T[]): T[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<T>();
  const result: T[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    if (allowed && !(allowed as readonly string[]).includes(item)) continue;
    if (seen.has(item as T)) continue;
    seen.add(item as T);
    result.push(item as T);
  }
  return result;
}

function pickEnum<T extends string>(raw: unknown, allowed: readonly T[], fallback: T): T {
  return typeof raw === 'string' && (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
}

export function sanitizeStudyPrefs(raw: unknown): StudyDesktopPrefs {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_STUDY_PREFS, widgetOrder: [...ALL_WIDGET_IDS], coreOrder: [...DEFAULT_CORE_IDS] };
  const record = raw as Record<string, unknown>;
  const coreOrder = sanitizeOrder(record.coreOrder, DEFAULT_CORE_IDS);
  const rawHiddenCore = sanitizeIdList(record.hiddenCore, DEFAULT_CORE_IDS);
  // 保证至少保留 1 个可见核心应用，避免用户误操作后桌面变空。
  const hiddenCore = rawHiddenCore.length >= coreOrder.length ? rawHiddenCore.slice(0, coreOrder.length - 1) : rawHiddenCore;
  return {
    colorScheme: pickEnum(record.colorScheme, VALID_SCHEMES, DEFAULT_STUDY_PREFS.colorScheme),
    wallpaper: pickEnum(record.wallpaper, VALID_WALLPAPERS, DEFAULT_STUDY_PREFS.wallpaper),
    accent: pickEnum(record.accent, VALID_ACCENTS, DEFAULT_STUDY_PREFS.accent),
    density: pickEnum(record.density, VALID_DENSITIES, DEFAULT_STUDY_PREFS.density),
    layout: pickEnum(record.layout, VALID_LAYOUTS, DEFAULT_STUDY_PREFS.layout),
    coreLayout: pickEnum(record.coreLayout, VALID_CORE_LAYOUTS, DEFAULT_STUDY_PREFS.coreLayout),
    showDock: typeof record.showDock === 'boolean' ? record.showDock : DEFAULT_STUDY_PREFS.showDock,
    showCoreSubtitles: typeof record.showCoreSubtitles === 'boolean' ? record.showCoreSubtitles : DEFAULT_STUDY_PREFS.showCoreSubtitles,
    showStatusChips: typeof record.showStatusChips === 'boolean' ? record.showStatusChips : DEFAULT_STUDY_PREFS.showStatusChips,
    widgetOrder: sanitizeOrder(record.widgetOrder, ALL_WIDGET_IDS),
    hiddenWidgets: sanitizeIdList(record.hiddenWidgets, ALL_WIDGET_IDS),
    coreOrder,
    hiddenCore,
    pinnedQuick: sanitizeIdList(record.pinnedQuick),
    hiddenQuick: sanitizeIdList(record.hiddenQuick),
  };
}

export function loadStudyPrefs(): StudyDesktopPrefs {
  if (typeof window === 'undefined') return sanitizeStudyPrefs(null);
  try {
    const raw = window.localStorage.getItem(STUDY_PREFS_STORAGE_KEY);
    if (!raw) return sanitizeStudyPrefs(null);
    return sanitizeStudyPrefs(JSON.parse(raw));
  } catch {
    return sanitizeStudyPrefs(null);
  }
}

export function saveStudyPrefs(prefs: StudyDesktopPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDY_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // 隐私模式或配额受限时静默降级，仅保持当前会话生效。
  }
}

export function resetStudyPrefs(): StudyDesktopPrefs {
  const next = sanitizeStudyPrefs(null);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STUDY_PREFS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return next;
}

export function moveItem<T>(list: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) {
    return [...list];
  }
  const next = [...list];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * 仅在可见项序列内上下移动，隐藏项保持原槽位不动。
 * 避免隐藏项夹在中间时「上移/下移」只与隐藏项换位而视觉上无变化。
 */
export function moveVisibleItem<T extends string>(
  order: readonly T[],
  hidden: readonly T[],
  id: T,
  delta: -1 | 1,
): T[] {
  const hiddenSet = new Set(hidden);
  const visible = order.filter(item => !hiddenSet.has(item));
  const from = visible.indexOf(id);
  const to = from + delta;
  if (from < 0 || to < 0 || to >= visible.length) return [...order];
  const reordered = moveItem(visible, from, to);
  let cursor = 0;
  return order.map(item => (hiddenSet.has(item) ? item : reordered[cursor++]));
}

/**
 * 拖拽重排可见项，隐藏项保持原槽位不动。
 */
export function dropVisibleItem<T extends string>(
  order: readonly T[],
  hidden: readonly T[],
  draggedId: T,
  targetId: T,
): T[] {
  if (draggedId === targetId) return [...order];
  const hiddenSet = new Set(hidden);
  const visible = order.filter(item => !hiddenSet.has(item));
  const from = visible.indexOf(draggedId);
  const to = visible.indexOf(targetId);
  if (from < 0 || to < 0) return [...order];
  const reordered = moveItem(visible, from, to);
  let cursor = 0;
  return order.map(item => (hiddenSet.has(item) ? item : reordered[cursor++]));
}

export function toggleListMember<T extends string>(list: readonly T[], id: T): T[] {
  return list.includes(id) ? list.filter(item => item !== id) : [...list, id];
}

export function resolveColorScheme(scheme: StudyColorScheme, prefersDark: boolean): 'light' | 'dark' {
  if (scheme === 'light' || scheme === 'dark') return scheme;
  return prefersDark ? 'dark' : 'light';
}
