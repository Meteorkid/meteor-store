'use client';

import { useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import MusicScoreCover from './MusicScoreCover';
import {
  categoryLabel,
  musicCategories,
  type MusicCategory,
  type MusicScore,
} from '@/data/music-scores';

interface MusicCatalogProps {
  scores: MusicScore[];
  zh: boolean;
}

type StatusFilter = 'all' | 'published' | 'video-only';

export default function MusicCatalog({ scores, zh }: MusicCatalogProps) {
  const [status, setStatus] = useState<StatusFilter>('all');
  const [category, setCategory] = useState<MusicCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(
    () => ({
      all: scores.length,
      published: scores.filter((s) => s.status === 'published').length,
      videoOnly: scores.filter((s) => s.status === 'video-only').length,
    }),
    [scores],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scores.filter((score) => {
      if (status === 'published' && score.status !== 'published') return false;
      if (status === 'video-only' && score.status !== 'video-only') return false;
      if (category !== 'all' && score.category !== category) return false;
      if (!q) return true;
      const haystack = [
        score.episode,
        score.title,
        score.titleZh,
        score.composer,
        score.keySignature.zh,
        score.keySignature.en,
        categoryLabel(score.category, true),
        categoryLabel(score.category, false),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [scores, status, category, query]);

  const resetFilters = () => {
    setStatus('all');
    setCategory('all');
    setQuery('');
  };

  const statusTabs: Array<{ id: StatusFilter; label: string; count: number }> = [
    { id: 'all', label: zh ? '全部曲目' : 'All', count: counts.all },
    { id: 'published', label: zh ? '可下载谱面' : 'Downloadable', count: counts.published },
    { id: 'video-only', label: zh ? '仅视频信息' : 'Video only', count: counts.videoOnly },
  ];

  return (
    <section aria-label={zh ? '曲谱目录与筛选' : 'Score catalog and filters'} className="mt-10">
      <div className="glass-card rounded-[1.5rem] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={zh ? '按状态筛选' : 'Filter by availability'}>
            {statusTabs.map((tab) => {
              const active = status === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatus(tab.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-amber-200 text-neutral-950'
                      : 'border border-white/10 bg-white/[0.04] text-white/75 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                      active ? 'bg-black/15 text-neutral-950' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={zh ? '搜曲名、作曲家或 ep43…' : 'Search title, composer or ep43…'}
              aria-label={zh ? '搜索曲目' : 'Search scores'}
              className="h-10 w-full rounded-full border border-white/12 bg-black/40 pl-10 pr-4 text-sm text-white placeholder:text-white/45 focus:border-amber-200/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3.5">
          <span className="mr-1 text-[11px] uppercase tracking-[0.16em] text-white/45">
            {zh ? '风格' : 'Style'}
          </span>
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              category === 'all'
                ? 'border border-amber-200/45 bg-amber-200/15 text-amber-100'
                : 'border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
            }`}
          >
            {zh ? '全部风格' : 'All styles'}
          </button>
          {musicCategories.map((cat) => {
            const active = category === cat.id;
            const catCount = scores.filter((s) => s.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border border-amber-200/45 bg-amber-200/15 text-amber-100'
                    : 'border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                <span>{zh ? cat.label.zh : cat.label.en}</span>
                <span className="text-[10px] opacity-60">{catCount}</span>
              </button>
            );
          })}
          {(status !== 'all' || category !== 'all' || query.trim()) && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs text-amber-200/85 underline-offset-4 hover:text-amber-100 hover:underline"
            >
              {zh ? '重置筛选' : 'Reset'}
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between px-1">
        <p className="t-footnote text-white/60">
          {zh ? `共显示 ${filtered.length} 首曲目` : `Showing ${filtered.length} pieces`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card mt-4 flex flex-col items-center justify-center rounded-[1.75rem] px-6 py-16 text-center">
          <p className="t-title-3 text-white">{zh ? '没有找到匹配的曲目' : 'No matching scores found'}</p>
          <p className="t-footnote mt-2 max-w-md text-white/60">
            {zh ? '换个关键词或清空筛选条件试试。' : 'Try another keyword or clear your filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-amber-200 px-5 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-amber-100"
          >
            {zh ? '显示全部曲目' : 'Show all scores'}
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((score, index) => {
            const title = zh ? score.titleZh : score.title;
            const subtitle = zh
              ? score.title === score.titleZh
                ? score.composer
                : `${score.title} · ${score.composer}`
              : score.composer;
            const keyLabel = zh ? score.keySignature.zh : score.keySignature.en;
            const metaChips = [
              categoryLabel(score.category, zh),
              score.bars > 0 ? `${score.bars} ${zh ? '小节' : 'bars'}` : null,
              keyLabel !== '—' ? keyLabel : null,
              score.timeSignature !== '—' ? score.timeSignature : null,
              zh ? score.difficulty.zh : score.difficulty.en,
              score.pages ? `${score.pages} ${zh ? '页' : 'pp'}` : null,
            ].filter(Boolean) as string[];

            const actionLabel =
              score.status === 'published'
                ? zh
                  ? '查看曲谱与下载'
                  : 'View & download'
                : score.videoUrl
                  ? zh
                    ? '前往看视频'
                    : 'Watch video'
                  : zh
                    ? '仅保留曲目信息'
                    : 'Info only';

            const inner = (
              <>
                <MusicScoreCover score={score} zh={zh} priority={index < 3} />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <h3 className="t-title-3 break-words text-white">{title}</h3>
                  <p className="t-footnote mt-1 break-words text-white/60">{subtitle}</p>

                  {metaChips.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {metaChips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-white/70"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}

                  {score.status === 'video-only' && (
                    <p className="t-footnote mt-3 text-white/60">
                      {score.videoUrl
                        ? zh
                          ? '非公版曲目，仅提供演奏视频入口。'
                          : 'Not public domain — performance video only.'
                        : zh
                          ? '非公版曲目，仅列编排参数，不开放下载。'
                          : 'Not public domain — metadata only, no download.'}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span
                      className={`text-sm font-medium ${
                        score.status === 'published' || score.videoUrl
                          ? 'text-amber-200 transition-colors group-hover:text-amber-100'
                          : 'text-white/55'
                      }`}
                    >
                      {actionLabel}
                    </span>
                    {score.status === 'published' && (
                      <span className="text-[11px] text-white/55">PDF · MusicXML · MIDI</span>
                    )}
                    {score.status === 'video-only' && score.videoUrl && (
                      <span
                        aria-hidden="true"
                        className="text-amber-200/85 transition-transform group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            const cls =
              'glass-card group relative flex h-full flex-col rounded-[1.75rem] p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgb(var(--site-glass-shadow)/0.24)]';
            return score.status === 'published' ? (
              <Link key={score.slug} href={`/music/${score.slug}`} className={cls}>
                {inner}
              </Link>
            ) : score.videoUrl ? (
              <a key={score.slug} href={score.videoUrl} target="_blank" rel="noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <article key={score.slug} className={cls}>
                {inner}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
