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
import { searchMusicScores } from '@/lib/music-search';

interface MusicCatalogProps {
  scores: MusicScore[];
  zh: boolean;
}

const QUICK_SEARCH_ZH = ['巴赫', '久石让', '汉斯季默', '爱乐之城', '天空之城', '圣诞'];
const QUICK_SEARCH_EN = ['Bach', 'Hisaishi', 'Zimmer', 'La La Land', 'Ghibli', 'Christmas'];

export default function MusicCatalog({ scores, zh }: MusicCatalogProps) {
  const [category, setCategory] = useState<MusicCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const searchResult = useMemo(() => {
    const byCategory = category === 'all' ? scores : scores.filter((s) => s.category === category);
    return searchMusicScores(byCategory, query);
  }, [scores, category, query]);

  const filtered = searchResult.scores;
  const quickTerms = zh ? QUICK_SEARCH_ZH : QUICK_SEARCH_EN;

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section aria-label={zh ? '曲谱目录与筛选' : 'Score catalog and filters'} className="mt-10">
      <div className="glass-card rounded-[1.5rem] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={zh ? '按风格筛选' : 'Filter by style'}>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
                category === 'all'
                  ? 'bg-amber-200 text-neutral-950'
                  : 'border border-white/10 bg-white/[0.04] text-white/75 hover:border-white/25 hover:text-white'
              }`}
            >
              <span>{zh ? '全部风格' : 'All'}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                  category === 'all' ? 'bg-black/15 text-neutral-950' : 'bg-white/10 text-white/60'
                }`}
              >
                {scores.length}
              </span>
            </button>
            {musicCategories.map((cat) => {
              const active = category === cat.id;
              const catCount = scores.filter((s) => s.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-amber-200 text-neutral-950'
                      : 'border border-white/10 bg-white/[0.04] text-white/75 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span>{zh ? cat.label.zh : cat.label.en}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                      active ? 'bg-black/15 text-neutral-950' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {catCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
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
              placeholder={zh ? '搜曲名、拼音、作曲家、ep43（支持模糊匹配）' : 'Search title, composer, ep43 (fuzzy)…'}
              aria-label={zh ? '搜索曲目' : 'Search scores'}
              className="h-10 w-full rounded-full border border-white/14 bg-black/45 pl-10 pr-4 text-sm text-white placeholder:text-white/45 focus:border-amber-200/65 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3.5">
          <span className="mr-1 text-[11px] text-white/45">{zh ? '试试搜索' : 'Try'}</span>
          {quickTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs text-white/70 transition-colors hover:border-amber-200/40 hover:text-amber-100"
            >
              {term}
            </button>
          ))}
          {(category !== 'all' || query.trim()) && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs text-amber-200/90 underline-offset-4 hover:text-amber-100 hover:underline"
            >
              {zh ? '重置筛选' : 'Reset'}
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="t-footnote text-white/65">
          {zh ? `共找到 ${filtered.length} 首曲目` : `Showing ${filtered.length} pieces`}
        </p>
        {query.trim() && searchResult.usedFuzzy && filtered.length > 0 && (
          <p className="t-footnote text-amber-200/85">
            {zh ? '已启用模糊匹配，为你推荐最接近的曲目' : 'Showing fuzzy matches closest to your query'}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card mt-4 flex flex-col items-center justify-center rounded-[1.75rem] px-6 py-16 text-center">
          <p className="t-title-3 text-white">{zh ? '没有找到匹配的曲目' : 'No matching scores found'}</p>
          <p className="t-footnote mt-2 max-w-md text-white/60">
            {zh ? '换个关键词、试试拼音首字母（如 qyqx / tkzc），或清空筛选条件。' : 'Try another keyword, composer, or clear your filters.'}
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
                : zh
                  ? '前往看视频'
                  : 'Watch video';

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

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-sm font-medium text-amber-200 transition-colors group-hover:text-amber-100">
                      {actionLabel}
                    </span>
                    {score.status === 'published' ? (
                      <span className="text-[11px] text-white/55">PDF · MusicXML · MIDI</span>
                    ) : (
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
            ) : (
              <a key={score.slug} href={score.videoUrl} target="_blank" rel="noreferrer" className={cls}>
                {inner}
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}
