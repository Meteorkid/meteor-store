'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { blogSections } from '@/data/blog-sections';
import { refreshAdminPending } from './AdminPendingBadge';

export default function AdminPostActions({
  postId,
  title,
  status,
  sectionId,
}: {
  postId: string;
  title: string;
  status: string;
  sectionId: string;
}) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const t = useTranslations('AdminPostsPage');
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function patch(body: Record<string, unknown>) {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/posts', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t('operationFailed'));
      refreshAdminPending();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(t('deleteConfirm', { title }))) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`/api/admin/posts?id=${encodeURIComponent(postId)}`, {
        method: 'DELETE',
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t('operationFailed'));
      refreshAdminPending();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('operationFailed'));
    } finally {
      setBusy(false);
    }
  }

  function reject() {
    const note = window.prompt(t('rejectReasonPrompt'));
    if (note === null) return;
    if (!note.trim()) {
      setError(t('rejectReasonRequired'));
      return;
    }
    void patch({ action: 'set-status', postId, status: 'rejected', note: note.trim() });
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {status === 'published' ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            if (!window.confirm(t('withdrawConfirm'))) return;
            void patch({ action: 'set-status', postId, status: 'draft' });
          }}
          className="min-h-8 rounded-md border border-amber-400/25 px-2 py-1 text-xs text-amber-200 hover:bg-amber-500/10 disabled:opacity-50"
        >
          {t('unpublishAction')}
        </button>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => void patch({ action: 'set-status', postId, status: 'published' })}
          className="min-h-8 rounded-md border border-emerald-400/25 px-2 py-1 text-xs text-emerald-200 hover:bg-emerald-500/10 disabled:opacity-50"
        >
          {t('publishAction')}
        </button>
      )}
      {status === 'pending' && (
        <button
          type="button"
          disabled={busy}
          onClick={reject}
          className="min-h-8 rounded-md border border-red-400/25 px-2 py-1 text-xs text-red-200 hover:bg-red-500/10 disabled:opacity-50"
        >
          {t('rejectAction')}
        </button>
      )}
      <select
        aria-label={t('moveSectionLabel')}
        value={sectionId}
        disabled={busy}
        onChange={(event) => void patch({ action: 'set-section', postId, sectionId: event.target.value })}
        className="min-h-8 rounded-md border border-white/15 bg-black/50 px-1.5 py-1 text-xs text-white/80 outline-none focus:border-violet-400 disabled:opacity-50"
      >
        {blogSections.map((section) => (
          <option key={section.id} value={section.id}>{section.label[locale]}</option>
        ))}
      </select>
      <button
        type="button"
        disabled={busy}
        onClick={() => void remove()}
        className="min-h-8 rounded-md border border-white/15 px-2 py-1 text-xs text-white/60 hover:border-red-400/35 hover:text-red-300 disabled:opacity-50"
      >
        {t('deleteAction')}
      </button>
      {error && <span role="alert" className="w-full text-xs text-red-300">{error}</span>}
    </div>
  );
}
