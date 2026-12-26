'use client';

import ProductLogo from './ProductLogo';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
  getIndex,
  getHighlightRanges,
  getBreadcrumb,
  tryQuickMath,
  parseSearchQuery,
  MAX_SEARCH_QUERY_LENGTH,
  type SearchGroup,
  type SearchEntry,
  type QuickMathResult,
} from '@/lib/search-index';
import type { Locale } from '@/i18n/routing';
import { SITE_URL } from '@/lib/constants';
import { DEFAULT_SITE_THEME } from '@/lib/appearance';
import { useSearchShortcut } from '@/lib/use-search-shortcut';
import { isFullscreenExperiencePath } from '@/lib/fullscreen-experience';
import { useOptionalSiteTheme } from './theme/ThemeProvider';
import {
  SPOTLIGHT_HISTORY_KEY,
  SPOTLIGHT_RECENT_KEY,
  ensureSpotlightHistoryPrivacy,
} from '@/lib/spotlight-storage';

// ── 常量 ──────────────────────────────────────────────

const GROUP_ORDER: SearchGroup[] = ['产品', '页面', '音乐', '帮助', '博客', '学习资料', '影视', '每日一新', '硕士申请', '竞赛规划', '机会库', '彩蛋'];

const GROUP_LABEL_KEY: Record<SearchGroup, string> = {
  '产品': 'groupProduct',
  '页面': 'groupPage',
  '帮助': 'groupHelp',
  '博客': 'groupBlog',
  '音乐': 'groupMusic',
  '彩蛋': 'groupEasterEgg',
  '每日一新': 'groupDaily',
  '硕士申请': 'groupMasters',
  '竞赛规划': 'groupCompetitions',
  '机会库': 'groupOpportunities',
  '学习资料': 'groupStudy',
  '影视': 'groupTv',
};

const RECENT_KEY = SPOTLIGHT_RECENT_KEY;
const HISTORY_KEY = SPOTLIGHT_HISTORY_KEY;
const MAX_RECENT = 5;
const MAX_HISTORY = 8;
const DEBOUNCE_MS = 200;
const INITIAL_LIMIT = 8;
const LOAD_MORE_STEP = 16;
/** API 单次最多 120 条；一次取回，前端“显示更多”才不会被 40 条上限截断。 */
const API_LIMIT = 120;

const FILTER_PREFIX: Partial<Record<SearchGroup, string>> = {
  '产品': '@',
  '页面': 'page:',
  '音乐': 'music:',
  '帮助': 'help:',
  '博客': 'blog:',
  '每日一新': 'daily:',
  '硕士申请': 'masters:',
  '竞赛规划': 'competition:',
  '机会库': 'opportunity:',
  '学习资料': 'study:',
  '影视': 'tv:',
};

const POPULAR_IDS = [
  'page-products', 'page-docs', 'page-blog', 'page-student', 'page-open-source',
];

// ── localStorage ──────────────────────────────────────

function getRecentIds(): string[] {
  ensureSpotlightHistoryPrivacy();
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
}
function saveRecentId(id: string) {
  try {
    const ids = getRecentIds().filter(r => r !== id);
    ids.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(ids.slice(0, MAX_RECENT)));
  } catch { /* noop */ }
}
function removeAllRecent() {
  try { localStorage.removeItem(RECENT_KEY); } catch { /* noop */ }
}
function getSearchHistory(): string[] {
  ensureSpotlightHistoryPrivacy();
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; }
}
function saveSearchHistory(query: string) {
  try {
    const q = query.trim();
    if (!q) return;
    const history = getSearchHistory().filter(h => h !== q);
    history.unshift(q);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
  } catch { /* noop */ }
}
function removeSearchHistory(query: string) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(getSearchHistory().filter(h => h !== query)));
  } catch { /* noop */ }
}

// ── 辅助组件 ──────────────────────────────────────────

function HighlightedText({ text, query, className }: {
  text: string; query: string; className?: string;
}) {
  const ranges = useMemo(() => getHighlightRanges(text, query), [text, query]);
  if (ranges.length === 0) return <span className={className}>{text}</span>;
  const chars = Array.from(text);
  const parts: React.ReactNode[] = [];
  let prev = 0;
  for (const { start, end } of ranges) {
    if (start > prev) parts.push(chars.slice(prev, start).join(''));
    parts.push(<mark key={start} className="bg-purple-400/25 text-inherit rounded-sm">{chars.slice(start, end).join('')}</mark>);
    prev = end;
  }
  if (prev < chars.length) parts.push(chars.slice(prev).join(''));
  return <span className={className}>{parts}</span>;
}

function SkeletonRow({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-3 px-5 py-2.5" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="w-4 h-4 rounded bg-white/[0.06] animate-pulse shrink-0" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="h-3.5 rounded bg-white/[0.06] animate-pulse w-3/4" />
        <div className="h-2.5 rounded bg-white/[0.04] animate-pulse w-1/2" />
      </div>
    </div>
  );
}

function copyToClipboard(text: string): boolean {
  try { navigator.clipboard.writeText(text); return true; } catch { return false; }
}

// ── 搜索 API 结果类型 ─────────────────────────────────

interface SearchAPIResponse {
  results: SearchEntry[];
  hasFuzzy?: boolean;
}

// ── 主组件 ────────────────────────────────────────────

export default function SpotlightSearchPanel({ onClose }: { onClose: (restoreFocus?: boolean) => void }) {
  const siteTheme = useOptionalSiteTheme()?.theme ?? DEFAULT_SITE_THEME;
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations('SpotlightSearch');

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>(() => getRecentIds());
  const [searchHistory, setSearchHistory] = useState<string[]>(() => getSearchHistory());
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [hasFuzzy, setHasFuzzy] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_LIMIT);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const shortcutLabel = useSearchShortcut();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(pointer: coarse), (hover: none)');
    const update = () => setCoarsePointer(media.matches);
    update();
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    if (typeof media.addListener === 'function') {
      media.addListener(update);
      return () => media.removeListener(update);
    }
  }, []);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // 解析前缀过滤
  const parsedQuery = useMemo(() => parseSearchQuery(query), [query]);
  const hasActiveFilter = parsedQuery.groupFilter !== null;
  const displayQuery = parsedQuery.query || query.trim();

  // 快速计算
  const quickMath = useMemo(() => tryQuickMath(displayQuery), [displayQuery]);

  // ── API 搜索 ──────────────────────────────────────────
  // 渲染期调整：查询清空时重置搜索结果（React Compiler：不在 effect 里同步 setState）
  const [prevDisplayQuery, setPrevDisplayQuery] = useState(displayQuery);
  if (displayQuery !== prevDisplayQuery) {
    setPrevDisplayQuery(displayQuery);
    // 查询一变就立刻归位，不能等到 debounce 回调：那段窗口里 results 还是上一次的，
    // 播报会用新 query 说旧条数；上一次没结果时还会先闪一下"没有找到"再进入搜索中。
    setVisibleLimit(INITIAL_LIMIT);
    if (displayQuery) {
      setIsSearching(true);
    } else {
      setResults([]);
      setHasFuzzy(false);
      setIsSearching(false);
    }
  }

  useEffect(() => {
    if (!displayQuery) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const timer = setTimeout(async () => {
      try {
        const url = `/api/spotlight/search?q=${encodeURIComponent(query.trim())}&locale=${locale}&limit=${API_LIMIT}`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) { setResults([]); return; }
        const data: SearchAPIResponse = await res.json();
        const apiResults = data.results ?? [];

        // 如果用户指定了前缀，客户端二次过滤
        if (parsedQuery.groupFilter) {
          setResults(apiResults.filter(r => r.group === parsedQuery.groupFilter));
        } else {
          setResults(apiResults);
        }
        setHasFuzzy(data.hasFuzzy ?? false);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setResults([]);
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, DEBOUNCE_MS);

    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, displayQuery, locale, parsedQuery.groupFilter]);

  // 重置选中项
  const [prevQuery, setPrevQuery] = useState(query);
  if (query !== prevQuery) {
    setPrevQuery(query);
    setActiveIndex(0);
  }

  // ── 默认条目 ─────────────────────────────────────────
  const defaultEntries = useMemo(() => {
    const index = getIndex(locale);
    const recent = recentIds.map(id => index.find(e => e.id === id)).filter((e): e is SearchEntry => e != null);
    const popular = POPULAR_IDS.filter(id => !recentIds.includes(id)).map(id => index.find(e => e.id === id)).filter((e): e is SearchEntry => e != null);
    return { recent, popular };
  }, [recentIds, locale]);

  const isEmpty = query.trim() === '';
  const allDefault = useMemo(() => [...defaultEntries.recent, ...defaultEntries.popular], [defaultEntries]);
  const visibleResults = useMemo(() => {
    const visible = results.slice(0, visibleLimit);
    return GROUP_ORDER.flatMap(group => visible.filter(entry => entry.group === group));
  }, [results, visibleLimit]);
  const hasMore = results.length > visibleLimit;

  // 同一数组同时定义视觉与键盘顺序，包括历史记录和计算结果。
  const activeItems = useMemo((): Array<SearchEntry | { __math: QuickMathResult } | { __history: string }> => {
    if (isEmpty) return [...searchHistory.map(__history => ({ __history })), ...allDefault];
    return [...(quickMath ? [{ __math: quickMath }] : []), ...visibleResults];
  }, [isEmpty, searchHistory, allDefault, visibleResults, quickMath]);
  const totalItems = activeItems.length;
  if (activeIndex >= Math.max(totalItems, 1)) setActiveIndex(Math.max(totalItems - 1, 0));

  // 结果统计
  const resultStats = useMemo(() => {
    if (isEmpty || results.length === 0) return null;
    const counts: Partial<Record<SearchGroup, number>> = {};
    for (const r of results) {
      counts[r.group] = (counts[r.group] || 0) + 1;
    }
    return GROUP_ORDER.filter(g => counts[g]).map(g => `${counts[g]}`).join(' · ');
  }, [isEmpty, results]);


  // ── 光晕色调 ────────────────────────────────────────
  const glowHue = useMemo(() => {
    if (parsedQuery.groupFilter === '博客') return 30;   // 暖金
    if (parsedQuery.groupFilter === '产品') return siteTheme === 'killline' ? 86 : siteTheme === 'nebula' ? 202 : 260;
    if (parsedQuery.groupFilter === '帮助') return 200;  // 青
    if (quickMath) return 140;                           // 绿
    return siteTheme === 'killline' ? 92 : siteTheme === 'nebula' ? 202 : 270;
  }, [parsedQuery.groupFilter, quickMath, siteTheme]);

  // ── 导航 ────────────────────────────────────────────
  const close = useCallback((restoreFocus = true) => {
    if (closeTimerRef.current) return;
    setIsClosing(true);
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180;
    closeTimerRef.current = setTimeout(() => onClose(restoreFocus), delay);
  }, [onClose]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  const navigate = useCallback((entry: SearchEntry, newTab = false) => {
    // TV 片名不能落到共享设备的历史/最近记录里；只要本次结果包含影视组，
    // 连公共结果也不写，避免 query 本身泄漏片名。
    const touchesTv = entry.group === '影视' || results.some(result => result.group === '影视');
    if (!touchesTv) {
      saveRecentId(entry.id);
      if (query.trim()) saveSearchHistory(query);
    }
    if (newTab || isFullscreenExperiencePath(entry.href)) {
      close();
      window.open(`/${locale}${entry.href}`, '_blank', 'noopener,noreferrer');
      return;
    }
    close(false);
    router.push(entry.href);
  }, [close, router, query, locale, results]);

  const handleClearRecent = useCallback((e: React.MouseEvent) => {
    e.stopPropagation(); removeAllRecent(); setRecentIds([]);
  }, []);

  // ── 焦点陷阱 ────────────────────────────────────────
  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'input, button, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };

    document.addEventListener('keydown', handleTab);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', handleTab);
    };
  }, []);

  // 结果变化播报
  useEffect(() => {
    if (!isEmpty && !isSearching && results.length > 0) {
      // aria-live 由下方标记处理
    }
  }, [isEmpty, isSearching, results.length]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, visibleResults, isEmpty]);

  const activeItem = activeItems[activeIndex];

  // ── 键盘 ────────────────────────────────────────────
  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    const { key, metaKey, ctrlKey } = e;
    if (key !== 'Escape' && e.target !== inputRef.current) return;

    // ⌘Delete / ⌘Backspace → 清空输入
    if ((metaKey || ctrlKey) && (key === 'Backspace' || key === 'Delete')) {
      e.preventDefault();
      setQuery('');
      inputRef.current?.focus();
      return;
    }

    // ⌘C 复制链接
    if ((metaKey || ctrlKey) && key.toLowerCase() === 'c') {
      if (activeItem && 'href' in activeItem) {
        e.preventDefault();
        copyToClipboard(window.location.origin + `/${locale}${activeItem.href}`);
        setCopiedId(activeItem.id);
        setTimeout(() => setCopiedId(null), 1500);
      }
      return;
    }

    switch (key) {
      case 'Escape':
        e.preventDefault(); close(); break;
      case 'ArrowDown':
        e.preventDefault(); setActiveIndex(i => Math.min(i + 1, Math.max(totalItems - 1, 0))); break;
      case 'ArrowUp':
        e.preventDefault(); setActiveIndex(i => Math.max(i - 1, 0)); break;
      case 'Enter': {
        e.preventDefault();
        if (!activeItem) break;
        if ('__history' in activeItem) {
          setQuery(activeItem.__history);
          return;
        }
        if (metaKey || ctrlKey) {
          if ('href' in activeItem) navigate(activeItem as SearchEntry, true);
          return;
        }
        if ('__math' in activeItem) {
          const math = (activeItem as unknown as { __math: QuickMathResult }).__math;
          copyToClipboard(math.result);
          setCopiedId('__math');
          setTimeout(() => setCopiedId(null), 1500);
          return;
        }
        navigate(activeItem as SearchEntry);
        break;
      }
      case 'PageDown':
        e.preventDefault();
        if (!isEmpty && activeItem && 'group' in activeItem) {
          const g = (activeItem as SearchEntry).group;
          for (let i = activeIndex + 1; i < totalItems; i++) {
            const item = activeItems[i] as SearchEntry;
            if (item.group !== g) { setActiveIndex(i); break; }
          }
        }
        break;
      case 'PageUp':
        e.preventDefault();
        if (!isEmpty && activeItem && 'group' in activeItem) {
          const g = (activeItem as SearchEntry).group;
          for (let i = activeIndex - 1; i >= 0; i--) {
            const item = activeItems[i] as SearchEntry;
            if (item.group !== g) { setActiveIndex(i); break; }
          }
        }
        break;
      case 'Tab':
        break;
    }
  };

  // ── 渲染条目 ────────────────────────────────────────
  const renderItem = (entryLike: SearchEntry | { __math: QuickMathResult }, globalIdx: number) => {
    if ('__math' in entryLike) {
      const math = (entryLike as unknown as { __math: QuickMathResult }).__math;
      const active = globalIdx === activeIndex;
      return (
        <div key="__math" data-index={globalIdx} role="option" aria-selected={active}
          onMouseEnter={() => setActiveIndex(globalIdx)}
          className={`w-full flex items-center justify-between gap-4 px-5 py-2.5 ${active ? 'bg-purple-500/20' : ''}`}>
          <span className="min-w-0 flex items-center gap-3">
            
            <span>
              <span className="text-sm text-white/60 font-mono">{math.expression} = </span>
              <span className="text-sm text-white font-mono font-semibold">{math.result}</span>
            </span>
          </span>
          <span className="shrink-0 text-[10px] text-white/60">{copiedId === '__math' ? t('copied') : t('copyResult')}</span>
        </div>
      );
    }

    const entry = entryLike as SearchEntry;
    const active = globalIdx === activeIndex;
    const breadcrumb = isFullscreenExperiencePath(entry.href) ? null : getBreadcrumb(entry, locale);

    return (
      <button key={entry.id} data-index={globalIdx} role="option" aria-selected={active}
        onClick={() => navigate(entry)} onMouseEnter={() => setActiveIndex(globalIdx)}
        style={{ animationDelay: `${globalIdx * 30}ms` }}
        className={`w-full flex items-center justify-between gap-4 px-5 py-2.5 text-left
          transition-colors duration-150 ease-out motion-reduce:transition-none
          ${active ? 'bg-purple-500/20 border-l-2 border-purple-400 pl-[18px]' : 'border-l-2 border-transparent hover:bg-white/[0.04]'}
          ${!isEmpty ? 'animate-search-result-in' : ''}`}>
        <span className="min-w-0 flex items-center gap-3">
          <ProductLogo src={entry.logo} size={24} />
          <span className="min-w-0">
            <span className="flex items-center gap-1.5">
              {isEmpty ? (
                <span className={`block text-sm truncate ${active ? 'text-white' : 'text-white/80'}`}>{entry.title}</span>
              ) : (
                <HighlightedText text={entry.title} query={displayQuery}
                  className={`block text-sm truncate ${active ? 'text-white' : 'text-white/80'}`} />
              )}
            </span>
            {breadcrumb && breadcrumb.label && (
              <span className="text-[10px] text-white/60 truncate">{breadcrumb.label} › {entry.title}</span>
            )}
            {entry.subtitle && !breadcrumb?.label && (
              isEmpty ? (
                <span className="block text-xs text-white/60 truncate">{entry.subtitle}</span>
              ) : (
                <HighlightedText text={entry.subtitle} query={displayQuery}
                  className="block text-xs text-white/60 truncate" />
              )
            )}
          </span>
        </span>
        <span className="shrink-0 flex items-center gap-1.5">
          {copiedId === entry.id && <span className="text-[10px] text-green-300/80">{t('copied')}</span>}
          {active && !coarsePointer && <span className="text-[10px] text-purple-300/80 font-mono" aria-hidden="true">↵</span>}
        </span>
      </button>
    );
  };

  // ── 页脚 ────────────────────────────────────────────
  const footerHint = useMemo(() => {
    if (coarsePointer) return isSearching ? t('searching') : t('hintTouch');
    if (isEmpty) return t('hint', { shortcut: shortcutLabel });
    if (isSearching) return t('searching');
    if (activeItem && 'href' in activeItem)
      return t('resultHint', { filterHint: hasActiveFilter ? '' : t('filterHint') });
    if (activeItem && '__math' in activeItem) return t('mathHint');
    return t('closeHint');
  }, [isEmpty, isSearching, activeItem, hasActiveFilter, coarsePointer, shortcutLabel, t]);

  const groupLabel = (group: SearchGroup) => t(GROUP_LABEL_KEY[group]);
  const handleMaskClick = useCallback(() => close(), [close]);

  return (
    <div
      ref={panelRef}
      className={`fixed inset-0 z-[100] flex items-start justify-center pt-[18vh] px-4
        ${isClosing ? 'animate-spotlight-out' : 'animate-spotlight-in'}`}
      role="dialog" aria-modal="true" aria-label={t('dialogAriaLabel')}
      onKeyDown={onPanelKeyDown}
    >
      {/* 遮罩 */}
      <div
        className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] ${isClosing ? 'animate-spotlight-fade-out' : 'animate-spotlight-fade'}`}
        data-transparency-surface="overlay"
        onClick={handleMaskClick} aria-hidden="true"
      />

      {/* 环境光晕 */}
      {!isEmpty && (
        <div
          className="absolute top-[16vh] left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none transition-colors duration-500"
          style={{
            background: `radial-gradient(ellipse at center, hsla(${glowHue}, 60%, 50%, 0.08) 0%, transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* 玻璃面板 */}
      <div
        className={`glass-lg relative w-full max-w-xl rounded-2xl overflow-hidden ${isClosing ? 'animate-spotlight-panel-out' : 'animate-spotlight-panel-in'}`}
        style={{ backgroundColor: 'var(--site-modal-bg)' }}
      >
        {/* 输入行 */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
          <svg
            className={`w-5 h-5 shrink-0 transition-colors duration-200 ${isSearching ? 'text-purple-400 animate-spin' : 'text-white/60'}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
          </svg>
          {/* 过滤器标记 */}
          {hasActiveFilter && (
            <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">
              {parsedQuery.groupFilter ? FILTER_PREFIX[parsedQuery.groupFilter] ?? '' : ''}
            </span>
          )}
          <input
            ref={inputRef}
            type="text" value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={hasActiveFilter
              ? t('filteredPlaceholder', { group: groupLabel(parsedQuery.groupFilter!) })
              : t('placeholder')}
            aria-label={t('inputAriaLabel')}
            autoComplete="off" spellCheck={false} maxLength={MAX_SEARCH_QUERY_LENGTH}
            className="min-w-0 flex-1 bg-transparent outline-none text-white text-base placeholder:text-white/60 caret-purple-400"
          />
          {!coarsePointer && <kbd className="hidden sm:block text-[10px] text-white/60 border border-white/15 rounded px-1.5 py-0.5 font-mono">ESC</kbd>}
        </div>

        {/* 结果区 */}
        <div ref={listRef} className="max-h-[46vh] overflow-y-auto overscroll-contain py-2"
          role="listbox" aria-label={t('resultsAriaLabel')}
        >
          {/* 屏幕阅读器播报 */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {!isEmpty && !isSearching && results.length > 0
              ? t('resultCount', { count: results.length })
              : !isEmpty && !isSearching && results.length === 0
                ? t('noResults')
                : ''}
          </div>

          {isEmpty ? (
            <>
              {searchHistory.length > 0 && (
                <div>
                  <div className="flex items-center justify-between px-5 pt-3 pb-1.5">
                    <p className="text-[11px] text-white/60 uppercase tracking-widest">{t('historyLabel')}</p>
                    <button type="button"
                      onClick={() => { setSearchHistory([]); localStorage.removeItem(HISTORY_KEY); }}
                      className="text-[11px] text-white/60 hover:text-white/80 transition-colors">{t('clear')}</button>
                  </div>
                  {searchHistory.map((h, i) => (
                    <div key={h} data-index={i} role="option" aria-selected={i === activeIndex}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={`w-full flex items-center justify-between gap-4 px-5 py-2 text-left transition-colors ${i === activeIndex ? 'bg-purple-500/20' : 'hover:bg-white/[0.04]'}`}>
                      <button type="button" onClick={() => { setQuery(h); inputRef.current?.focus(); }}
                        className="min-w-0 flex-1 text-left text-sm text-white/60 truncate">{h}</button>
                      <button onClick={(e) => { e.stopPropagation(); removeSearchHistory(h); setSearchHistory(getSearchHistory()); }}
                        className="text-[10px] text-white/60 hover:text-white/80 transition-colors shrink-0" aria-label={t('removeHistory', { query: h })}>✕</button>
                    </div>
                  ))}
                </div>
              )}
              {defaultEntries.recent.length > 0 && (
                <div>
                  <div className="flex items-center justify-between px-5 pt-3 pb-1.5">
                    <p className="text-[11px] text-white/60 uppercase tracking-widest">{t('recentLabel')}</p>
                    <button type="button" onClick={handleClearRecent}
                      className="text-[11px] text-white/60 hover:text-white/80 transition-colors">{t('clear')}</button>
                  </div>
                  {defaultEntries.recent.map(entry => renderItem(entry, searchHistory.length + allDefault.indexOf(entry)))}
                </div>
              )}
              <div>
                <p className="px-5 pt-3 pb-1.5 text-[11px] text-white/60 uppercase tracking-widest">{t('popularLabel')}</p>
                {defaultEntries.popular.map(entry => renderItem(entry, searchHistory.length + allDefault.indexOf(entry)))}
              </div>
            </>
          ) : isSearching && visibleResults.length === 0 && !quickMath ? (
            <div>{Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} index={i} />)}</div>
          ) : !isSearching && activeItems.length === 0 ? (
            <div className="px-5 py-6 space-y-3">
              <p className="text-sm text-white/60 text-center">
                {t('empty')}{' '}
                <button className="text-purple-300 hover:text-purple-200 underline underline-offset-2"
                  onClick={() => { close(false); router.push('/products'); }}>{t('browseProducts')}</button>
              </p>
              <div className="flex justify-center gap-2">
                <button className="text-xs text-white/60 hover:text-white/80 transition-colors underline underline-offset-2"
                  onClick={() => { close(false); router.push('/feedback'); }}>{t('feedback')}</button>
                <span className="text-white/60" aria-hidden="true">·</span>
                <button className="text-xs text-white/60 hover:text-white/80 transition-colors underline underline-offset-2"
                  onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(displayQuery + ' site:' + new URL(SITE_URL).hostname)}`, '_blank')}>
                  {t('webSearch')}</button>
              </div>
            </div>
          ) : (
            <>
              {/* "你是想搜…？"模糊提示 */}
              {hasFuzzy && !isSearching && (
                <div className="px-5 py-1.5 text-[11px] text-amber-200">
                  {t('fuzzyHint')}
                </div>
              )}

              {/* 过滤指示 */}
              {hasActiveFilter && !isSearching && (
                <div className="px-5 py-1.5 text-[11px] text-purple-200 flex items-center gap-1">
                  {t('filteredCount', { group: groupLabel(parsedQuery.groupFilter!), count: results.length })}
                  <button className="underline underline-offset-2 hover:text-purple-200 ml-1"
                    onClick={() => setQuery(displayQuery)}>{t('clearFilter')}</button>
                </div>
              )}

              {quickMath && renderItem({ __math: quickMath }, 0)}
              {GROUP_ORDER.map(group => {
                const groupResults = visibleResults.filter(r => r.group === group);
                if (groupResults.length === 0) return null;
                return (
                  <div key={group}>
                    <p className="px-5 pt-3 pb-1.5 text-[11px] text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                      <span aria-hidden="true">{''}</span> {groupLabel(group)}
                    </p>
                    {groupResults.map(entry =>
                      renderItem(entry, (quickMath ? 1 : 0) + visibleResults.indexOf(entry)))}
                  </div>
                );
              })}

            </>
          )}
        </div>

        {/* 更多结果放在滚动区外：手机上列表只露出前几条时，入口不会被裁掉。 */}
        {!isEmpty && hasMore && (
          <button onClick={() => setVisibleLimit(prev => Math.min(prev + LOAD_MORE_STEP, results.length))}
            className="w-full px-5 py-2.5 text-center text-xs text-white/60 hover:text-white/80 transition-colors border-t border-white/[0.06]">
            {t('showMore', { count: results.length })}
          </button>
        )}

        {/* 页脚 */}
        <div className="px-5 py-2 border-t border-white/[0.06] text-[10px] text-white/60 text-center font-mono flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="text-white/60">{resultStats}</span>
          <span>{footerHint}</span>
        </div>
      </div>
    </div>
  );
}
