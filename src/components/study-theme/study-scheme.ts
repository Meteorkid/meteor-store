import {
  STUDY_PREFS_STORAGE_KEY,
  loadStudyPrefs,
  resolveColorScheme,
  saveStudyPrefs,
  type StudyColorScheme,
} from './desktop-prefs';

export const STUDY_SCHEME_CHANGE_EVENT = 'meteor:study-scheme-change';

/** 读取浏览器当前的 study 配色偏好并解析为 light / dark。 */
export function getResolvedStudyScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const prefs = loadStudyPrefs();
  const prefersDark = Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  return resolveColorScheme(prefs.colorScheme, prefersDark);
}

/** 将 resolved scheme 同步到 html/body 属性，供全站 CSS 即时切换。 */
export function applyStudySchemeAttributes(scheme: 'light' | 'dark'): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-study-scheme', scheme);
  document.documentElement.setAttribute('data-study-prepaint', scheme);
  if (document.body) {
    document.body.setAttribute('data-study-home-scheme', scheme);
  }
}

/** 切离 study 主题时清理属性，避免影响其他主题。 */
export function clearStudySchemeAttributes(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.removeAttribute('data-study-scheme');
  document.documentElement.removeAttribute('data-study-prepaint');
  document.documentElement.removeAttribute('data-study-sidebar');
  if (document.body) {
    document.body.removeAttribute('data-study-home-scheme');
  }
}

/** 更新 localStorage 中的 colorScheme 并广播给全站监听器（Header / 首页 / 内页同步）。 */
export function setGlobalStudyColorScheme(colorScheme: StudyColorScheme): 'light' | 'dark' {
  const current = loadStudyPrefs();
  saveStudyPrefs({ ...current, colorScheme });
  const prefersDark = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  const resolved = resolveColorScheme(colorScheme, prefersDark);
  applyStudySchemeAttributes(resolved);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STUDY_SCHEME_CHANGE_EVENT, { detail: { colorScheme, resolved } }));
  }
  return resolved;
}

export { STUDY_PREFS_STORAGE_KEY };
