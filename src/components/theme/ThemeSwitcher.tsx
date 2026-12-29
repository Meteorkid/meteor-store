'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { useAuth } from '@/components/AuthProvider';
import { SITE_THEMES, type SiteTheme } from '@/lib/appearance';
import { loadStudyPrefs, type StudyColorScheme } from '@/components/study-theme/desktop-prefs';
import { STUDY_SCHEME_CHANGE_EVENT, setGlobalStudyColorScheme } from '@/components/study-theme/study-scheme';
import { useOptionalSiteTheme } from './ThemeProvider';
import styles from './ThemeSwitcher.module.css';

const OPTIONS = {
  classic: { zh: '经典紫夜', en: 'Classic Violet', zhMeta: '紫色流光与科技网格', enMeta: 'Violet light and precision grids', preview: styles.classicPreview },
  nebula: { zh: '星云星海', en: 'Nebula Sky', zhMeta: '银蓝星云与三维星空', enMeta: 'Silver-blue nebula and 3D stars', preview: styles.nebulaPreview },
  horizon: { zh: '黑洞视界', en: 'Event Horizon', zhMeta: '橙金吸积盘与黑曜石面板', enMeta: 'Amber accretion disk and obsidian panels', preview: styles.horizonPreview },
  orbit: { zh: '行星轨道', en: 'Planetary Orbits', zhMeta: '暖色恒星与可探索的产品行星', enMeta: 'A warm star and explorable product planets', preview: styles.orbitPreview },
  killline: { zh: '斩杀线', en: 'Kill Line', zhMeta: '酸绿信号、警戒红与战术网格', enMeta: 'Acid-lime signals, alert red and tactical grids', preview: styles.killlinePreview },
  danmaku: { zh: '弹幕场', en: 'Danmaku Theater', zhMeta: '全屏弹幕与可以回嘴的放映厅', enMeta: 'Full-screen danmaku you can talk back to', preview: styles.danmakuPreview },
  study: { zh: '学习工作台', en: 'Study Workbench', zhMeta: '可自定义液态玻璃桌面 OS，支持浅/深色、小组件排序与悬浮 Dock', enMeta: 'A customizable liquid-glass desktop OS with light/dark mode, widgets and a floating Dock', preview: styles.studyPreview },
} satisfies Record<SiteTheme, { zh: string; en: string; zhMeta: string; enMeta: string; preview: string }>;

export default function ThemeSwitcher({ compact = false, headingId = 'site-theme-heading' }: { compact?: boolean; headingId?: string }) {
  const english = useLocale() === 'en';
  const { user } = useAuth();
  const context = useOptionalSiteTheme();
  const [studyScheme, setStudyScheme] = useState<StudyColorScheme>('light');

  useEffect(() => {
    const sync = () => setStudyScheme(loadStudyPrefs().colorScheme);
    const timer = window.setTimeout(sync, 0);
    window.addEventListener(STUDY_SCHEME_CHANGE_EVENT, sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(STUDY_SCHEME_CHANGE_EVENT, sync);
    };
  }, []);

  if (!context) return null;
  const { theme, saving, saveError, setTheme } = context;
  const handleStudyScheme = (next: StudyColorScheme) => {
    setStudyScheme(next);
    setGlobalStudyColorScheme(next);
  };
  return (
    <section className={`${styles.card} ${compact ? styles.compact : ''}`} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.title}>{english ? 'Appearance' : '网站外观'}</h2>
      <div className={styles.options} role="group" aria-label={english ? 'Website theme' : '网站主题'}>
        {SITE_THEMES.map(id => {
          const option = OPTIONS[id];
          const selected = theme === id;
          return <button key={id} type="button" className={styles.option} aria-pressed={selected} onClick={() => setTheme(id)}>
            <span className={`${styles.preview} ${option.preview}`} aria-hidden="true" />
            {selected && <span className={styles.selected} aria-hidden="true" />}
            <span className={styles.optionCopy}>
              <span className={styles.optionName}>{english ? option.en : option.zh}</span>
              <span className={styles.optionMeta}>{english ? option.enMeta : option.zhMeta}</span>
            </span>
          </button>;
        })}
      </div>
      {theme === 'study' && (
        <div className={styles.studySchemeBar} role="group" aria-label={english ? 'Study color mode' : '学习工作台明暗模式'}>
          <span className={styles.studySchemeLabel}>{english ? 'Mode' : '明暗'}</span>
          <div className={styles.studySchemePills}>
            {([
              ['light', english ? 'Light' : '浅色'],
              ['dark', english ? 'Dark' : '深色'],
              ['system', english ? 'System' : '跟随系统'],
            ] as [StudyColorScheme, string][]).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={studyScheme === id}
                data-study-scheme-btn={id}
                className={styles.studySchemeBtn}
                onClick={() => handleStudyScheme(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className={styles.footnote} aria-live="polite">
        {user ? (english ? 'Saved to your account and synced across signed-in devices.' : '保存到账号，登录的其他设备会同步主题。') : (english ? 'Saved in this browser. Sign in to sync it across devices.' : '保存在当前浏览器；登录后可随账号跨设备同步。')}
        {saving && (english ? ' Saving…' : ' 正在保存…')}
      </p>
      <p className={styles.credit}>
        {english ? 'Event Horizon inspired by ' : '黑洞视界灵感来自 '}
        <a href="https://vibefather.ai/templates/black-hole-interactive-explainer" target="_blank" rel="noreferrer">{english ? 'VibeFather’s Black Hole Interactive Explainer' : 'VibeFather《黑洞交互式讲解》'}</a>
      </p>
      <p className={styles.credit}>
        {english ? 'Planetary Orbits adapted from ' : '行星轨道改编自 '}
        <a href="https://vibefather.ai/zh/templates/solar-system-3d-explainer" target="_blank" rel="noreferrer">{english ? 'VibeFather’s Solar System 3D Explainer' : 'VibeFather《太阳系 3D 讲解》'}</a>
      </p>
      {saveError && <p className={styles.error} role="alert">
        {saveError === 'accountChanged' ? (english ? 'The account changed in another tab. Reload before saving again.' : '账号已在其他标签页变化，刷新后再保存。') : (english ? 'Theme changed on this device, but the account copy could not be confirmed.' : '主题已在本设备生效，但账号保存结果未能确认。')}
      </p>}
    </section>
  );
}
