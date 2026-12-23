'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { formatDotDate } from '@/lib/date-format';
import { refreshAdminPending } from './AdminPendingBadge';

export interface ReviewItem {
  id: string;
  title: string;
  excerpt: string;
  authorName: string | null;
  sectionLabel: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  /** 服务端渲染好的正文 HTML，走的是和正式文章相同的 sanitize 管线 */
  html: string;
}

export default function ReviewQueue({ items }: { items: ReviewItem[] }) {
  const t = useTranslations('AdminReviewPage');
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');

  async function decide(item: ReviewItem, approve: boolean) {
    const { id, updatedAt } = item;
    const note = notes[id]?.trim();
    if (!approve && !note) {
      setError(t('rejectReasonRequired'));
      return;
    }

    setBusyId(id);
    setError('');
    try {
      const res = await fetch('/api/posts/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId: id, expectedUpdatedAt: updatedAt, approve, note }),
      });
      const data = await res.json();
      if (res.status === 409) throw new Error(t('versionConflict'));
      if (!res.ok) throw new Error(data.error || t('operationFailed'));
      refreshAdminPending();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusyId(null);
    }
  }

  if (items.length === 0) {
    return <p className="t-body py-16 text-center text-white/60">{t('emptyQueue')}</p>;
  }

  return (
    <div className="space-y-4">
      {error && (
        <p className="sticky top-20 z-10 rounded-xl border border-red-400/25 bg-[#231015]/95 px-4 py-3 text-sm text-red-200 backdrop-blur-md" role="alert">
          {error}
        </p>
      )}

      {items.map((item) => {
        const open = openId === item.id;
        return (
          <article
            key={item.id}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
          >
            <div className="t-footnote mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/60">
              <span>{item.authorName || t('anonymous')}</span>
              <span aria-hidden className="text-white/20">·</span>
              <span>{item.sectionLabel}</span>
              <span aria-hidden className="text-white/20">·</span>
              <time className="tabular-nums" dateTime={item.createdAt}>
                {formatDotDate(item.createdAt) || item.createdAt.slice(0, 10).replace(/-/g, '.')}
              </time>
            </div>

            <h2 className="t-title-3 mb-2 text-white/90">{item.title}</h2>
            <p className="mb-3 text-[0.9375rem] leading-relaxed text-white/60">{item.excerpt}</p>

            {item.tags.length > 0 && (
              <p className="t-footnote mb-4 text-white/60">
                {item.tags.map((tag) => `#${tag}`).join('  ')}
              </p>
            )}

            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              aria-expanded={open}
              className="t-footnote mb-4 text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
            >
              {open ? t('collapseBody') : t('readFull')}
            </button>

            {open && (
              <div
                className="blog-prose prose-invert prose mb-5 max-w-none rounded-xl border border-white/10 bg-black/25 px-5 py-4 prose-headings:text-white prose-p:text-white/70"
                dangerouslySetInnerHTML={{ __html: item.html }}
              />
            )}

            <div className="space-y-3 border-t border-white/[0.07] pt-4">
              <label htmlFor={`note-${item.id}`} className="sr-only">
                {t('reviewNoteLabel')}
              </label>
              <input
                id={`note-${item.id}`}
                value={notes[item.id] ?? ''}
                onChange={(e) => setNotes({ ...notes, [item.id]: e.target.value })}
                maxLength={500}
                placeholder={t('rejectReasonPlaceholder')}
                className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-2.5 text-[0.9375rem] text-white placeholder-white/50 focus:border-violet-500/60 focus:outline-none"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => decide(item, true)}
                  disabled={busyId === item.id}
                  className="rounded-xl bg-emerald-400 px-4 py-2 text-[0.9375rem] font-semibold text-black transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.985] disabled:opacity-40"
                >
                  {t('approveAndPublish')}
                </button>
                <button
                  type="button"
                  onClick={() => decide(item, false)}
                  disabled={busyId === item.id}
                  className="rounded-xl border border-red-400/30 px-4 py-2 text-[0.9375rem] font-semibold text-red-300 transition-colors duration-200 hover:bg-red-500/10 disabled:opacity-40"
                >
                  {t('reject')}
                </button>
                <Link
                  href={`/blog/submit?id=${encodeURIComponent(item.id)}&admin=1`}
                  data-admin-action
                  className="ml-auto inline-flex min-h-10 items-center text-sm text-violet-200 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-100"
                >
                  {t('editPost')} →
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
