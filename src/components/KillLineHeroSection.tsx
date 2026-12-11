'use client';

import { useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { KILLLINE_FAMILY_COLOR, KILLLINE_MODEL_COUNT, KILLLINE_MODELS } from '@/data/killline-models';
import KillLineField, { type KillLineFieldHandle, type KillLineView } from './KillLineField';
import styles from './KillLineHeroSection.module.css';

interface KillLineHeroSectionProps {
  productCount: number;
  webAppCount: number;
  freeCount: number;
  helpCount: number;
}

/** 斩杀线主题的首页首屏：满屏模型战场，文案与筛选作为浮层。 */
export default function KillLineHeroSection({ productCount, webAppCount, freeCount, helpCount }: KillLineHeroSectionProps) {
  const english = useLocale() === 'en';
  const t = useTranslations('HeroSection');
  const [view, setView] = useState<'3d' | '2d'>('3d');
  const [cut, setCut] = useState<KillLineView>('free');
  const [showSurfaces, setShowSurfaces] = useState(true);
  const [dockOpen, setDockOpen] = useState(true);
  const [families, setFamilies] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<'multi' | 'single'>('multi');
  const fieldRef = useRef<KillLineFieldHandle>(null);

  /** 切面按钮：统一回到 3D，并把相机缓动到正对该平面的角度。 */
  const applyCut = (next: KillLineView) => {
    setView('3d');
    setCut(next);
    fieldRef.current?.setView(next);
  };

  const familyStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const model of KILLLINE_MODELS) {
      counts.set(model.family, (counts.get(model.family) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([family, count]) => ({
        family,
        count,
        color: KILLLINE_FAMILY_COLOR[family] ?? KILLLINE_FAMILY_COLOR.Other,
      }))
      .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family));
  }, []);

  const effortModels = useMemo(() => KILLLINE_MODELS.filter(model => model.points.length > 1), []);
  const visibleModelCount = families.length
    ? familyStats.filter(item => families.includes(item.family)).reduce((total, item) => total + item.count, 0)
    : KILLLINE_MODEL_COUNT;
  const planeModelCount = families.length
    ? effortModels.filter(model => families.includes(model.family)).length
    : effortModels.length;
  const shownModelCount = cut === 'top' && view === '3d' ? planeModelCount : visibleModelCount;

  const chooseMode = (next: 'multi' | 'single') => {
    setFilterMode(next);
    if (next === 'single') setFamilies(current => current.slice(0, 1));
  };

  const toggleFamily = (family: string) => {
    setFamilies(current => {
      if (filterMode === 'single') {
        return current.length === 1 && current[0] === family ? [] : [family];
      }
      return current.includes(family)
        ? current.filter(item => item !== family)
        : [...current, family];
    });
  };

  const stats = [
    { value: productCount, label: t('statTools') },
    { value: webAppCount, label: t('statPlayable') },
    { value: freeCount, label: t('statFree') },
    { value: helpCount, label: t('statDocs') },
  ];

  return (
    <section className={styles.hero} data-killline-hero aria-labelledby="home-killline-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.redField} aria-hidden="true" />

      <div className={styles.fieldLayer} data-killline-field-layer>
        <svg className={styles.chart} viewBox="0 0 620 440" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="killline-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c6ff5e" stopOpacity=".055" />
              <stop offset="1" stopColor="#c6ff5e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="killline-red" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#ff5a52" stopOpacity="0" />
              <stop offset=".35" stopColor="#ff5a52" stopOpacity=".72" />
              <stop offset=".7" stopColor="#ff5a52" stopOpacity=".72" />
              <stop offset="1" stopColor="#ff5a52" stopOpacity="0" />
            </linearGradient>
            <filter id="killline-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g className={styles.chartGrid}>
            {[80, 140, 200, 260, 320, 380, 440, 500, 560].map(x => <line key={`x${x}`} x1={x} y1="28" x2={x} y2="374" />)}
            {[64, 124, 184, 244, 304, 364].map(y => <line key={`y${y}`} x1="54" y1={y} x2="580" y2={y} />)}
          </g>
          <path d="M54 374V28M54 374H580" className={styles.axis} />
          <path d="M54 286H580V374H286Z" fill="url(#killline-fade)" />
          <path d="M404 286H580V374H404Z" fill="#ff5a52" fillOpacity=".075" />
          <path d="M54 286H580" stroke="url(#killline-red)" strokeDasharray="5 7" className={styles.killLine} />
          <path d="M76 340C124 328 154 330 188 310C224 288 242 282 276 270C322 252 348 246 386 218C426 188 454 176 494 158C522 146 546 142 570 128" className={styles.frontier} />
          <g className={styles.points}>
            <circle cx="102" cy="354" r="3.2" className={styles.mutedPoint} />
            <circle cx="144" cy="338" r="2.4" className={styles.mutedPoint} />
            <circle cx="184" cy="318" r="3.8" className={styles.limePoint} />
            <circle cx="218" cy="326" r="2.3" className={styles.mutedPoint} />
            <path d="M250 296l7 12h-14z" className={styles.limePoint} />
            <circle cx="286" cy="284" r="2.8" className={styles.mutedPoint} />
            <path d="M322 266l7 7-7 7-7-7z" className={styles.limePoint} />
            <circle cx="354" cy="276" r="2.4" className={styles.mutedPoint} />
            <path d="M390 242l7 12h-14z" className={styles.limePoint} />
            <circle cx="430" cy="246" r="2.8" className={styles.mutedPoint} />
            <path d="M462 204l7 7-7 7-7-7z" className={styles.limePoint} />
            <circle cx="500" cy="180" r="3.1" className={styles.limePoint} />
            <circle cx="540" cy="160" r="2.2" className={styles.mutedPoint} />
          </g>
          <g className={styles.killPoints}>
            <circle cx="438" cy="326" r="3" />
            <path d="M482 348l6 10h-12z" />
            <circle cx="530" cy="338" r="2.4" />
            <path d="M548 304l6 6-6 6-6-6z" />
          </g>
          <g className={styles.focusPoint}>
            <circle cx="462" cy="204" r="14" className={styles.focusHalo} />
            <circle cx="462" cy="204" r="5" className={styles.focusCore} />
            <path d="M462 178v12M462 218v12M436 204h12M476 204h12" className={styles.crosshair} />
          </g>
          <text x="54" y="18" className={styles.axisLabel}>INDEX ↑</text>
          <text x="580" y="400" textAnchor="end" className={styles.axisLabel}>COST / TASK →</text>
          <text x="410" y="278" className={styles.killLabel}>KILL LINE / 50</text>
          <text x="414" y="356" className={styles.zoneLabel}>KILL ZONE</text>
          <text x="558" y="146" textAnchor="end" className={styles.surviveLabel}>SURVIVE</text>
        </svg>
        <KillLineField
          ref={fieldRef}
          mode={view}
          families={families}
          showSurfaces={showSurfaces}
          preset={cut}
          onOrbit={() => setCut('free')}
        />
      </div>

      <h1 id="home-killline-title" className={styles.srOnly}>{english ? 'KILL LINE' : '斩杀线'}</h1>
      <p className={styles.srOnly}>
        {english
          ? 'What clears the line stays. A curated field of tools, applications and writing that survive the cut. '
          : '不够好的，留在场外。这里只陈列越过斩杀线的工具、应用与文字。'}
        {stats.map(stat => `${stat.label} ${stat.value}`).join(' · ')}
      </p>

      {dockOpen ? (
      <div className={styles.dock} id="killline-dock-panel" data-killline-dock>
        <span className={styles.dockTag}>FIELD / 05</span>
        <div className={styles.viewSwitch} role="group" aria-label={english ? 'View and cross section' : '视图与切面'}>
          <button type="button" aria-label={english ? '3D axonometric view' : '三维轴测'} aria-pressed={view === '3d' && cut === 'free'} onClick={() => applyCut('free')}>
            <b>3D</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XY section: cost by index' : 'XY 切面：成本 × 指数'}
            title={english ? 'Cost × index, effort collapsed' : '成本 × 指数（压低档位）'}
            aria-pressed={view === '3d' && cut === 'front'}
            onClick={() => applyCut('front')}
          >
            <b>XY</b>
          </button>
          <button
            type="button"
            className={styles.cutOnly}
            aria-label={english ? 'XZ section: cost by effort, multi-effort models only' : 'XZ 切面：成本 × 档位，仅多档位模型'}
            title={english ? 'Cost × effort, only models with several effort tiers' : '成本 × 档位，只显示有多档位轨迹的模型'}
            aria-pressed={view === '3d' && cut === 'top'}
            onClick={() => applyCut('top')}
          >
            <b>XZ</b>
          </button>
          <button type="button" aria-label={english ? '2D scatter' : '二维散点'} aria-pressed={view === '2d'} onClick={() => setView('2d')}>
            <b>2D</b>
          </button>
        </div>
        <button
          type="button"
          className={`${styles.planeToggle} ${styles.cutOnly}`}
          aria-label={english ? 'Show kill surfaces' : '显示斩杀面'}
          aria-pressed={showSurfaces}
          onClick={() => setShowSurfaces(value => !value)}
        >
          {english ? 'SURFACE' : '斩杀面'}
        </button>
        <span className={styles.familyLabel}>{english ? 'FAMILY' : '家族'}</span>
        <div className={styles.familyScroll} role="group" aria-label={english ? 'Filter by model family' : '按模型家族筛选'}>
          <button
            type="button"
            className={styles.familyChip}
            aria-pressed={families.length === 0}
            onClick={() => setFamilies([])}
          >
            <span>{english ? 'ALL' : '全部'}</span><b>{KILLLINE_MODEL_COUNT}</b>
          </button>
          {familyStats.map(item => (
            <button
              key={item.family}
              type="button"
              className={styles.familyChip}
              aria-pressed={families.includes(item.family)}
              aria-label={english ? `${item.family}, ${item.count} models` : `${item.family}，${item.count} 个模型`}
              onClick={() => toggleFamily(item.family)}
            >
              <i aria-hidden="true" style={{ backgroundColor: item.color }} />
              <span>{item.family}</span><b>{item.count}</b>
            </button>
          ))}
        </div>
        <div className={styles.filterMode} role="group" aria-label={english ? 'Selection mode' : '筛选方式'}>
          <button type="button" aria-pressed={filterMode === 'multi'} onClick={() => chooseMode('multi')}>
            {english ? 'MULTI' : '多选'}
          </button>
          <button type="button" aria-pressed={filterMode === 'single'} onClick={() => chooseMode('single')}>
            {english ? 'SINGLE' : '单选'}
          </button>
        </div>
        <div className={styles.legend}>
          <span><i className={styles.limeDot} />SURVIVES</span>
          <span><i className={styles.redDot} />KILLED</span>
        </div>
        <span className={styles.indexTag}>INDEX ≥ 50</span>
        <span className={styles.dockCount}>
          {families.length || shownModelCount !== KILLLINE_MODEL_COUNT ? `${shownModelCount} / ${KILLLINE_MODEL_COUNT}` : KILLLINE_MODEL_COUNT} MODELS
        </span>
        <button
          type="button"
          className={styles.collapse}
          aria-label={english ? 'Hide control bar' : '收起控制条'}
          title={english ? 'Hide control bar' : '收起控制条'}
          aria-expanded="true"
          aria-controls="killline-dock-panel"
          onClick={() => setDockOpen(false)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 7.5 6 4l3.5 3.5" /></svg>
        </button>
      </div>
      ) : (
        <button
          type="button"
          className={styles.dockDot}
          aria-label={english ? 'Show control bar' : '展开控制条'}
          title={english ? 'Show control bar' : '展开控制条'}
          aria-expanded="false"
          onClick={() => setDockOpen(true)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3" y="4" width="10" height="1.6" />
            <rect x="3" y="7.2" width="10" height="1.6" />
            <rect x="3" y="10.4" width="10" height="1.6" />
          </svg>
          <span className={styles.dockDotCount}>{shownModelCount}</span>
        </button>
      )}
    </section>
  );
}
