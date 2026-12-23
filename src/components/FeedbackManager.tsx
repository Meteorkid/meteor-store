'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { formatAdminTimestamp } from '@/lib/admin-date';
import { refreshAdminPending } from './AdminPendingBadge';

interface FeedbackItem {
  id: string;
  email: string | null;
  type: string;
  content: string;
  status: string;
  resolverId: string | null;
  resolvedAt: string | null;
  createdAt: string;
}

type FeedbackFilter = '' | 'pending' | 'resolved' | 'dismissed';

export default function FeedbackManager({
  initialFeedback,
  initialStatus = '',
}: {
  initialFeedback: FeedbackItem[];
  initialStatus?: FeedbackFilter;
}) {
  const locale = useLocale();
  const t = useTranslations('AdminFeedbackPage');
  const [items, setItems] = useState(initialFeedback);
  const [filter, setFilter] = useState<FeedbackFilter>(initialStatus);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  function changeFilter(next: FeedbackFilter) {
    setFilter(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('status');
      if (next) url.searchParams.set('status', next);
      window.history.replaceState(null, '', url.toString());
    }
  }

  const resolve = async (id: string, status: 'pending' | 'resolved' | 'dismissed') => {
    setBusy(id);
    setError('');
    setNotice('');
    try {
      const response = await fetch('/api/admin/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t('operationFailed'));
      setItems((current) => current.map((item) => (
        item.id === id
          ? {
              ...item,
              status,
              resolvedAt: status === 'pending' ? null : new Date().toISOString(),
            }
          : item
      )));
      setNotice(status === 'pending' ? t('reopened') : status === 'resolved' ? t('statusResolved') : t('statusDismissed'));
      refreshAdminPending();
    } catch (operationError) {
      setError(operationError instanceof Error ? operationError.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm(t('deleteConfirm'))) return;
    setBusy(id);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/admin/feedback?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || t('operationFailed'));
      setItems((current) => current.filter((item) => item.id !== id));
      setNotice(t('deleted'));
      refreshAdminPending();
    } catch (operationError) {
      setError(operationError instanceof Error ? operationError.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const statusLabels: Record<string, string> = {
    pending: t('statusPending'),
    resolved: t('statusResolved'),
    dismissed: t('statusDismissed'),
  };
  const typeLabels: Record<string, string> = {
    bug: t('typeBug'),
    feature: t('typeFeature'),
    question: t('typeQuestion'),
    other: t('typeOther'),
    'night-whisper': t('typeNightWhisper'),
  };
  const counts: Record<FeedbackFilter, number> = {
    '': items.length,
    pending: items.filter((item) => item.status === 'pending').length,
    resolved: items.filter((item) => item.status === 'resolved').length,
    dismissed: items.filter((item) => item.status === 'dismissed').length,
  };
  const visibleItems = filter ? items.filter((item) => item.status === filter) : items;
  const tabs: { value: FeedbackFilter; label: string }[] = [
    { value: '', label: t('all') },
    { value: 'pending', label: t('statusPending') },
    { value: 'resolved', label: t('statusResolved') },
    { value: 'dismissed', label: t('statusDismissed') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map((tab) => {
          const active = filter === tab.value;
          return (
            <button
              key={tab.value || 'all'}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => changeFilter(tab.value)}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm transition-colors ${
                active
                  ? 'bg-violet-600/20 text-violet-200 ring-1 ring-violet-500/40'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className="tabular-nums text-xs text-white/55">{counts[tab.value]}</span>
            </button>
          );
        })}
      </div>
      {error && <p role="alert" className="sticky top-20 z-10 rounded-xl border border-red-400/25 bg-[#231015]/95 px-4 py-3 text-sm text-red-200 backdrop-blur-md">{error}</p>}
      {notice && <p role="status" className="sticky top-20 z-10 rounded-xl border border-emerald-400/25 bg-[#0e1f19]/95 px-4 py-3 text-sm text-emerald-200 backdrop-blur-md">{notice}</p>}
      {visibleItems.length === 0 ? (
        <p className="py-12 text-center text-sm text-white/60">{t('empty')}</p>
      ) : visibleItems.map((item) => (
        <article key={item.id} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/45">
            <span className="rounded-full bg-white/[0.06] px-2.5 py-1">{typeLabels[item.type] ?? item.type}</span>
            <span>{statusLabels[item.status] ?? item.status}</span>
            <span>{formatAdminTimestamp(item.createdAt, locale)}</span>
            {item.email && <a href={`mailto:${item.email}`} className="text-violet-400 hover:text-violet-300">{item.email}</a>}
          </div>
          <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/75">{item.content}</p>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            {item.status === 'pending' ? (
              <>
                <button
                  type="button"
                  disabled={busy === item.id}
                  onClick={() => resolve(item.id, 'dismissed')}
                  className="min-h-9 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/[0.06] disabled:opacity-50"
                >
                  {t('dismiss')}
                </button>
                <button
                  type="button"
                  disabled={busy === item.id}
                  onClick={() => resolve(item.id, 'resolved')}
                  className="min-h-9 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-50"
                >
                  {busy === item.id ? t('processing') : t('resolve')}
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled={busy === item.id}
                onClick={() => resolve(item.id, 'pending')}
                className="min-h-9 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/75 transition-colors hover:bg-white/[0.06] disabled:opacity-50"
              >
                {t('reopen')}
              </button>
            )}
            <button
              type="button"
              disabled={busy === item.id}
              onClick={() => void remove(item.id)}
              className="min-h-9 rounded-lg border border-red-400/25 px-3 py-1.5 text-xs text-red-200 transition-colors hover:bg-red-500/10 disabled:opacity-50"
            >
              {t('delete')}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
