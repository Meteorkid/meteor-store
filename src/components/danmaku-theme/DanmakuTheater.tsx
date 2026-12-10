'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { ROAST_AREA_LABEL, ROAST_KIND_LABEL, type RoastLine } from '@/data/roast/types';
import { useReducedMotion } from '@/lib/motion';
import { isDanmakuStagePath } from '@/lib/danmaku-path';
import { isHomepagePath } from '@/lib/homepage-path';
import { laneReadyInMs, pickFreeLane, planDanmakuLanes, scrollTravelMs } from '@/lib/danmaku-layout';
import {
  DANMAKU_AREA_RATIO,
  DANMAKU_DENSITY_GAP_MS,
  DANMAKU_FONT_PX,
  DANMAKU_SPEED_PX,
  readDanmakuSettings,
  writeDanmakuSettings,
  type DanmakuSettings,
} from './settings';
import styles from './DanmakuTheater.module.css';

/**
 * 弹幕场主题的全屏弹幕。
 *
 * 这不是「在别的主题上加一层特效」：只有选择 `danmaku` 主题时，
 * ExperienceAwareChrome 才会挂载本组件。学习的是 B 站弹幕的机制，不是皮肤：
 * - 滚动弹幕从右向左，轨道互不叠字；顶部/底部弹幕固定居中、短时停留；
 * - 字号、速度、不透明度、显示区域、密度都可调，默认全屏；
 * - 底部控制栏常驻：开关、发一条、弹幕列表、设置；
 * - 点任意一条暂停并打开回复卡，提交进 `/api/feedback` 同一个意见池；
 * - 飘动层对读屏和键盘隐藏，等价入口是控制栏里的「弹幕列表」。
 */

type FlightMode = 'scroll' | 'top' | 'bottom';

type DanmakuFx = 'plain' | 'glow' | 'gradient' | 'outline' | 'tilt' | 'depth' | 'pulse' | 'extrude';

const DANMAKU_FX: readonly DanmakuFx[] = ['plain', 'plain', 'glow', 'gradient', 'outline', 'tilt', 'depth', 'pulse', 'extrude'];

interface Flight {
  key: number;
  line: RoastLine;
  mode: FlightMode;
  /** 相对视口的绝对纵坐标 */
  top: number;
  /** 动画时长（ms） */
  duration: number;
  /** 预热弹幕用负延迟直接落到屏幕中段 */
  delay: number;
  /** 普通、发光、渐变、描边、3D 倾斜、景深、脉冲、立体挤出 */
  fx: DanmakuFx;
  mine: boolean;
}

const MAX_ON_SCREEN = 120;
const SEEN_KEY = 'meteor:danmaku:seen:v1';
const FIXED_ROWS = 7;
const subscribeNothing = () => () => {};
const getMountedOnClient = () => true;
const getMountedOnServer = () => false;

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function pickDanmakuFx(id: string): DanmakuFx {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }
  return DANMAKU_FX[hash % DANMAKU_FX.length];
}

function readSeen(): string[] {
  try {
    const raw = sessionStorage.getItem(SEEN_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string').slice(-150) : [];
  } catch {
    return [];
  }
}

function persistSeen(ids: string[]): void {
  try {
    sessionStorage.setItem(SEEN_KEY, JSON.stringify(ids.slice(-150)));
  } catch {
    // 隐私模式不可写，忽略。
  }
}

export default function DanmakuTheater() {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const t = useTranslations('RoastDanmaku');
  const pathname = usePathname();
  const stage = isDanmakuStagePath(pathname);
  const homepage = isHomepagePath(pathname);
  const reducedMotion = useReducedMotion();

  const mounted = useSyncExternalStore(subscribeNothing, getMountedOnClient, getMountedOnServer);
  const [settings, setSettings] = useState<DanmakuSettings>(readDanmakuSettings);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1440 : window.innerWidth,
    height: typeof window === 'undefined' ? 900 : window.innerHeight,
  }));
  const [deck, setDeck] = useState<RoastLine[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [selected, setSelected] = useState<RoastLine | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [listOffset, setListOffset] = useState(0);

  const [reply, setReply] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendState, setSendState] = useState<'idle' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState('');

  const scrollFreeAt = useRef<number[]>([]);
  const topFreeAt = useRef<number[]>([]);
  const bottomFreeAt = useRef<number[]>([]);
  const nextKey = useRef(1);
  const bag = useRef<RoastLine[]>([]);
  const seen = useRef<string[]>([]);
  const measureCanvas = useRef<HTMLCanvasElement | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const listButton = useRef<HTMLButtonElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const settingsPanel = useRef<HTMLDivElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const sendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const warmupUntil = useRef(0);

  const mobile = viewport.width <= 760;
  const fontPx = DANMAKU_FONT_PX[settings.fontSize] * (mobile ? 0.66 : 1);
  const maxOnScreen = mobile ? 60 : MAX_ON_SCREEN;
  const plan = useMemo(() => planDanmakuLanes({
    viewportHeight: viewport.height,
    areaRatio: DANMAKU_AREA_RATIO[settings.area],
    fontSize: fontPx,
    topInset: mobile ? 58 : 72,
    bottomInset: mobile ? 78 : 92,
    minLanes: mobile ? 4 : 5,
  }), [fontPx, mobile, settings.area, viewport.height]);

  const paused = selected !== null || listOpen || pageHidden;

  useEffect(() => {
    const sync = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  /* 只在弹幕真正挂载的页面给 body 留出控制栏高度；全屏应用和后台不受影响。 */
  useEffect(() => {
    if (!stage) return;
    document.body.dataset.danmakuTheater = 'on';
    return () => {
      delete document.body.dataset.danmakuTheater;
    };
  }, [stage]);

  useEffect(() => {
    const sync = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  /* 拉一批文案；带上已看过的 id，刷新不重复 */
  useEffect(() => {
    if (!mounted || !stage) return;
    let cancelled = false;
    if (seen.current.length === 0) seen.current = readSeen();
    const params = new URLSearchParams({ lang: locale });
    if (seen.current.length > 0) params.set('exclude', seen.current.join(','));
    fetch(`/api/roast?${params.toString()}`)
      .then(response => (response.ok ? response.json() : Promise.reject(new Error('bad response'))))
      .then((data: { lines?: RoastLine[] }) => {
        if (cancelled || !Array.isArray(data.lines)) return;
        setDeck(data.lines);
        bag.current = [];
      })
      .catch(() => {
        // 彩蛋层拉不到就安静地不显示，不打断主流程。
      });
    return () => {
      cancelled = true;
    };
  }, [locale, mounted, stage]);

  const rememberSeen = useCallback((id: string) => {
    seen.current = [...seen.current.filter(item => item !== id), id].slice(-150);
    persistSeen(seen.current);
  }, []);

  /* 轨道数或区域变化时重建空闲表；已在飞的行让它们自然飞完，不闪断清屏 */
  useEffect(() => {
    scrollFreeAt.current = Array.from({ length: plan.laneCount }, () => 0);
    // 手机首页的顶部公屏只放 3 行，全部落在字幕纸上方的留白里。
    topFreeAt.current = Array.from({ length: Math.min(mobile ? 5 : FIXED_ROWS, plan.laneCount) }, () => 0);
    bottomFreeAt.current = Array.from({ length: Math.min(FIXED_ROWS, plan.laneCount) }, () => 0);
  }, [mobile, plan.laneCount]);

  const measure = useCallback((text: string) => {
    if (!measureCanvas.current) measureCanvas.current = document.createElement('canvas');
    const context = measureCanvas.current.getContext('2d');
    if (!context) return text.length * fontPx * 0.95;
    const family = getComputedStyle(document.body).fontFamily || 'sans-serif';
    context.font = `700 ${fontPx}px ${family}`;
    return context.measureText(text).width;
  }, [fontPx]);

  const takeLine = useCallback((): RoastLine | null => {
    if (deck.length === 0) return null;
    if (bag.current.length === 0) bag.current = shuffle(deck);
    return bag.current.pop() ?? null;
  }, [deck]);

  const emit = useCallback((explicit?: RoastLine, mine = false, warmup = false): boolean => {
    if (!settings.enabled) return false;
    const line = explicit ?? takeLine();
    if (!line) return false;

    const now = performance.now();
    const speed = DANMAKU_SPEED_PX[settings.speed];
    let mode: FlightMode = warmup
      ? 'scroll'
      : Math.random() < 0.12 ? 'top' : Math.random() < 0.24 ? 'bottom' : 'scroll';
    let top = plan.top;
    let duration = 4200;
    let delay = 0;
    let lane = -1;

    const fixedLane = (freeAt: number[]) => {
      const index = pickFreeLane(freeAt, now);
      if (index < 0) return -1;
      freeAt[index] = now + 4600;
      return index;
    };

    if (mode === 'top') {
      lane = fixedLane(topFreeAt.current);
      if (lane < 0) mode = 'scroll';
      else top = plan.top + lane * plan.laneHeight;
    } else if (mode === 'bottom') {
      lane = fixedLane(bottomFreeAt.current);
      if (lane < 0) mode = 'scroll';
      else top = plan.top + plan.areaHeight - (lane + 1) * plan.laneHeight;
    }

    if (mode === 'scroll') {
      lane = pickFreeLane(scrollFreeAt.current, now);
      if (lane < 0) return false;
      const width = measure(line.text);
      duration = scrollTravelMs(viewport.width, width, speed);
      if (warmup) delay = -Math.round(duration * (0.15 + Math.random() * 0.42));
      // 允许和前一条尾巴重叠 34%，B 站满屏时本来就会叠字。
      scrollFreeAt.current[lane] = now + laneReadyInMs(width, -width * 0.34, speed);
      top = plan.top + lane * plan.laneHeight;
    }

    const flight: Flight = { key: nextKey.current++, line, mode, top, duration, delay, fx: pickDanmakuFx(line.id), mine };
    setFlights(current => (current.length >= maxOnScreen ? current : [...current, flight]));
    rememberSeen(line.id);
    return true;
  }, [maxOnScreen, measure, mobile, plan, rememberSeen, settings.enabled, settings.speed, takeLine, viewport.width]);

  /* 发射循环：密度决定节拍，轨道全忙就跳过这一拍 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled || reducedMotion || paused || deck.length === 0) return;
    // 首次进入先把每条轨道都铺上一发，避免用户头两秒只看到零星几条。
    if (warmupUntil.current === 0) warmupUntil.current = performance.now() + 1800;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (stopped) return;
      const warming = performance.now() < warmupUntil.current;
      if (!document.hidden) {
        // 预热时快速铺满，首屏第一眼就是满屏字；之后回落到密度节拍。
        const burst = warming ? 3 : 1;
        for (let index = 0; index < burst; index += 1) emit(undefined, false, warming);
      }
      const base = warming ? 36 : DANMAKU_DENSITY_GAP_MS[settings.density] * (mobile ? 1.15 : 1);
      timer = setTimeout(tick, Math.round(base * (0.72 + Math.random() * 0.56)));
    };

    timer = setTimeout(tick, 60);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [deck.length, emit, mobile, mounted, paused, reducedMotion, settings.density, settings.enabled, stage]);

  const updateSettings = useCallback((patch: Partial<DanmakuSettings>) => {
    setSettings(current => {
      const next = { ...current, ...patch };
      writeDanmakuSettings(next);
      return next;
    });
  }, []);

  const toggleEnabled = () => {
    const next = !settings.enabled;
    updateSettings({ enabled: next });
    if (!next) setFlights([]);
  };

  const openLine = useCallback((line: RoastLine, trigger: HTMLElement | null = null) => {
    lastTrigger.current = trigger;
    setListOpen(false);
    setSettingsOpen(false);
    setSelected(line);
    setReply('');
    setEmail('');
    setStatus('idle');
    setError('');
  }, []);

  const closeLine = useCallback(() => {
    setSelected(null);
    setReply('');
    setEmail('');
    setStatus('idle');
    setError('');
    requestAnimationFrame(() => {
      const target = lastTrigger.current;
      (target?.isConnected ? target : listButton.current)?.focus({ preventScroll: true });
    });
  }, []);

  const openList = useCallback(() => {
    lastTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSettingsOpen(false);
    setListOpen(true);
    setListOffset(0);
  }, []);

  const closeList = useCallback(() => {
    setListOpen(false);
    requestAnimationFrame(() => {
      const target = lastTrigger.current;
      (target?.isConnected ? target : listButton.current)?.focus({ preventScroll: true });
    });
  }, []);

  const closeSettings = useCallback(() => {
    setSettingsOpen(false);
    requestAnimationFrame(() => settingsButton.current?.focus({ preventScroll: true }));
  }, []);

  /* 首屏「打开弹幕列表」按钮通过事件打开可访问列表 */
  useEffect(() => {
    const handler = () => openList();
    window.addEventListener('danmaku:open-list', handler);
    return () => window.removeEventListener('danmaku:open-list', handler);
  }, [openList]);

  /* Esc 关最上层：回复卡 → 弹幕列表 → 设置 */
  useEffect(() => {
    if (!selected && !listOpen && !settingsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      if (selected) closeLine();
      else if (listOpen) closeList();
      else closeSettings();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeLine, closeList, closeSettings, listOpen, selected, settingsOpen]);

  /* 卡片/列表打开时锁滚动 */
  useEffect(() => {
    if (!selected && !listOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [listOpen, selected]);

  /* 桌面打开回复卡时聚焦输入框；手机不抢，避免一开就弹键盘 */
  useEffect(() => {
    if (!selected || mobile) return;
    const timer = setTimeout(() => textarea.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(timer);
  }, [mobile, selected]);

  /* 设置面板点外部关闭 */
  useEffect(() => {
    if (!settingsOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (settingsPanel.current?.contains(event.target) || settingsButton.current?.contains(event.target)) return;
      setSettingsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [settingsOpen]);

  useEffect(() => () => {
    if (sendTimer.current) clearTimeout(sendTimer.current);
  }, []);

  const submitReply = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    const trimmed = reply.trim();
    if (trimmed.length < 2) {
      setStatus('error');
      setError(t('errorShort'));
      return;
    }

    setStatus('submitting');
    setError('');
    const content = locale === 'en'
      ? `【Roast ${selected.id}】${selected.text}\n\nMy take: ${trimmed}`
      : `【锐评弹幕 ${selected.id}】${selected.text}\n\n我的补充：${trimmed}`;

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'danmaku', content, email: email.trim() || undefined }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t('errorSubmit'));
      setStatus('success');
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : t('errorSubmit'));
    }
  };

  const submitOwn = async (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (text.length < 2 || sending) {
      setSendState('error');
      setSendError(t('errorShort'));
      return;
    }

    setSending(true);
    setSendState('idle');
    setSendError('');
    try {
      const content = locale === 'en' ? `【Viewer danmaku】${text}` : `【观众弹幕】${text}`;
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'danmaku', content }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t('barError'));
      emit({ id: 'viewer', kind: 'content', area: 'global', text }, true);
      setDraft('');
      setSendState('sent');
      if (sendTimer.current) clearTimeout(sendTimer.current);
      sendTimer.current = setTimeout(() => setSendState('idle'), 2600);
    } catch (submitError) {
      setSendState('error');
      setSendError(submitError instanceof Error ? submitError.message : t('barError'));
    } finally {
      setSending(false);
    }
  };

  const fillPrompt = (prefix: string) => {
    setReply(current => (current.trim() ? current : locale === 'zh' ? `${prefix}：` : `${prefix}: `));
    textarea.current?.focus({ preventScroll: true });
  };

  const panelLines = deck.length === 0
    ? []
    : Array.from({ length: Math.min(18, deck.length) }, (_, index) => deck[(listOffset + index) % deck.length]);

  if (!mounted || !stage) return null;

  return (
    <>
      <canvas ref={measureCanvas} className={styles.measure} aria-hidden="true" />

      {settings.enabled && !reducedMotion && (
        <div
          className={styles.layer}
          style={{ top: plan.top, height: plan.areaHeight, opacity: settings.opacity, '--danmaku-font': `${fontPx}px` } as React.CSSProperties}
          data-paused={paused ? 'true' : 'false'}
          aria-hidden="true"
        >
          {flights.map(item => (
            <button
              key={item.key}
              type="button"
              tabIndex={-1}
              className={[
                styles.item,
                styles[`kind_${item.line.kind}`],
                styles[item.mode],
                item.mine ? styles.mine : '',
              ].filter(Boolean).join(' ')}
              style={{
                top: `${item.top - plan.top}px`,
                animationDuration: `${item.duration}ms`,
                animationDelay: item.delay ? `${item.delay}ms` : undefined,
              }}
              onClick={event => openLine(item.line, event.currentTarget)}
              onAnimationEnd={() => setFlights(current => current.filter(flight => flight.key !== item.key))}
            >
              <span className={styles[`fx_${item.fx}`]}>{item.line.text}</span>
            </button>
          ))}
        </div>
      )}

      {reducedMotion && homepage && deck.length > 0 && (
        <div className={styles.staticWall} aria-hidden="true">
          {deck.slice(0, 5).map((line, index) => (
            <span key={line.id} className={styles.staticLine} style={{ '--line': index } as React.CSSProperties}>
              {line.text}
            </span>
          ))}
        </div>
      )}

      <div className={styles.bar} role="region" aria-label={t('barLabel')}>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={settings.enabled}
          onClick={toggleEnabled}
          title={settings.enabled ? t('toggleOff') : t('toggleOn')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 5.5h16v10.5H9l-5 4V5.5Z" strokeLinejoin="round" />
            <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
          </svg>
          <span>{settings.enabled ? t('on') : t('off')}</span>
        </button>

        <form className={styles.composer} onSubmit={submitOwn}>
          <input
            value={draft}
            onChange={event => {
              setDraft(event.target.value);
              if (sendState !== 'idle') { setSendState('idle'); setSendError(''); }
            }}
            maxLength={80}
            placeholder={t('barPlaceholder')}
            aria-label={t('barPlaceholder')}
          />
          <button type="submit" className={styles.send} aria-label={t('barSend')} disabled={sending || draft.trim().length < 2}>
            {sending
              ? <span className={styles.spinner} aria-hidden="true" />
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 17 8-17 8 3-8-3-8Z" strokeLinejoin="round" /><path d="M7 12h7" strokeLinecap="round" /></svg>}
          </button>
        </form>

        <button
          ref={listButton}
          type="button"
          className={styles.barAction}
          onClick={openList}
          aria-label={t('list')}
          aria-haspopup="dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
          </svg>
          <span className={styles.actionLabel}>{t('list')}</span>
        </button>

        <button
          ref={settingsButton}
          type="button"
          className={styles.barAction}
          onClick={() => setSettingsOpen(value => !value)}
          aria-label={t('settings')}
          aria-expanded={settingsOpen}
          aria-haspopup="dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" strokeLinecap="round" />
          </svg>
          <span className={styles.actionLabel}>{t('settings')}</span>
        </button>

        <span className={styles.count}>{t('count', { count: 1000 })}</span>

        {sendState !== 'idle' && (
          <span className={sendState === 'sent' ? styles.toast : styles.toastError} role={sendState === 'sent' ? 'status' : 'alert'}>
            {sendState === 'sent' ? t('barSent') : sendError}
          </span>
        )}
      </div>

      {settingsOpen && (
        <div ref={settingsPanel} className={styles.settings} role="dialog" aria-label={t('settingsTitle')}>
          <header className={styles.settingsHead}>
            <strong>{t('settingsTitle')}</strong>
            <button type="button" className={styles.iconButton} onClick={closeSettings} aria-label={t('close')}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
            </button>
          </header>

          <label className={styles.rangeRow}>
            <span>{t('opacity')}</span>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              value={Math.round(settings.opacity * 100)}
              onChange={event => updateSettings({ opacity: Number(event.target.value) / 100 })}
            />
            <em>{Math.round(settings.opacity * 100)}%</em>
          </label>

          <Segmented
            label={t('fontSize')}
            value={settings.fontSize}
            options={[
              ['small', t('fontSmall')],
              ['medium', t('fontMedium')],
              ['large', t('fontLarge')],
            ]}
            onChange={value => updateSettings({ fontSize: value as DanmakuSettings['fontSize'] })}
          />
          <Segmented
            label={t('speed')}
            value={settings.speed}
            options={[
              ['slow', t('speedSlow')],
              ['normal', t('speedNormal')],
              ['fast', t('speedFast')],
            ]}
            onChange={value => updateSettings({ speed: value as DanmakuSettings['speed'] })}
          />
          <Segmented
            label={t('area')}
            value={settings.area}
            options={[
              ['quarter', t('areaQuarter')],
              ['half', t('areaHalf')],
              ['threeQuarter', t('areaThreeQuarter')],
              ['full', t('areaFull')],
            ]}
            onChange={value => updateSettings({ area: value as DanmakuSettings['area'] })}
          />
          <Segmented
            label={t('density')}
            value={settings.density}
            options={[
              ['sparse', t('densitySparse')],
              ['normal', t('densityNormal')],
              ['dense', t('densityDense')],
            ]}
            onChange={value => updateSettings({ density: value as DanmakuSettings['density'] })}
          />

          {reducedMotion && <p className={styles.reduceNote}>{t('reduceMotion')}</p>}
        </div>
      )}

      {listOpen && (
        <div className={styles.panelBackdrop} onClick={closeList}>
          <section
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="danmaku-list-title"
            onClick={event => event.stopPropagation()}
          >
            <header className={styles.panelHead}>
              <div>
                <h2 id="danmaku-list-title" className={styles.panelTitle}>{t('panelTitle')}</h2>
                <p className={styles.panelSub}>{t('panelSub')}</p>
              </div>
              <button type="button" className={styles.iconButton} onClick={closeList} aria-label={t('close')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
              </button>
            </header>

            <div className={styles.panelTools}>
              <label className={styles.switch}>
                <input type="checkbox" checked={settings.enabled} onChange={toggleEnabled} />
                <span className={styles.switchTrack} aria-hidden="true"><span className={styles.switchThumb} /></span>
                <span>{t('toggle')}</span>
              </label>
              <button type="button" className={styles.refresh} onClick={() => setListOffset(offset => offset + 18)}>
                {t('refresh')}
              </button>
            </div>

            <div className={styles.panelList}>
              {panelLines.length === 0 ? (
                <p className={styles.empty}>{t('empty')}</p>
              ) : panelLines.map(line => (
                // eslint-disable-next-line react-hooks/refs -- 事件回调里记录触发元素，不在渲染期读取
                <button key={line.id} type="button" className={styles.panelItem} onClick={event => openLine(line, event.currentTarget)}>
                  <span className={styles.panelMeta}>
                    {ROAST_KIND_LABEL[line.kind][locale]} · {ROAST_AREA_LABEL[line.area][locale]}
                  </span>
                  <span className={styles.panelText}>{line.text}</span>
                </button>
              ))}
            </div>

            <footer className={styles.panelFoot}>
              <Link href="/feedback">{t('panelFoot')}</Link>
              <span>{deck.length > 0 ? t('panelCount') : ''}</span>
            </footer>
          </section>
        </div>
      )}

      {selected && (
        <div className={styles.cardBackdrop} onClick={closeLine}>
          <section
            className={styles.card}
            role="dialog"
            aria-modal="true"
            aria-labelledby="danmaku-card-title"
            onClick={event => event.stopPropagation()}
          >
            {status === 'success' ? (
              <div className={styles.success}>
                <div className={styles.successMark} aria-hidden="true">✓</div>
                <h2 id="danmaku-card-title" className={styles.successTitle}>{t('successTitle')}</h2>
                <p className={styles.successText}>{t('successText')}</p>
                <button type="button" className={styles.primary} onClick={closeLine}>{t('successCta')}</button>
              </div>
            ) : (
              <form onSubmit={submitReply}>
                <header className={styles.cardHead}>
                  <span className={styles.cardMeta}>
                    {ROAST_KIND_LABEL[selected.kind][locale]} · {ROAST_AREA_LABEL[selected.area][locale]}
                    <span className={styles.cardId}>{selected.id}</span>
                  </span>
                  <button type="button" className={styles.iconButton} onClick={closeLine} aria-label={t('close')}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
                  </button>
                </header>

                <h2 id="danmaku-card-title" className={styles.quote}>
                  {locale === 'zh' ? `「${selected.text}」` : selected.text}
                </h2>

                <div className={styles.chips}>
                  {[t('chip1'), t('chip2'), t('chip3')].map(chip => (
                    <button key={chip} type="button" className={styles.chip} onClick={() => fillPrompt(chip)}>
                      {chip}
                    </button>
                  ))}
                </div>

                <label className={styles.field}>
                  <span>{t('fieldReply')}</span>
                  <textarea
                    ref={textarea}
                    value={reply}
                    onChange={event => setReply(event.target.value)}
                    rows={4}
                    maxLength={600}
                    placeholder={t('placeholderReply')}
                  />
                </label>

                <label className={styles.field}>
                  <span>{t('fieldEmail')}</span>
                  <input
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>

                {error && <p className={styles.error} role="alert">{error}</p>}

                <div className={styles.cardActions}>
                  <span className={styles.hint}>{t('hint')}</span>
                  <button type="submit" className={styles.primary} disabled={status === 'submitting'}>
                    {status === 'submitting' ? t('submitting') : t('submit')}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}

function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<[string, string]>;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className={styles.segmented}>
      <legend>{label}</legend>
      <div className={styles.segTrack}>
        {options.map(([id, text]) => (
          <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
