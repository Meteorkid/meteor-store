'use client';

import { useState } from 'react';

interface ScorePageViewerProps {
  slug: string;
  title: string;
  totalPages: number;
  zh: boolean;
}

export default function ScorePageViewer({ slug, title, totalPages, zh }: ScorePageViewerProps) {
  const [zoomed, setZoomed] = useState(false);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section className="mt-12" aria-label={zh ? '完整谱面预览' : 'Full score preview'}>
      <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="t-title-3 text-white">{zh ? '完整谱面' : 'Full score'}</h2>
          <p className="t-footnote mt-1 text-white/60">
            {zh
              ? `共 ${totalPages} 页 · 第 1 页已用作封面`
              : `${totalPages} ${totalPages === 1 ? 'page' : 'pages'} · page 1 is shown as the cover`}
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
                  {zh ? `P${page}` : `P${page}`}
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
            {zoomed ? (zh ? '适应页面宽度' : 'Fit to width') : zh ? '放大阅读' : 'Zoom in'}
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
            <div
              className={`overflow-hidden rounded-[1.25rem] border border-white/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.45)] ${
                zoomed ? 'w-[135%] max-w-none' : 'mx-auto w-full max-w-4xl'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- 谱面分页图为静态文件，原尺寸展示 */}
              <img
                src={`/music-scores/${slug}-page${page}.png`}
                alt={`${title} ${zh ? `曲谱第 ${page} 页` : `score page ${page}`}`}
                width={1240}
                height={1754}
                className="block w-full"
                loading={page === 1 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
