'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useAuth } from '@/components/AuthProvider';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import { useReducedMotion } from '@/lib/motion';
import { WorkbenchIcon, type WorkbenchIconName } from './icons';
import { CoreAppArtwork, SculptIcon } from './artwork-icons';
import {
  CORE_ENTRIES, GROUP_ICONS, RAIL_LABELS, countWorkbenchLinks,
  getCoreCardVariant, getQuickActions, getWorkbenchGroups,
} from './workbench-data';
import {
  DEFAULT_STUDY_PREFS,
  loadStudyPrefs,
  resetStudyPrefs,
  resolveColorScheme,
  sanitizeStudyPrefs,
  saveStudyPrefs,
  type StudyDesktopPrefs,
  type StudyWidgetId,
} from './desktop-prefs';
import {
  STUDY_SCHEME_CHANGE_EVENT,
  applyStudySchemeAttributes,
} from './study-scheme';
import DesktopCustomizeSheet from './DesktopCustomizeSheet';
import styles from './StudyWorkbenchHome.module.css';

interface StudyWorkbenchHomeProps {
  productCount: number;
  webAppCount: number;
  freeCount: number;
  helpCount: number;
  showPricing: boolean;
  todayLabel?: string;
  /** 上海时区的 YYYY-MM-DD，供日历卡确定“今天”；不传则回退到浏览器本地日期。 */
  todayIso?: string;
}

type EntryMode = 'learner' | 'creator';

const WEEKDAYS_ZH = ['一', '二', '三', '四', '五', '六', '日'];
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKDAY_NAMES_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const WEEKDAY_NAMES_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface DateParts {
  year: number;
  month: number;
  day: number;
}

interface WorkspaceShortcut {
  id: string;
  href: string;
  zh: string;
  en: string;
  icon: WorkbenchIconName;
  tone: string;
}

const LEARNER_SHORTCUTS: WorkspaceShortcut[] = [
  { id: 'sc-courses', href: '/study/courses', zh: '课程与 GPA', en: 'Courses & GPA', icon: 'calendar', tone: '#0071e3' },
  { id: 'sc-pathfinder', href: '/pathfinder', zh: 'Pathfinder', en: 'Pathfinder', icon: 'compass', tone: '#6e6e73' },
  { id: 'sc-comp', href: '/competitions', zh: '学科竞赛', en: 'Competitions', icon: 'flag', tone: '#6e6e73' },
  { id: 'sc-student', href: '/student', zh: '学生免费', en: 'Student plan', icon: 'spark', tone: '#0071e3' },
];

const CREATOR_SHORTCUTS: WorkspaceShortcut[] = [
  { id: 'sc-submit', href: '/blog/submit', zh: '写一篇文章', en: 'Write a post', icon: 'pen', tone: '#0071e3' },
  { id: 'sc-myposts', href: '/blog/my-posts', zh: '我的文章', en: 'My posts', icon: 'doc', tone: '#6e6e73' },
  { id: 'sc-oss', href: '/open-source', zh: '开源作品', en: 'Open source', icon: 'layers', tone: '#6e6e73' },
  { id: 'sc-products', href: '/products', zh: '全部产品', en: 'All products', icon: 'box', tone: '#0071e3' },
];

const STATUS_CHIPS: { id: string; href: string; zh: string; en: string; color: string }[] = [
  { id: 'st-courses', href: '/study/courses', zh: '课表', en: 'Courses', color: '#0071e3' },
  { id: 'st-masters', href: '/masters', zh: '申研', en: 'Masters', color: '#6e6e73' },
  { id: 'st-comp', href: '/competitions', zh: '竞赛', en: 'Compete', color: '#6e6e73' },
  { id: 'st-oss', href: '/open-source', zh: '开源', en: 'OSS', color: '#6e6e73' },
];

function parseIsoDate(iso?: string): DateParts {
  const match = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    return { year: Number(match[1]), month: Number(match[2]) - 1, day: Number(match[3]) };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

function buildMonthDays({ year, month, day }: DateParts) {
  const firstWeekday = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7; // 周一作为一周开头
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const prevMonthDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  return Array.from({ length: totalCells }, (_, index) => {
    const dayNumber = index - firstWeekday + 1;
    if (dayNumber < 1) return { date: prevMonthDays + dayNumber, outside: true, today: false };
    if (dayNumber > daysInMonth) return { date: dayNumber - daysInMonth, outside: true, today: false };
    return { date: dayNumber, outside: false, today: dayNumber === day };
  });
}

/**
 * 学习工作台首页主题（v6 · Apple Liquid Glass 可自定义桌面 OS 工作台 + 全面深色模式）。
 *
 * 默认状态保持 v5 视觉与全部约 60 个真实入口；新增桌面编辑面板（小组件显隐/拖拽排序/恢复、
 * 核心应用与 Dock 同步排序显隐、快捷入口置顶/隐藏、壁纸/强调色/密度/布局预设）及
 * 浅色 / 深色 / 跟随系统 三态深色 Liquid Glass 模式，设置持久化在本地浏览器。
 */
export default function StudyWorkbenchHome({
  productCount, webAppCount, freeCount, helpCount, showPricing, todayLabel, todayIso,
}: StudyWorkbenchHomeProps) {
  const english = useLocale() === 'en';
  const reducedMotion = useReducedMotion();
  const { user } = useAuth();
  const groups = useMemo(() => getWorkbenchGroups(showPricing), [showPricing]);
  const [mode, setMode] = useState<EntryMode>('learner');
  const [activeId, setActiveId] = useState('overview');
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [prefs, setPrefs] = useState<StudyDesktopPrefs>(() => sanitizeStudyPrefs(DEFAULT_STUDY_PREFS));
  const [systemDark, setSystemDark] = useState(false);
  const [prefsReady, setPrefsReady] = useState(false);
  const appearanceRef = useRef<HTMLDetailsElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const lastCustomizeTriggerRef = useRef<HTMLElement | null>(null);
  const learner = mode === 'learner';

  const openCustomize = (trigger?: HTMLElement | null) => {
    lastCustomizeTriggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setCustomizeOpen(true);
  };

  const closeCustomize = () => {
    setCustomizeOpen(false);
    const trigger = lastCustomizeTriggerRef.current;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  // SSR 先用默认配置避免 hydration 不一致，挂载后读取 localStorage 与系统深色偏好。
  useEffect(() => {
    const id = window.setTimeout(() => {
      setPrefs(loadStudyPrefs());
      setPrefsReady(true);
      if (typeof window.matchMedia === 'function') {
        setSystemDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
      }
    }, 0);
    if (typeof window.matchMedia !== 'function') {
      return () => window.clearTimeout(id);
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    mq.addEventListener('change', onChange);
    return () => {
      window.clearTimeout(id);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  const resolvedScheme = resolveColorScheme(prefs.colorScheme, systemDark);

  // 同步全站 html/body 的 study 明暗属性，导航到内页时保持一致（退出 study 主题由 ThemeProvider 负责清理）。
  useEffect(() => {
    if (!prefsReady) return;
    applyStudySchemeAttributes(resolvedScheme);
  }, [resolvedScheme, prefsReady]);

  // 监听 Header / ThemeSwitcher 的明暗切换事件，确保首页与内页即时同步。
  useEffect(() => {
    const onSchemeChange = () => {
      setPrefs(loadStudyPrefs());
    };
    window.addEventListener(STUDY_SCHEME_CHANGE_EVENT, onSchemeChange);
    return () => window.removeEventListener(STUDY_SCHEME_CHANGE_EVENT, onSchemeChange);
  }, []);

  const updatePrefs = (patch: Partial<StudyDesktopPrefs>) => {
    setPrefs(previous => {
      const next = sanitizeStudyPrefs({ ...previous, ...patch });
      saveStudyPrefs(next);
      if (patch.colorScheme) {
        const resolved = resolveColorScheme(next.colorScheme, systemDark);
        applyStudySchemeAttributes(resolved);
        window.dispatchEvent(new CustomEvent(STUDY_SCHEME_CHANGE_EVENT, { detail: { colorScheme: next.colorScheme, resolved } }));
      }
      return next;
    });
  };

  const handleResetPrefs = () => {
    const next = resetStudyPrefs();
    setPrefs(next);
  };

  const quickToggleScheme = () => {
    updatePrefs({ colorScheme: resolvedScheme === 'dark' ? 'light' : 'dark' });
  };

  const totalLinks = useMemo(() => countWorkbenchLinks(groups), [groups]);
  const allQuickActions = useMemo(() => getQuickActions(mode, showPricing), [mode, showPricing]);
  const visibleQuickActions = useMemo(() => {
    const visible = allQuickActions.filter(item => !prefs.hiddenQuick.includes(item.id));
    const pinned = visible.filter(item => prefs.pinnedQuick.includes(item.id));
    const normal = visible.filter(item => !prefs.pinnedQuick.includes(item.id));
    return [...pinned, ...normal];
  }, [allQuickActions, prefs.hiddenQuick, prefs.pinnedQuick]);

  const visibleCoreEntries = useMemo(() => {
    const map = new Map(CORE_ENTRIES.map(item => [item.id, item]));
    const ordered = prefs.coreOrder.map(id => map.get(id)).filter((item): item is typeof CORE_ENTRIES[number] => Boolean(item));
    const visible = ordered.filter(item => !prefs.hiddenCore.includes(item.id));
    return visible.length > 0 ? visible : ordered.slice(0, 1);
  }, [prefs.coreOrder, prefs.hiddenCore]);

  const dockCoreEntries = useMemo(() => visibleCoreEntries.slice(0, 8), [visibleCoreEntries]);

  const visibleWidgetIds = useMemo(
    () => prefs.widgetOrder.filter(id => !prefs.hiddenWidgets.includes(id)),
    [prefs.widgetOrder, prefs.hiddenWidgets],
  );

  const showLeftColumn = prefs.layout !== 'focus' && visibleWidgetIds.length > 0;
  const workspaceShortcuts = learner ? LEARNER_SHORTCUTS : CREATOR_SHORTCUTS;
  const freePercent = productCount > 0 ? Math.round((freeCount / productCount) * 100) : 0;
  const freeLabel = english ? 'free' : '款免费';
  const stats = [
    { value: productCount, label: english ? 'tools' : '件工具' },
    { value: webAppCount, label: english ? 'browser apps' : '款在线应用' },
    { value: helpCount, label: english ? 'guides' : '篇指南' },
  ];

  const railItems: { id: string; label: { zh: string; en: string }; icon: WorkbenchIconName }[] = [
    { id: 'overview', label: RAIL_LABELS.overview, icon: 'grid' },
    ...groups.map(group => ({
      id: group.id,
      label: RAIL_LABELS[group.id] ?? group.label,
      icon: GROUP_ICONS[group.id] ?? 'layers',
    })),
  ];

  const today = parseIsoDate(todayIso);
  const calendarDays = buildMonthDays(today);
  const weekdayIndex = new Date(Date.UTC(today.year, today.month, today.day)).getUTCDay();
  const weekdayLabel = english ? WEEKDAY_NAMES_EN[weekdayIndex] : WEEKDAY_NAMES_ZH[weekdayIndex];
  const monthTitle = english
    ? new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(today.year, today.month, 1)))
    : `${today.year}年${today.month + 1}月`;

  const primary = learner
    ? { href: '/study', label: english ? 'Open my study workbench' : '打开我的学习工作台' }
    : { href: '/blog/submit', label: english ? 'Write a post' : '写一篇文章' };
  const secondary = learner
    ? { href: '/pathfinder', label: english ? 'Explore Pathfinder' : '探索 Pathfinder' }
    : { href: '/products', label: english ? 'Browse all products' : '浏览全部产品' };

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      const id = visible?.target.getAttribute('data-group-id');
      if (id) setActiveId(previous => (previous === id ? previous : id));
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0.01, 0.2, 0.5] });
    for (const group of groups) {
      const node = document.getElementById(`workbench-group-${group.id}`);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, [groups]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      if (window.scrollY < 140) {
        setActiveId(previous => (previous === 'overview' ? previous : 'overview'));
        return;
      }
      if (doc.scrollHeight - (window.scrollY + window.innerHeight) < 80) {
        const last = groups[groups.length - 1]?.id;
        if (last) setActiveId(previous => (previous === last ? previous : last));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [groups]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const node = appearanceRef.current;
      if (node?.open && event.target instanceof Node && !node.contains(event.target)) node.open = false;
      const mNode = mobileMenuRef.current;
      if (mNode?.open && event.target instanceof Node && !mNode.contains(event.target)) mNode.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const node = appearanceRef.current;
      if (node?.open) node.open = false;
      const mNode = mobileMenuRef.current;
      if (mNode?.open) mNode.open = false;
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const scrollBehavior = reducedMotion ? 'auto' : 'smooth';

  const jumpTo = (id: string) => {
    if (id === 'overview') {
      setActiveId('overview');
      window.scrollTo({ top: 0, behavior: scrollBehavior });
      return;
    }
    setActiveId(id);
    document.getElementById(`workbench-group-${id}`)?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  const scrollToDirectory = () => {
    document.getElementById('workbench-directory')?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
  };

  const openSearch = () => window.dispatchEvent(new CustomEvent('spotlight:open'));

  const memberName = user?.name || user?.email || '';
  const memberInitial = memberName.trim().slice(0, 1).toUpperCase() || 'M';

  const renderWidget = (id: StudyWidgetId): ReactNode => {
    if (id === 'calendar') {
      return (
        <section key="calendar" className={styles.calendarCard} aria-labelledby="workbench-calendar-title"
          data-calendar="true" data-widget-id="calendar">
          <header className={styles.calHead}>
            <div className={styles.calHeroDate}>
              <strong className={styles.calBigDay}>{today.day}</strong>
              <div className={styles.calMeta}>
                <p className={styles.calKicker}>{english ? 'CALENDAR' : '日历'}</p>
                <h2 id="workbench-calendar-title">{monthTitle}</h2>
              </div>
            </div>
            <span className={styles.calWeekdayPill}>
              <i className={styles.calWeekdayDot} aria-hidden="true" />
              <span>{weekdayLabel}</span>
            </span>
          </header>
          <div className={styles.calWeekdays} aria-hidden="true">
            {(english ? WEEKDAYS_EN : WEEKDAYS_ZH).map(day => <span key={day}>{day}</span>)}
          </div>
          <div className={styles.calGrid} role="group" aria-label={monthTitle}>
            {calendarDays.map((cell, index) => (
              <span key={index} className={styles.calDay} data-outside={cell.outside ? 'true' : undefined}
                data-today={cell.today ? 'true' : undefined}
                aria-current={cell.today ? 'date' : undefined}
                aria-label={cell.today ? (english ? `${monthTitle} ${cell.date}` : `${today.month + 1}月${cell.date}日`) : undefined}>
                {cell.date}
              </span>
            ))}
          </div>
          <Link href="/daily" className={styles.calAction}>
            <span className={styles.calActionIcon}><SculptIcon name="sun" size={14} /></span>
            <span className={styles.calActionText}>{english ? 'Open daily reading' : '打开每日一新'}</span>
            <span className={styles.calActionArrow}><WorkbenchIcon name="arrow" size={11} /></span>
          </Link>
        </section>
      );
    }

    if (id === 'stats') {
      return (
        <section key="stats" className={styles.statsCard} aria-labelledby="workbench-stats-title"
          data-widget-id="stats">
          <header className={styles.statsHead}>
            <h2 id="workbench-stats-title">{english ? 'Site overview' : '站点概览'}</h2>
            <span className={styles.syncChip}><i aria-hidden="true" />{english ? 'Live' : '自动同步'}</span>
          </header>
          <div className={styles.statsBody}>
            <div className={styles.statRing} style={{ '--free-percent': `${freePercent}%` } as CSSProperties}
              role="group" aria-label={`${freeLabel}: ${freeCount}`}>
              <div className={styles.statRingInner}>
                <strong>{freeCount}</strong>
                <span>{freeLabel}</span>
              </div>
            </div>
            <div className={styles.statLead}>
              <strong>{freePercent}%</strong>
              <span>{english ? 'of the catalogue is free' : '目录工具免费开放'}</span>
            </div>
          </div>
          <div className={styles.statStrip}>
            {stats.map(stat => (
              <div key={stat.label} role="group" aria-label={`${stat.label}: ${stat.value}`}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    return (
      <section key="index" className={styles.widgetCard} aria-labelledby="workbench-status-title"
        data-widget-id="index">
        <header className={styles.widgetHead}>
          <h2 id="workbench-status-title">{english ? 'Workspace index' : '桌面索引'}</h2>
          <span className={styles.widgetBadge}>{groups.length} {english ? 'groups' : '分区'}</span>
        </header>
        <div className={styles.widgetMetrics}>
          <div>
            <strong>{totalLinks}</strong>
            <span>{english ? 'Total entries' : '全站入口'}</span>
          </div>
          <div>
            <strong>{visibleCoreEntries.length}</strong>
            <span>{english ? 'Pinned apps' : '核心应用'}</span>
          </div>
        </div>
        <div className={styles.widgetChips}>
          {STATUS_CHIPS.map(chip => (
            <Link key={chip.id} href={chip.href} className={styles.widgetChip}
              style={{ '--chip': chip.color } as CSSProperties}>
              <i className={styles.widgetChipDot} aria-hidden="true" />
              <span>{english ? chip.en : chip.zh}</span>
            </Link>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div
      className={styles.shell}
      data-study-home="true"
      data-study-scheme={resolvedScheme}
      data-study-hydrated={prefsReady ? 'true' : undefined}
      data-study-wallpaper={prefs.wallpaper}
      data-study-accent={prefs.accent}
      data-study-density={prefs.density}
      data-study-layout={showLeftColumn ? prefs.layout : 'focus'}
      data-core-layout={prefs.coreLayout}
    >
      <div className={styles.pageBackdrop} aria-hidden="true">
        <span className={styles.backdropGlowA} />
        <span className={styles.backdropGlowB} />
        <span className={styles.backdropGlowC} />
        <span className={styles.backdropGlowD} />
      </div>

      {/* macOS Tahoe 风格顶部系统菜单栏 */}
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <Link href="/" className={styles.brand} aria-label={english ? 'Meteor Store Study Workbench home' : 'Meteor Store 学习工作台首页'}>
            <span className={styles.brandMark}><SculptIcon name="cap" size={16} /></span>
            <span className={styles.brandCopy}>
              <strong>Meteor Store</strong>
              <small>{english ? 'Workbench' : '学习桌面'}</small>
            </span>
          </Link>

          <nav className={styles.menuNav} aria-label={english ? 'Quick menus' : '桌面菜单'}>
            <button type="button" className={styles.menuLink} onClick={() => jumpTo('overview')}>
              {english ? 'Desktop' : '桌面'}
            </button>
            <button type="button" className={styles.menuLink} onClick={scrollToDirectory}>
              {english ? 'Directory' : '全部功能'}
            </button>
            <Link href="/daily" className={styles.menuLink}>
              {english ? 'Daily' : '每日一新'}
            </Link>
            <Link href="/docs" className={styles.menuLink}>
              {english ? 'Docs' : '帮助'}
            </Link>
          </nav>

          <button type="button" className={styles.searchBtn} onClick={openSearch}
            aria-label={english ? 'Search the whole site' : '搜索全站功能、文档与产品'}>
            <WorkbenchIcon name="search" size={14} />
            <span className={styles.searchText}>{english ? 'Search tools, docs and posts' : '搜索全站功能、文档与产品'}</span>
            <kbd>⌘K</kbd>
          </button>

          <div className={styles.topActions}>
            {prefs.showStatusChips && (
              <span className={styles.statusDate}>
                <i className={styles.liveDot} aria-hidden="true" />
                <span>{todayLabel || (english ? 'Today' : '今天')}</span>
              </span>
            )}

            <details ref={mobileMenuRef} className={styles.mobileMenu}>
              <summary className={styles.iconBtn} aria-label={english ? 'More actions' : '更多操作'}
                title={english ? 'More actions' : '更多操作'}>
                <WorkbenchIcon name="more" size={15} />
              </summary>
              <div className={styles.mobileMenuPanel}>
                <button type="button" className={styles.mobileMenuItem} onClick={event => {
                  if (mobileMenuRef.current) mobileMenuRef.current.open = false;
                  openCustomize(event.currentTarget);
                }}>
                  <WorkbenchIcon name="sliders" size={14} />
                  <span>{english ? 'Customize desktop' : '编辑桌面与外观'}</span>
                </button>
                <button type="button" className={styles.mobileMenuItem} onClick={() => {
                  if (mobileMenuRef.current) mobileMenuRef.current.open = false;
                  quickToggleScheme();
                }}>
                  <WorkbenchIcon name={resolvedScheme === 'dark' ? 'sun' : 'moon'} size={14} />
                  <span>{resolvedScheme === 'dark' ? (english ? 'Light mode' : '切换浅色模式') : (english ? 'Dark mode' : '切换深色模式')}</span>
                </button>
                <Link href="/" locale={english ? 'zh' : 'en'} className={styles.mobileMenuItem}>
                  <WorkbenchIcon name="globe" size={14} />
                  <span>{english ? '切换到中文' : 'Switch to English'}</span>
                </Link>
                <button type="button" className={styles.mobileMenuItem} onClick={() => {
                  if (mobileMenuRef.current) mobileMenuRef.current.open = false;
                  if (appearanceRef.current) appearanceRef.current.open = true;
                }}>
                  <WorkbenchIcon name="palette" size={14} />
                  <span>{english ? 'Website theme' : '切换网站主题'}</span>
                </button>
              </div>
            </details>

            <button type="button" className={`${styles.customizeBtn} ${styles.desktopOnly}`} onClick={event => openCustomize(event.currentTarget)}
              aria-label={english ? 'Customize desktop' : '编辑桌面与自定义设置'}
              title={english ? 'Customize desktop' : '编辑桌面与自定义设置'}>
              <WorkbenchIcon name="sliders" size={13} />
              <span className={styles.customizeBtnText}>{english ? 'Customize' : '编辑桌面'}</span>
            </button>

            <button type="button" className={`${styles.iconBtn} ${styles.desktopOnly}`} onClick={quickToggleScheme}
              aria-label={resolvedScheme === 'dark'
                ? (english ? 'Switch to light mode' : '切换到浅色模式')
                : (english ? 'Switch to dark mode' : '切换到深色模式')}
              title={resolvedScheme === 'dark'
                ? (english ? 'Switch to light mode' : '切换到浅色模式')
                : (english ? 'Switch to dark mode' : '切换到深色模式')}>
              <WorkbenchIcon name={resolvedScheme === 'dark' ? 'sun' : 'moon'} size={14} />
            </button>

            <Link href="/" locale={english ? 'zh' : 'en'} className={`${styles.langLink} ${styles.desktopOnly}`}
              aria-label={english ? '切换到中文' : 'Switch to English'}>
              {english ? '中' : 'EN'}
            </Link>

            <details ref={appearanceRef} className={styles.appearance}>
              <summary className={`${styles.iconBtn} ${styles.desktopOnly}`} aria-label={english ? 'Change website theme' : '切换网站主题'}
                title={english ? 'Change website theme' : '切换网站主题'}>
                <WorkbenchIcon name="palette" size={14} />
              </summary>
              <div className={styles.appearancePanel}>
                <ThemeSwitcher compact headingId="study-home-theme-heading" />
              </div>
            </details>

            {user ? (
              <Link href="/account" className={styles.userChip} title={memberName}>
                <span className={styles.userAvatar} aria-hidden="true">{memberInitial}</span>
                <span className={styles.userName}>{user.name || user.email}</span>
              </Link>
            ) : (
              <div className={styles.authActions}>
                <Link href="/login" className={styles.loginBtn}>{english ? 'Sign in' : '登录'}</Link>
                <Link href="/register" className={`${styles.registerBtn} ${styles.desktopOnly}`}>{english ? 'Sign up' : '注册'}</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className={styles.frame}>
        {/* 左侧悬浮玻璃竖栏 */}
        <aside className={styles.rail} aria-label={english ? 'Workbench navigation' : '工作台导航'}>
          <div className={styles.railTop}>
            <button type="button" className={styles.railLogo} onClick={() => jumpTo('overview')}
              aria-label={english ? 'Back to top' : '回到顶部'}>
              <SculptIcon name="cap" size={19} />
            </button>
            <nav className={styles.railNav} aria-label={english ? 'Workbench sections' : '工作台功能分区'}>
              {railItems.map(item => (
                <button key={item.id} type="button" className={styles.railItem}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  onClick={() => jumpTo(item.id)} title={english ? item.label.en : item.label.zh}>
                  <span className={styles.railIcon}>
                    <SculptIcon name={item.icon} size={18} />
                  </span>
                  <span className={styles.railLabel}>{english ? item.label.en : item.label.zh}</span>
                </button>
              ))}
            </nav>
          </div>
          <Link href="/study" className={styles.railCta} title={english ? 'Open my study workbench' : '打开我的学习工作台'}>
            <SculptIcon name="book" size={17} />
            <span>{english ? 'Study' : '学习'}</span>
          </Link>
        </aside>

        <main className={styles.main}>
          {/* 一屏电脑桌面：可自定义小组件堆叠 + 中央 Launchpad 主窗口 + 右侧高密度快捷入口窗口 */}
          <section className={styles.desktopStage} aria-label={english ? 'Workbench desktop' : '工作台桌面'}
            data-study-hero="true" data-entry-mode={mode}>
            <div className={styles.dashboard}>
              {showLeftColumn && (
                <div className={styles.sideCards}>
                  {visibleWidgetIds.map(id => renderWidget(id))}
                </div>
              )}

              {/* 中央主窗口：Launchpad 应用窗 */}
              <section className={styles.commandCard} aria-labelledby="study-home-title">
                <header className={styles.windowBar}>
                  <div className={styles.windowDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                  </div>
                  <div className={styles.windowTitle}>
                    <h1 id="study-home-title">{english ? 'Study Workbench' : '学习工作台'}</h1>
                    <span>~/desktop/{learner ? 'learner' : 'creator'}</span>
                  </div>
                  <div className={styles.modeTabs} role="group" aria-label={english ? 'Entry mode' : '入口模式'}>
                    <button type="button" aria-pressed={learner}
                      aria-label={english ? 'Switch to learner entry' : '切换到学习者入口'}
                      onClick={() => setMode('learner')}>{english ? 'Learner' : '学习者'}</button>
                    <button type="button" aria-pressed={!learner}
                      aria-label={english ? 'Switch to creator entry' : '切换到创作者入口'}
                      onClick={() => setMode('creator')}>{english ? 'Creator' : '创作者'}</button>
                  </div>
                </header>

                <div className={styles.windowScreen}>
                  <div className={styles.screenMeta}>
                    <div>
                      <p className={styles.commandKicker}>{english ? 'WORKSPACE' : '学习桌面'}</p>
                      <h2 id="workbench-core-title">{english ? 'Core entries' : '核心入口'}</h2>
                    </div>
                    <span className={styles.screenHint}>
                      {english
                        ? `${visibleCoreEntries.length} apps · ${prefs.coreLayout === 'bento' ? 'Bento' : prefs.coreLayout === 'grid' ? 'Grid' : 'List'}`
                        : `${visibleCoreEntries.length} 个应用 · ${prefs.coreLayout === 'bento' ? '错落 Bento' : prefs.coreLayout === 'grid' ? '等宽网格' : '双列清单'}`}
                    </span>
                  </div>

                  <ul
                    className={styles.coreGrid}
                    data-core-layout={prefs.coreLayout}
                    aria-label={english ? 'Core workbench entries' : '工作台核心入口'}
                  >
                    {visibleCoreEntries.map(entry => {
                      const label = english ? entry.en : entry.zh;
                      const sub = english ? entry.enSub : entry.zhSub;
                      const variant = prefs.coreLayout === 'bento' ? getCoreCardVariant(entry.id) : prefs.coreLayout;
                      const iconSize = variant === 'hero' ? 40 : variant === 'standard' ? 32 : 24;
                      return (
                        <li key={entry.id} className={styles.coreCell} data-card-variant={variant}>
                          <Link href={entry.href} className={styles.coreNode} data-core-entry={entry.id}
                            data-card-variant={variant}
                            style={{ '--node': entry.accent } as CSSProperties} title={label}>
                            <span className={styles.coreDisc}><CoreAppArtwork id={entry.id} size={iconSize} /></span>
                            <span className={styles.coreCopy}>
                              <span className={styles.coreLabel}>{label}</span>
                              {prefs.showCoreSubtitles && <span className={styles.coreSub}>{sub}</span>}
                            </span>
                            <span className={styles.coreArrow} aria-hidden="true">
                              <WorkbenchIcon name="arrow" size={12} />
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <button type="button" className={styles.paletteBtn} onClick={openSearch}
                    aria-label={english ? 'Open command search' : '打开工作台搜索'}>
                    <WorkbenchIcon name="search" size={14} />
                    <span>{english ? 'Spotlight search tools, docs and posts…' : 'Spotlight 搜索全站功能、文档与产品…'}</span>
                    <kbd>⌘K</kbd>
                  </button>

                  <div className={styles.shortcutStrip}>
                    <span className={styles.shortcutLabel}>{english ? 'Spaces' : '常用空间'}</span>
                    <div className={styles.shortcutRow}>
                      {workspaceShortcuts.map(item => (
                        <Link key={item.id} href={item.href} className={styles.shortcutTile}
                          style={{ '--sc': item.tone } as CSSProperties}>
                          <span className={styles.shortcutIcon}><SculptIcon name={item.icon} size={14} /></span>
                          <span>{english ? item.en : item.zh}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <footer className={styles.windowStatus}>
                  <span><i className={styles.statusDot} aria-hidden="true" />{english ? 'Synced with site nav' : '已与站点导航同步'}</span>
                  <span>{totalLinks} {english ? 'entries' : '个入口'} · ⌘K</span>
                </footer>
              </section>

              {/* 右侧高密度窗口：快捷入口 */}
              <section className={styles.quickPanel} aria-labelledby="workbench-quick-title">
                <header className={styles.windowBar}>
                  <div className={styles.windowDots} aria-hidden="true">
                    <span className={styles.dotRed} />
                    <span className={styles.dotYellow} />
                    <span className={styles.dotGreen} />
                  </div>
                  <div className={styles.windowTitle}>
                    <h2 id="workbench-quick-title">{english ? 'Quick access' : '快捷入口'}</h2>
                    <span className={styles.countPill}>{visibleQuickActions.length}</span>
                  </div>
                  <button type="button" className={styles.panelMore} onClick={scrollToDirectory}>
                    <span>{english ? 'All' : '全部功能'}</span>
                    <WorkbenchIcon name="arrow" size={12} />
                  </button>
                </header>

                <div className={styles.quickList}>
                  {visibleQuickActions.map(action => {
                    const isPinned = prefs.pinnedQuick.includes(action.id);
                    return (
                      <Link key={action.id} href={action.href} className={styles.quickRow}
                        data-quick-action={action.id} data-tone={action.tone}
                        data-pinned={isPinned ? 'true' : undefined}>
                        <span className={styles.quickRowIcon}><SculptIcon name={action.icon} size={17} /></span>
                        <span className={styles.quickRowCopy}>
                          <span className={styles.quickTitleLine}>
                            <strong>{english ? action.en : action.zh}</strong>
                            <span className={styles.quickTag}>{english ? action.enTag : action.zhTag}</span>
                            {isPinned && <span className={styles.pinTag}>{english ? 'Pinned' : '置顶'}</span>}
                          </span>
                          <small>{english ? action.enDesc : action.zhDesc}</small>
                        </span>
                        <span className={styles.enterBtn}>{english ? 'Open' : '进入'}</span>
                      </Link>
                    );
                  })}
                  {visibleQuickActions.length === 0 && (
                    <button type="button" className={styles.emptyRestoreBtn} onClick={event => openCustomize(event.currentTarget)}>
                      {english ? 'No quick actions visible — open Customize to restore' : '已隐藏全部快捷入口 · 点击打开自定义面板恢复'}
                    </button>
                  )}
                </div>

                <footer className={styles.quickFooter}>
                  <Link href={primary.href} className={styles.primaryBtn}>
                    <span>{primary.label}</span>
                    <WorkbenchIcon name="arrow" size={13} />
                  </Link>
                  <Link href={secondary.href} className={styles.secondaryBtn}>{secondary.label}</Link>
                </footer>
              </section>
            </div>

            {/* 底部悬浮 macOS Liquid Glass Dock */}
            {prefs.showDock && (
              <nav className={styles.desktopDock} aria-label={english ? 'Quick app dock' : '桌面应用 Dock'}>
                <div className={styles.dockInner}>
                  {dockCoreEntries.map((entry, idx) => (
                    <Link key={entry.id} href={entry.href} className={styles.dockItem}
                      data-dock-entry={entry.id}
                      style={{ '--node': entry.accent } as CSSProperties}
                      title={english ? entry.en : entry.zh}
                      aria-label={english ? entry.en : entry.zh}>
                      <span className={styles.dockIcon}>
                        <CoreAppArtwork id={entry.id} size={28} />
                      </span>
                      {idx === 0 && <span className={styles.dockDot} aria-hidden="true" />}
                    </Link>
                  ))}
                  <span className={styles.dockDivider} aria-hidden="true" />
                  <button type="button" className={styles.dockAction} onClick={scrollToDirectory}
                    title={english ? 'All features directory' : '全站功能目录'}
                    aria-label={english ? 'All features directory' : '全站功能目录'}>
                    <WorkbenchIcon name="grid" size={17} />
                  </button>
                  <button type="button" className={styles.dockAction} onClick={openSearch}
                    title={english ? 'Spotlight search' : '搜索全站'}
                    aria-label={english ? 'Spotlight search' : '搜索全站'}>
                    <WorkbenchIcon name="search" size={16} />
                  </button>
                  <button type="button" className={styles.dockAction} onClick={event => openCustomize(event.currentTarget)}
                    title={english ? 'Customize desktop' : '编辑桌面'}
                    aria-label={english ? 'Customize desktop' : '编辑桌面'}>
                    <WorkbenchIcon name="sliders" size={16} />
                  </button>
                </div>
              </nav>
            )}
          </section>

          {/* 下方高密度全站功能目录（约 60 个入口） */}
          <section id="workbench-directory" className={styles.directory} aria-labelledby="workbench-directory-title">
            <header className={styles.directoryHead}>
              <div>
                <p className={styles.sectionKicker}>FULL DIRECTORY</p>
                <h2 id="workbench-directory-title">{english ? 'All features' : '全站功能'}</h2>
                <p>
                  {english
                    ? `Every page across the site, grouped by section — ${totalLinks} entries synced with navigation.`
                    : `按站点导航汇总，覆盖全站 ${totalLinks} 个入口，紧凑排布便于快速检索。`}
                </p>
              </div>
              <span className={styles.directoryCount}>
                {totalLinks}
                <small>{english ? 'entries' : '个入口'}</small>
              </span>
            </header>

            <div className={styles.groupStack}>
              {groups.map((group, groupIndex) => {
                const label = english ? group.label.en : group.label.zh;
                const description = english ? group.description.en : group.description.zh;
                const overviewLabel = english ? group.overview.label.en : group.overview.label.zh;
                return (
                  <section key={group.id} id={`workbench-group-${group.id}`} className={styles.groupCard}
                    data-group-id={group.id} aria-labelledby={`workbench-group-${group.id}-title`}>
                    <div className={styles.groupHead}>
                      <span className={styles.groupIndex} aria-hidden="true">{String(groupIndex + 1).padStart(2, '0')}</span>
                      <span className={styles.groupIcon} aria-hidden="true">
                        <SculptIcon name={GROUP_ICONS[group.id] ?? 'layers'} size={17} />
                      </span>
                      <div className={styles.groupCopy}>
                        <h3 id={`workbench-group-${group.id}-title`}>{label}</h3>
                        <p>{description}</p>
                      </div>
                      <Link href={group.overview.href} className={styles.groupOverviewLink}>
                        <span>{overviewLabel}</span>
                        <WorkbenchIcon name="arrow" size={12} />
                      </Link>
                    </div>
                    <div className={styles.groupSections}>
                      {group.sections.map(section => (
                        <section key={section.id} className={styles.groupSection}
                          aria-labelledby={`workbench-${group.id}-${section.id}`}>
                          <h4 id={`workbench-${group.id}-${section.id}`} className={styles.sectionTitle}>
                            <span>{english ? section.label.en : section.label.zh}</span>
                            <i aria-hidden="true" />
                            <span>{section.links.length}</span>
                          </h4>
                          <div className={styles.linkGrid}>
                            {section.links.map(link => (
                              <Link key={link.id} href={link.href} className={styles.linkTile}>
                                <strong>{english ? link.label.en : link.label.zh}</strong>
                                {link.description && <small>{english ? link.description.en : link.description.zh}</small>}
                                <span className={styles.linkArrow} aria-hidden="true">
                                  <WorkbenchIcon name="arrow" size={12} />
                                </span>
                              </Link>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      <footer className={styles.footer}>
        <span>
          {english
            ? 'Meteor Store · Study Workbench · Liquid Glass Desktop'
            : 'Meteor Store · 学习工作台 · Liquid Glass 桌面工作台'}
        </span>
        <span className={styles.footerLinks}>
          <Link href="/docs">{english ? 'Help center' : '帮助中心'}</Link>
          <Link href="/feedback">{english ? 'Feedback' : '问题反馈'}</Link>
          <Link href="/story">{english ? 'Our story' : '小站故事'}</Link>
        </span>
      </footer>

      <DesktopCustomizeSheet
        open={customizeOpen}
        english={english}
        prefs={prefs}
        coreEntries={CORE_ENTRIES}
        quickActions={allQuickActions}
        onClose={closeCustomize}
        onUpdate={updatePrefs}
        onReset={handleResetPrefs}
      />
    </div>
  );
}
