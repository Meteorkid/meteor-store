'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from '@/i18n/navigation';
import SearchField from '@/components/app/SearchField';
import type { IeltsTask } from '@/lib/ielts/types';
import { categoryLabel, ieltsCopy, topicLabel, type IeltsLocale } from './ielts-text';
import { clearIeltsLastRead, getIeltsLastReadSnapshot, parseIeltsLastRead, subscribeIeltsLastRead } from './last-read';
import { getIeltsMarkedSnapshot, parseIeltsMarkedSnapshot, subscribeIeltsMarked } from './marks';

/**
 * 对照库列表：搜索标题、题干和主题，按题型和主题筛选。
 *
 * 全量摘要参与筛选，卡片分批展示，避免后面的内容搜不到或一次挂载过多卡片。
 */

const PAGE_SIZE = 24;

export interface IeltsLibraryItem {
  slug: string;
  task: IeltsTask;
  category: string;
  topic: string;
  title: string;
  prompt: string;
  lowWords: number;
  highWords: number;
  upgrades: number;
  studied: boolean;
  bookmarked: boolean;
}

interface Props {
  locale: IeltsLocale;
  items: IeltsLibraryItem[];
  /** 未登录提示：并进计数行，省掉手机上一整行 */
  loginHint?: string;
}

export default function IeltsLibrary({ locale, items, loginHint }: Props) {
  const copy = ieltsCopy(locale);
  const [task, setTask] = useState<'all' | IeltsTask>('all');
  const [topic, setTopic] = useState<'all' | string>('all');
  const [query, setQuery] = useState('');
  const [onlyMarked, setOnlyMarked] = useState(false);
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  // 上次读到哪一对只存在本机；用外部存储快照读取，服务端渲染拿空串（不会水合不一致）
  const lastReadRaw = useSyncExternalStore(subscribeIeltsLastRead, getIeltsLastReadSnapshot, () => '');

  const resume = useMemo(() => parseIeltsLastRead(lastReadRaw), [lastReadRaw]);
  // 句对标记也只在各篇自己的 key 里；聚合成「slug=数量」快照喂给筛选和卡片徽标
  const markedRaw = useSyncExternalStore(subscribeIeltsMarked, getIeltsMarkedSnapshot, () => '');
  const markedCounts = useMemo(() => parseIeltsMarkedSnapshot(markedRaw), [markedRaw]);
  const markedTotal = useMemo(() => items.filter(item => markedCounts.has(item.slug)).length, [items, markedCounts]);
  const resumeItem = resume ? items.find(item => item.slug === resume.slug) : undefined;

  const tasks = useMemo(() => {
    const order: IeltsTask[] = ['task2', 'task1-academic', 'task1-general'];
    return order.filter(value => items.some(item => item.task === value));
  }, [items]);

  const topics = useMemo(() => [...new Set(items.map(item => item.topic))].sort(), [items]);

  const filtered = useMemo(() => {
    // 单行搜索框会将粘贴题干中的换行转为空格，双方使用同一空白规则。
    const search = query.trim().toLowerCase().replace(/\s+/g, ' ');
    return items.filter(item => {
      if (task !== 'all' && item.task !== task) return false;
      if (topic !== 'all' && item.topic !== topic) return false;
      if (onlyMarked && !markedCounts.has(item.slug)) return false;
      const text = `${item.title} ${item.prompt} ${item.topic} ${topicLabel(locale, item.topic)}`;
      return !search || text.toLowerCase().replace(/\s+/g, ' ').includes(search);
    });
  }, [items, task, topic, onlyMarked, markedCounts, query, locale]);
  const visible = filtered.slice(0, shownCount);
  const hasFilter = task !== 'all' || topic !== 'all' || onlyMarked || query.trim().length > 0;
  function dismissResume() {
    clearIeltsLastRead();
  }

  const clearFilters = () => {
    setTask('all');
    setTopic('all');
    setOnlyMarked(false);
    setQuery('');
    setShownCount(PAGE_SIZE);
  };

  const chipClass = (active: boolean) =>
    `min-h-11 min-w-11 shrink-0 rounded-full border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
      active ? 'border-violet-400/60 bg-violet-400/15 text-white' : 'border-white/12 text-white/60 hover:text-white/85'
    }`;

  return (
    <div>
      {/* 搜索框在壳里吸顶（globals 的 [data-app-sticky-search]），翻到中段也能直接换词 */}
      <div data-app-sticky-search className="max-w-xl">
        <label className="block">
          <span className="t-footnote hidden text-white/60 sm:block">{copy.searchLabel}</span>
          <SearchField
            className="sm:mt-2"
            value={query}
            onChange={value => { setQuery(value); setShownCount(PAGE_SIZE); }}
            placeholder={copy.searchPlaceholder}
            ariaLabel={copy.searchLabel}
            clearLabel={copy.clearSearch}
          />
        </label>
      </div>
      {/* 继续上次阅读：回到写作库先给一张「你读到哪了」的直达卡片（微信读书 / 浏览器阅读器的常见做法） */}
      {resumeItem && resume && (
        <div data-continue-reading className="mt-3 flex items-stretch rounded-2xl border border-violet-400/35 bg-violet-400/[0.09]">
          <Link
            href={`/study/ielts/${resumeItem.slug}?pair=${resume.pair}`}
            className="flex min-w-0 flex-1 items-center gap-3 px-3.5 py-3 transition-colors hover:bg-violet-400/[0.06] max-sm:min-h-11"
          >
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet-400/20 text-violet-100">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-medium tracking-wide text-violet-200/85">{copy.continueReading}</span>
              <span className="mt-0.5 block truncate text-[15px] font-semibold text-white">{resumeItem.title}</span>
              <span className="mt-0.5 block t-footnote text-white/55">{copy.continueReadingHint(Math.min(resume.pair + 1, resume.total), resume.total)}</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label={copy.dismissContinueReading}
            onClick={dismissResume}
            className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-r-2xl px-3 text-lg leading-none text-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            ×
          </button>
        </div>
      )}
      <div className="space-y-3 border-b border-white/10 pb-5 pt-1">
        <div className="flex items-center gap-2">
          <span className="t-footnote w-12 shrink-0 text-white/60">{copy.filterTask}</span>
          <div data-chip-row className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <button type="button" onClick={() => { setTask('all'); setShownCount(PAGE_SIZE); }} aria-pressed={task === 'all'} className={chipClass(task === 'all')}>
              {copy.filterAll}
            </button>
            {tasks.map(value => (
              <button key={value} type="button" onClick={() => { setTask(value); setShownCount(PAGE_SIZE); }} aria-pressed={task === value} className={chipClass(task === value)}>
                {copy.taskLabels[value]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="t-footnote w-12 shrink-0 text-white/60">{copy.filterTopic}</span>
          <div data-chip-row className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <button type="button" onClick={() => { setTopic('all'); setShownCount(PAGE_SIZE); }} aria-pressed={topic === 'all'} className={chipClass(topic === 'all')}>
              {copy.filterAll}
            </button>
            {topics.map(value => (
              <button key={value} type="button" onClick={() => { setTopic(value); setShownCount(PAGE_SIZE); }} aria-pressed={topic === value} className={chipClass(topic === value)}>
                {topicLabel(locale, value)}
              </button>
            ))}
          </div>
        </div>
        {markedTotal > 0 && (
          <div className="flex items-center gap-2" data-marked-filter>
            <span className="t-footnote w-12 shrink-0 text-white/60">{copy.filterMarked}</span>
            <div data-chip-row className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              <button type="button" onClick={() => { setOnlyMarked(false); setShownCount(PAGE_SIZE); }} aria-pressed={!onlyMarked} className={chipClass(!onlyMarked)}>
                {copy.filterAll}
              </button>
              <button type="button" onClick={() => { setOnlyMarked(true); setShownCount(PAGE_SIZE); }} aria-pressed={onlyMarked} className={chipClass(onlyMarked)}>
                <span aria-hidden="true" className="mr-1">◆</span>{copy.markedChip(markedTotal)}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p role="status" aria-live="polite" className="t-footnote text-white/60">
          {copy.searchCount(visible.length, filtered.length)}
          {loginHint && <span className="text-white/35"> · {loginHint}</span>}
        </p>
        {/* 两排胶囊逐个点回「全部」太绕，给一个一次清掉的口子 */}
        {hasFilter && (
          <button type="button" onClick={clearFilters} className="min-h-9 shrink-0 rounded-full border border-white/12 px-3 text-xs text-white/70">
            {copy.clearFilters}
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8">
          <p className="t-body text-white/60">{items.length === 0 ? copy.emptyLibrary : copy.empty}</p>
          {/* 空状态给一条出路：手机上把搜索和筛选逐项清掉要来回点三下 */}
          {items.length > 0 && hasFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 min-h-11 rounded-xl border border-white/12 bg-white/[0.06] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {copy.clearFilters}
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(item => (
            <li key={item.slug}>
              <Link
                href={`/study/ielts/${item.slug}`}
                className="glass-card flex h-full flex-col rounded-2xl border border-white/10 p-4 transition-colors hover:border-violet-400/40 max-sm:p-3.5 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[11px] text-white/70">{copy.taskLabels[item.task]}</span>
                  <span className="rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[11px] text-white/70">{categoryLabel(locale, item.category)}</span>
                  {item.studied && <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] text-emerald-200">{copy.studiedBadge}</span>}
                  {item.bookmarked && <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] text-amber-200">{copy.bookmarkedBadge}</span>}
                  {markedCounts.has(item.slug) && <span data-marked-badge className="rounded-full border border-amber-300/35 bg-amber-300/10 px-2 py-0.5 text-[11px] font-medium text-amber-100">{copy.markedPairsBadge(markedCounts.get(item.slug) ?? 0)}</span>}
                </div>
                {/* 手机上标题右侧给一个 ›，代替底部那行「打开」；桌面保持原样 */}
                <div className="mt-3 flex items-start justify-between gap-2 max-sm:mt-2.5">
                  <h3 className="t-title-4 text-white">{item.title}</h3>
                  <span aria-hidden="true" className="mt-0.5 hidden text-lg leading-none text-white/30 max-sm:block">›</span>
                </div>
                <p className="mt-2 line-clamp-3 max-sm:mt-1.5 max-sm:line-clamp-2 t-footnote text-white/55">{item.prompt}</p>
                <div className="mt-auto pt-4 max-sm:pt-3">
                  <p className="t-footnote text-white/45">
                    {copy.bandLow} {copy.words(item.lowWords)} · {copy.bandHigh} {copy.words(item.highWords)} · {copy.segments(item.upgrades)}
                  </p>
                  <p className="mt-2 hidden text-sm text-violet-300 sm:block">{copy.open} →</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {visible.length < filtered.length && (
        <>
          {/* 手机滑到底就接着挂下一批，不用瞄准一颗按钮；按钮留给键盘与被关掉 observer 的 WebView */}
          <AutoLoadMore onMore={() => setShownCount(count => Math.min(count + PAGE_SIZE, filtered.length))} />
          <div className="mt-6 flex justify-center max-sm:mt-2">
            <button
              type="button"
              onClick={() => setShownCount(count => Math.min(count + PAGE_SIZE, filtered.length))}
              className="min-h-11 rounded-full border border-violet-400/40 bg-violet-400/10 px-5 text-sm text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              {copy.loadMore(Math.min(PAGE_SIZE, filtered.length - visible.length))}
            </button>
          </div>
        </>
      )}
      {/* 列表末尾给一个明确的终点，长列表滑到最后不会怀疑「是不是还有」 */}
      {visible.length > 0 && visible.length === filtered.length && (
        <p className="mt-7 text-center t-footnote text-white/30">{copy.libraryEnd(filtered.length)}</p>
      )}
    </div>
  );
}

/**
 * 滚动接近底部时自动加载下一批（IntersectionObserver 盯一个 1px 哨兵，
 * 提前 600px 触发，视野里内容不会断档）。回调放在 ref 里，观察器只建一次，
 * 父组件每次渲染换新箭头函数也不会反复重建。
 */
function AutoLoadMore({ onMore }: { onMore: () => void }) {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const callbackRef = useRef(onMore);
  useEffect(() => { callbackRef.current = onMore; }, [onMore]);
  useEffect(() => {
    const node = nodeRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) callbackRef.current();
    }, { rootMargin: '600px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={nodeRef} aria-hidden="true" className="h-px" />;
}
