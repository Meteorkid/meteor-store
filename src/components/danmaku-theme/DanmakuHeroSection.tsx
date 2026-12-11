'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import styles from './DanmakuHeroSection.module.css';

interface DanmakuHeroSectionProps {
  productCount: number;
  webAppCount: number;
  freeCount: number;
  helpCount: number;
}

/**
 * 弹幕场主题的首屏：一块正在放映的「公屏」。
 *
 * 弹幕本体由 ExperienceAwareChrome 里的 DanmakuTheater 全站渲染；这里只负责
 * 舞台、片头字幕和入口。文案整体压在首屏底部，弹幕层在它上面飞过，允许盖住文字。
 */
export default function DanmakuHeroSection({ productCount, webAppCount, freeCount, helpCount }: DanmakuHeroSectionProps) {
  const english = useLocale() === 'en';
  const stats = [
    { value: productCount, label: english ? 'Tools' : '件工具' },
    { value: webAppCount, label: english ? 'Web apps' : '款网页应用' },
    { value: freeCount, label: english ? 'Free' : '款免费' },
    { value: helpCount, label: english ? 'Guides' : '篇指南' },
  ];

  return (
    <section className={styles.hero} aria-labelledby="danmaku-hero-title" data-danmaku-hero="true">
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.beamPink} />
        <div className={styles.beamCyan} />
        <div className={styles.scanlines} />
        <div className={styles.frame} />
      </div>

      <div className={styles.screenTag} aria-hidden="true">
        <span>SCREEN 01 · 1000 LINES</span>
        <span className={styles.rec}><i /> REC</span>
        <span className={styles.preset}>{english ? 'PRESET COPY · NOT USER QUOTES' : '站方预置文案 · 非真实用户'}</span>
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.liveDot} aria-hidden="true" />
          <span>DANMAKU THEATER</span>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          <span>{english ? 'NOW SCREENING' : '公屏放映中'}</span>
        </p>

        <h1 id="danmaku-hero-title" className={styles.title}>
          <span>{english ? 'SAY IT' : '把吐槽'}</span>
          <span className={styles.outline}>{english ? 'ON SCREEN' : '打在公屏上'}</span>
        </h1>

        <p className={styles.description}>
          {english
            ? 'A thousand preset roasts about this site are flying across the screen. Hit one, write your version, and it joins the same feedback queue as the form.'
            : '1000 条针对本站内容、功能和设计的锐评正在全屏飘。点任意一条，写下你的版本；它和反馈页进同一个意见池。'}
        </p>

        <div className={styles.actions}>
          <Link className={styles.primary} href="/products">
            {english ? 'Browse products' : '开始逛'}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </Link>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => window.dispatchEvent(new CustomEvent('danmaku:open-list'))}
          >
            {english ? 'Open the danmaku list' : '打开弹幕列表'}
          </button>
        </div>

        <div className={styles.stats} role="group" aria-label={english ? 'Catalogue facts' : '目录统计'}>
          {stats.map(stat => (
            <div className={styles.stat} key={stat.label} role="group" aria-label={`${stat.label}: ${stat.value}`}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <p className={styles.footnote}>
          {english
            ? 'Preset copy written by the store — not real user quotes. Click any line to reply.'
            : '站方预置文案，不代表真实用户；点任意一条可以回复。'}
        </p>
      </div>

      {/* 控制栏挂在这里，随首屏一起滚动；不再 fixed 在视口底部。 */}
      <div id="danmaku-home-bar" className={styles.barSlot} />

    </section>
  );
}
