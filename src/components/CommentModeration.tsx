'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { formatDotDate } from '@/lib/date-format';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { runCancellableTask } from '@/lib/cancellable-task';
import { refreshAdminPending } from './AdminPendingBadge';

interface Comment {
  id: string;
  targetId: string;
  targetTitle?: string | null;
  targetHref?: string | null;
  pendingReports?: number;
  authorId: string;
  authorName: string;
  authorAvatar: string | null;
  content: string;
  parentId: string | null;
  status: string;
  reviewedAt: string | null;
  createdAt: string;
}

type FilterStatus = '' | 'pending' | 'approved' | 'rejected';
type Feedback = { type: 'success' | 'error'; message: string } | null;

const statusClass: Record<string, string> = {
  approved: 'bg-emerald-500/15 text-emerald-300',
  pending: 'bg-amber-500/15 text-amber-300',
  rejected: 'bg-red-500/15 text-red-300',
};

const statusKey: Record<string, string> = {
  approved: 'statusApproved',
  pending: 'statusPending',
  rejected: 'statusRejected',
};

function Avatar({ name, url }: { name: string; url: string | null }) {
  const initial = name[0]?.toUpperCase() ?? '?';
  return url ? (
    <Image
      src={url}
      alt=""
      width={32}
      height={32}
      unoptimized
      className="h-8 w-8 shrink-0 rounded-full object-cover"
    />
  ) : (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
      {initial}
    </span>
  );
}

export default function CommentModeration({ initialStatus = '' }: { initialStatus?: FilterStatus } = {}) {
  const t = useTranslations('AdminCommentsPage');
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>(initialStatus);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [fetchError, setFetchError] = useState(false);

  function changeFilter(next: FilterStatus) {
    setFilter(next);
    setSelectedIds([]);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('status');
      if (next) url.searchParams.set('status', next);
      window.history.replaceState(null, '', url.toString());
    }
  }

  useEffect(() => {
    if (loading) return;
    let id: string;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    if (!id.startsWith('comment-')) return;
    const target = document.getElementById(id);
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
    target?.focus({ preventScroll: true });
  }, [loading, comments]);

  // reloadKey 用于在审核/删除等操作后触发重新拉取：自增一次即让 effect 重跑
  const [reloadKey, setReloadKey] = useState(0);

  // filter/reloadKey 变化时进入 loading：渲染期调整状态，避免 effect 里同步 setState
  const [prevFetchKey, setPrevFetchKey] = useState(`${filter}:0`);
  const fetchKey = `${filter}:${reloadKey}`;
  if (fetchKey !== prevFetchKey) {
    setPrevFetchKey(fetchKey);
    setLoading(true);
    setFetchError(false);
  }

  // 拉取评论：内联 fetch + .then()，setState 都在异步回调里
  useEffect(() => {
    const params = filter ? `?status=${filter}` : '';
    return runCancellableTask(
      fetch(`/api/admin/comments${params}`).then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      }),
      {
        onSuccess: (data) => setComments(data.comments ?? []),
        onError: () => {
          setFetchError(true);
          setComments([]);
        },
        onSettled: () => setLoading(false),
      },
    );
  }, [filter, reloadKey]);

  function showFeedback(type: 'success' | 'error', message: string) {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3000);
  }

  async function handleApprove(commentId: string) {
    setBusyId(commentId);
    try {
      const res = await fetch('/api/admin/comments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, action: 'approve' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t('operationFailed'));
      showFeedback('success', t('commentApproved'));
      refreshAdminPending();
      setReloadKey((k) => k + 1);
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusyId(null);
    }
  }

  async function handleReject(commentId: string) {
    setBusyId(commentId);
    try {
      const res = await fetch('/api/admin/comments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentId, action: 'reject' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t('operationFailed'));
      showFeedback('success', t('commentRejected'));
      refreshAdminPending();
      setReloadKey((k) => k + 1);
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(commentId: string) {
    setBusyId(commentId);
    try {
      const res = await fetch(`/api/admin/comments?id=${commentId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t('operationFailed'));
      showFeedback('success', t('commentDeleted'));
      setDeleteConfirmId(null);
      setSelectedIds((prev) => prev.filter((id) => id !== commentId));
      refreshAdminPending();
      setReloadKey((k) => k + 1);
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusyId(null);
    }
  }

  async function handleBatch(action: 'approve' | 'reject') {
    if (selectedIds.length === 0) return;
    setBusyId('__batch__');
    try {
      const res = await fetch('/api/admin/comments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commentIds: selectedIds, action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t('operationFailed'));
      showFeedback('success', action === 'approve' ? t('batchApproved', { count: selectedIds.length }) : t('batchRejected', { count: selectedIds.length }));
      setSelectedIds([]);
      refreshAdminPending();
      setReloadKey((k) => k + 1);
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusyId(null);
    }
  }

  function toggleSelect(commentId: string) {
    setSelectedIds((prev) => (prev.includes(commentId) ? prev.filter((id) => id !== commentId) : [...prev, commentId]));
  }

  const tabs: { value: FilterStatus; labelKey: string }[] = [
    { value: '', labelKey: 'all' },
    { value: 'pending', labelKey: 'pending' },
    { value: 'approved', labelKey: 'approved' },
    { value: 'rejected', labelKey: 'rejected' },
  ];

  return (
    <div>
      {/* Feedback toast */}
      {feedback && (
        <div
          role="alert"
          className={`sticky top-20 z-10 mb-6 rounded-xl border px-4 py-3 text-sm backdrop-blur-md ${
            feedback.type === 'success'
              ? 'border-emerald-400/25 bg-[#0e1f19]/95 text-emerald-200'
              : 'border-red-400/25 bg-[#231015]/95 text-red-200'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Filter tabs */}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {tabs.map((tab) => {
          const active = filter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => changeFilter(tab.value)}
              className={`min-h-10 rounded-lg px-4 py-2 text-sm transition-all ${
                active
                  ? 'bg-violet-600/20 text-violet-300 ring-1 ring-violet-600/40'
                  : 'text-white/60 hover:bg-white/5 hover:text-white/80'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {!loading && comments.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-white/75">
            <input
              type="checkbox"
              checked={selectedIds.length > 0 && selectedIds.length === comments.length}
              onChange={(e) => setSelectedIds(e.target.checked ? comments.map((c) => c.id) : [])}
              className="h-4 w-4 accent-violet-500"
            />
            <span>{t('selectAll', { count: selectedIds.length })}</span>
          </label>
          {selectedIds.length > 0 && (
            <div className="ml-auto flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busyId === '__batch__'}
                onClick={() => void handleBatch('approve')}
                className="min-h-9 rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-200 hover:bg-emerald-500/30 disabled:opacity-50"
              >
                {t('batchApprove')}
              </button>
              <button
                type="button"
                disabled={busyId === '__batch__'}
                onClick={() => void handleBatch('reject')}
                className="min-h-9 rounded-lg border border-red-400/30 px-3 py-1 text-xs font-medium text-red-200 hover:bg-red-500/10 disabled:opacity-50"
              >
                {t('batchReject')}
              </button>
            </div>
          )}
        </div>
      )}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="mb-3 h-4 w-1/3 rounded bg-white/10" />
              <div className="mb-2 h-3 w-full rounded bg-white/10" />
              <div className="h-3 w-2/3 rounded bg-white/10" />
            </div>
          ))}
        </div>
      ) : fetchError ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
          <p className="t-body text-red-300">{t('operationFailed')}</p>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="mt-4 min-h-10 rounded-lg bg-white/10 px-4 py-2 text-sm text-white/80 transition-colors hover:bg-white/20"
          >
            {t('retry')}
          </button>
        </div>
      ) : comments.length === 0 ? (
        <p className="t-body py-16 text-center text-white/60">{t('empty')}</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <article
              key={comment.id}
              id={`comment-${comment.id}`}
              tabIndex={-1}
              className="scroll-mt-24 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 focus-visible:outline-2 focus-visible:outline-violet-300"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(comment.id)}
                  onChange={() => toggleSelect(comment.id)}
                  aria-label={t('selectComment', { author: comment.authorName })}
                  className="h-4 w-4 shrink-0 accent-violet-500"
                />
                <Avatar name={comment.authorName} url={comment.authorAvatar} />
                <span className="text-sm font-medium text-white/80">{comment.authorName}</span>
                <span aria-hidden className="text-white/20">·</span>
                <time className="t-footnote tabular-nums text-white/60" dateTime={comment.createdAt}>
                  {formatDotDate(comment.createdAt)}
                </time>
                {(comment.pendingReports ?? 0) > 0 && (
                  <Link
                    href={`/admin/reports?status=pending&targetType=comment&targetId=${encodeURIComponent(comment.id)}`}
                    className="inline-flex min-h-7 items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-300 hover:bg-red-500/25"
                  >
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    {t('pendingReportsBadge', { count: comment.pendingReports ?? 0 })}
                  </Link>
                )}
                <span
                  className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass[comment.status] ?? 'bg-white/10 text-white/60'}`}
                >
                  {t(statusKey[comment.status] ?? 'statusApproved')}
                </span>
              </div>

              <p className="mb-3 text-[0.9375rem] leading-relaxed text-white/80">{comment.content}</p>
              {comment.targetId && (
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/55">
                  <span className="truncate font-mono text-white/45">{comment.targetTitle ?? comment.targetId}</span>
                  {comment.targetHref && (
                    <Link
                      href={comment.targetHref}
                      data-admin-action
                      className="inline-flex min-h-8 items-center text-violet-200 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-100"
                    >
                      {t('viewPost')} →
                    </Link>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-3 border-t border-white/[0.07] pt-4">
                {comment.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleApprove(comment.id)}
                      disabled={busyId === comment.id}
                      className="rounded-xl bg-emerald-400 px-4 py-2 text-[0.9375rem] font-semibold text-black transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.985] disabled:opacity-40"
                    >
                      {t('approve')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReject(comment.id)}
                      disabled={busyId === comment.id}
                      className="rounded-xl border border-red-400/30 px-4 py-2 text-[0.9375rem] font-semibold text-red-300 transition-colors duration-200 hover:bg-red-500/10 disabled:opacity-40"
                    >
                      {t('reject')}
                    </button>
                  </>
                )}
                {deleteConfirmId === comment.id ? (
                  <div className="flex items-center gap-3">
                    <span className="t-footnote text-red-300">{t('deleteConfirm')}</span>
                    <button
                      type="button"
                      onClick={() => handleDelete(comment.id)}
                      disabled={busyId === comment.id}
                      className="rounded-xl bg-red-500 px-4 py-2 text-[0.9375rem] font-semibold text-white transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.985] disabled:opacity-40"
                    >
                      {t('delete')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(null)}
                      disabled={busyId === comment.id}
                      className="rounded-xl border border-white/10 px-4 py-2 text-[0.9375rem] font-semibold text-white/60 transition-colors duration-200 hover:bg-white/5 disabled:opacity-40"
                    >
                      {t('cancel')}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(comment.id)}
                    disabled={busyId === comment.id}
                    className="rounded-xl border border-white/10 px-4 py-2 text-[0.9375rem] font-semibold text-white/40 transition-colors duration-200 hover:border-red-400/30 hover:text-red-300 disabled:opacity-40"
                  >
                    {t('delete')}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
