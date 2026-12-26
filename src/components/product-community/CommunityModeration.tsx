'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { refreshAdminPending } from '@/components/AdminPendingBadge';
import type { Locale } from '@/i18n/routing';
import type {
  CommunityExternalLink,
  CommunityPostKind,
  CommunityPostStatus,
} from '@/lib/product-community-constants';
import { formatDotDate } from '@/lib/date-format';
import {
  CommunityExternalLinksList,
  CommunityKindBadge,
  CommunityStatusBadge,
} from './CommunityMetaBadges';

export interface AdminCommunityQueueItem {
  id: string;
  productId: string;
  productName: string;
  authorName: string;
  kind: CommunityPostKind;
  title: string;
  html: string;
  coverImageUrl: string | null;
  externalLinks: CommunityExternalLink[];
  status: CommunityPostStatus;
  reviewNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function CommunityModeration({
  items,
  activeStatus,
}: {
  items: AdminCommunityQueueItem[];
  activeStatus: 'pending' | 'published' | 'rejected';
}) {
  const t = useTranslations('AdminCommunityPage');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [busyId, setBusyId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  async function submitAction(
    item: AdminCommunityQueueItem,
    action: 'approve' | 'reject' | 'takedown',
    reason?: string,
  ) {
    setBusyId(item.id);
    setError('');
    try {
      const res = await fetch('/api/admin/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId: item.id,
          action,
          expectedUpdatedAt: item.updatedAt,
          ...(reason ? { note: reason } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t('actionFailed'));
      setRejectingId(null);
      setNote('');
      refreshAdminPending();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('actionFailed'));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(['pending', 'published', 'rejected'] as const).map((status) => (
          <Link
            key={status}
            href={`/admin/community?status=${status}`}
            className={`inline-flex min-h-9 items-center rounded-full border px-4 text-sm transition-colors ${
              activeStatus === status
                ? 'border-white/30 bg-white/15 font-medium text-white'
                : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/20 hover:text-white'
            }`}
          >
            {status === 'pending'
              ? t('tabPending')
              : status === 'published'
                ? t('tabPublished')
                : t('tabRejected')}
          </Link>
        ))}
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="t-body py-16 text-center text-white/60">{t('empty')}</p>
      ) : (
        <div className="space-y-5">
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 md:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                  {item.productName}
                </span>
                <CommunityKindBadge kind={item.kind} locale={locale} />
                <CommunityStatusBadge status={item.status} locale={locale} />
                <span className="t-footnote text-white/60">{item.authorName}</span>
                <time className="t-footnote ml-auto tabular-nums text-white/60" dateTime={item.createdAt}>
                  {formatDotDate(item.createdAt)}
                </time>
              </div>

              <h2 className="t-title-3 text-white">{item.title}</h2>

              {item.coverImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- 审核预览显示 R2 原图
                <img
                  src={item.coverImageUrl}
                  alt={item.title}
                  className="mt-4 max-h-64 rounded-xl border border-white/10 object-cover"
                />
              )}

              {item.externalLinks.length > 0 && (
                <div className="mt-4">
                  <CommunityExternalLinksList links={item.externalLinks} locale={locale} />
                </div>
              )}

              <div
                className="blog-prose prose-invert prose mt-4 max-w-none rounded-xl border border-white/[0.06] bg-black/25 p-4 text-sm prose-p:text-white/75 prose-a:text-violet-200 prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: item.html }}
              />

              {item.reviewNote && (
                <p className="t-footnote mt-3 text-red-200/90">
                  {t('reviewNoteLabel', { note: item.reviewNote })}
                </p>
              )}

              {rejectingId === item.id ? (
                <div className="mt-4 space-y-2.5">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={2}
                    maxLength={500}
                    placeholder={t('reasonPlaceholder')}
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder-white/40 focus:border-red-400/60 focus:outline-none"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!note.trim() || busyId === item.id}
                      onClick={() =>
                        void submitAction(
                          item,
                          item.status === 'published' ? 'takedown' : 'reject',
                          note.trim(),
                        )
                      }
                      className="min-h-9 rounded-lg bg-red-500/80 px-4 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-40"
                    >
                      {t('confirmReject')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRejectingId(null);
                        setNote('');
                      }}
                      className="min-h-9 rounded-lg border border-white/15 px-4 text-xs text-white/75 hover:bg-white/10"
                    >
                      {t('cancel')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {item.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => void submitAction(item, 'approve')}
                        className="min-h-9 rounded-lg bg-emerald-500/80 px-4 text-xs font-semibold text-black hover:bg-emerald-400 disabled:opacity-40"
                      >
                        {t('approve')}
                      </button>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => {
                          setRejectingId(item.id);
                          setNote('');
                        }}
                        className="min-h-9 rounded-lg border border-red-400/30 bg-red-500/10 px-4 text-xs font-medium text-red-200 hover:bg-red-500/20 disabled:opacity-40"
                      >
                        {t('reject')}
                      </button>
                    </>
                  )}
                  {item.status === 'published' && (
                    <>
                      <Link
                        href={`/products/${item.productId}/community/${item.id}`}
                        className="t-footnote text-violet-200 underline decoration-violet-300/30 underline-offset-4"
                      >
                        {t('viewPublic')}
                      </Link>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => {
                          setRejectingId(item.id);
                          setNote('');
                        }}
                        className="ml-auto min-h-9 rounded-lg border border-red-400/30 bg-red-500/10 px-4 text-xs font-medium text-red-200 hover:bg-red-500/20 disabled:opacity-40"
                      >
                        {t('takedown')}
                      </button>
                    </>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
