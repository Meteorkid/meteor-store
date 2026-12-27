'use client';

import { useState } from 'react';
import PerformanceMode from './PerformanceMode';
import { musicScoreAssetUrl } from '@/lib/music-score-assets';

interface ScorePageViewerProps {
  slug: string;
  title: string;
  subtitle?: string;
  totalPages: number;
  zh: boolean;
  assetBase?: string;
}

export default function ScorePageViewer({
  slug,
  title,
  subtitle,
  totalPages,
  zh,
  assetBase,
}: ScorePageViewerProps) {
  const [zoomed, setZoomed] = useState(false);
  const [activePerfPage, setActivePerfPage] = useState<number | null>(null);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section className="mt-10" aria-label={zh ? '完整谱面预览' : 'Full score preview'}>
      <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="t-title-3 text-white">{zh ? '完整谱面' : 'Full score'}</h2>
          <p className="t-footnote mt-1 text-white/60">
            {zh
              ? '点击任意一页即可进入沉浸式演奏模式'
              : 'Tap any page to open immersive performance mode'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {totalPages > 1 && (
            <nav aria-label={zh ? '跳转页码' : 'Jump to page'} className="flex flex-wrap items-center gap-1.5">
              {pages.map((page) => (
                <a
                  key={page}
                  href={`#score-page-${page}`}
                  className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-2.5 text-xs font-medium text-white/75 transition-colors hover:border-amber-200/40 hover:text-amber-100"
                >
                  P{page}
                </a>
              ))}
            </nav>
          )}
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 text-xs font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white"
          >
            <span aria-hidden="true">{zoomed ? '−' : '+'}</span>
            {zoomed ? (zh ? '适应宽度' : 'Fit width') : zh ? '放大' : 'Zoom'}
          </button>
          <button
            type="button"
            onClick={() => setActivePerfPage(1)}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-amber-200 px-3.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-100"
          >
            <span>{zh ? '演奏模式' : 'Play mode'}</span>
          </button>
        </div>
      </div>

      <div className={`space-y-6 ${zoomed ? 'overflow-x-auto pb-2' : ''}`}>
        {pages.map((page) => (
          <figure key={page} id={`score-page-${page}`} className="scroll-mt-24">
            <figcaption className="t-footnote mb-2 flex items-center justify-between px-1 text-white/60">
              <span>{zh ? `第 ${page} 页` : `Page ${page}`}</span>
              <span className="font-mono text-xs text-white/45">
                {page} / {totalPages}
              </span>
            </figcaption>
            <button
              type="button"
              onClick={() => setActivePerfPage(page)}
              aria-label={zh ? `从第 ${page} 页进入演奏模式` : `Open performance mode at page ${page}`}
              className={`group relative block cursor-zoom-in overflow-hidden rounded-[1.25rem] border border-white/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.004] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200 ${
                zoomed ? 'w-[135%] max-w-none' : 'mx-auto w-full max-w-4xl'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 谱面分页图为静态文件，原尺寸展示 */}
              <img
                src={musicScoreAssetUrl(`${slug}-page${page}.png`, assetBase)}
                alt={`${title} ${zh ? `曲谱第 ${page} 页` : `score page ${page}`}`}
                width={1240}
                height={1754}
                className="block w-full"
                loading={page === 1 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </button>
          </figure>
        ))}
      </div>

      {activePerfPage !== null && (
        <PerformanceMode
          slug={slug}
          title={title}
          subtitle={subtitle}
          totalPages={totalPages}
          initialPage={activePerfPage}
          zh={zh}
          assetBase={assetBase}
          onClose={() => setActivePerfPage(null)}
        />
      )}
    </section>
  );
}
