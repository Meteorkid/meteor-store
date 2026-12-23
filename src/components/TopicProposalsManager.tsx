'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { getSectionById } from '@/data/blog-sections';
import { formatAdminTimestamp } from '@/lib/admin-date';

export interface TopicProposalRow {
  id: string;
  sectionId: string;
  title: string;
  pitch: string;
  submitterEmail: string | null;
  status: string;
  createdAt: string;
}

type StatusFilter = '' | 'pending' | 'accepted' | 'rejected';

export default function TopicProposalsManager({ initialProposals }: { initialProposals: TopicProposalRow[] }) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const en = locale === 'en';
  const [items, setItems] = useState(initialProposals);
  const [filter, setFilter] = useState<StatusFilter>('pending');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const counts: Record<StatusFilter, number> = {
    '': items.length,
    pending: items.filter((item) => item.status === 'pending').length,
    accepted: items.filter((item) => item.status === 'accepted').length,
    rejected: items.filter((item) => item.status === 'rejected').length,
  };
  const visible = filter ? items.filter((item) => item.status === filter) : items;

  const statusLabel: Record<string, string> = {
    pending: en ? 'Pending' : '待处理',
    accepted: en ? 'Accepted' : '已采纳',
    rejected: en ? 'Rejected' : '已驳回',
  };
  const statusTone: Record<string, string> = {
    pending: 'bg-amber-500/15 text-amber-200',
    accepted: 'bg-emerald-500/15 text-emerald-200',
    rejected: 'bg-white/10 text-white/60',
  };

  async function setStatus(id: string, status: 'pending' | 'accepted' | 'rejected') {
    setBusyId(id);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/admin/topics', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || (en ? 'Operation failed' : '操作失败'));
      setItems((curr) => curr.map((item) => (item.id === id ? { ...item, status } : item)));
      setNotice(statusLabel[status] ?? status);
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Operation failed' : '操作失败'));
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (!window.confirm(en ? 'Delete this topic proposal permanently?' : '确定删除这条话题提议吗？')) return;
    setBusyId(id);
    setError('');
    setNotice('');
    try {
      const res = await fetch(`/api/admin/topics?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || (en ? 'Operation failed' : '操作失败'));
      setItems((curr) => curr.filter((item) => item.id !== id));
      setNotice(en ? 'Deleted' : '已删除');
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Operation failed' : '操作失败'));
    } finally {
      setBusyId(null);
    }
  }

  const tabs: { value: StatusFilter; label: string }[] = [
    { value: '', label: en ? 'All' : '全部' },
    { value: 'pending', label: en ? 'Pending' : '待处理' },
    { value: 'accepted', label: en ? 'Accepted' : '已采纳' },
    { value: 'rejected', label: en ? 'Rejected' : '已驳回' },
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
              onClick={() => setFilter(tab.value)}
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

      {error && (
        <p role="alert" className="sticky top-20 z-10 rounded-xl border border-red-400/25 bg-[#231015]/95 px-4 py-3 text-sm text-red-200 backdrop-blur-md">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="sticky top-20 z-10 rounded-xl border border-emerald-400/25 bg-[#0e1f19]/95 px-4 py-3 text-sm text-emerald-200 backdrop-blur-md">
          {notice}
        </p>
      )}

      {visible.length === 0 ? (
        <p className="py-12 text-center text-sm text-white/60">
          {en ? 'No topic proposals in this view.' : '当前筛选下没有话题提议。'}
        </p>
      ) : (
        <div className="space-y-3">
          {visible.map((item) => {
            const section = getSectionById(item.sectionId);
            return (
              <article key={item.id} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/80">
                    {section?.label[locale] ?? item.sectionId}
                  </span>
                  <time dateTime={item.createdAt} className="tabular-nums">
                    {formatAdminTimestamp(item.createdAt, locale)}
                  </time>
                  {item.submitterEmail && (
                    <a href={`mailto:${item.submitterEmail}`} className="text-violet-300 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-200">
                      {item.submitterEmail}
                    </a>
                  )}
                  <span className={`ml-auto rounded-full px-2.5 py-0.5 font-medium ${statusTone[item.status] ?? statusTone.pending}`}>
                    {statusLabel[item.status] ?? item.status}
                  </span>
                </div>
                <h2 className="t-title-4 mt-3 text-white">{item.title}</h2>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/75">{item.pitch}</p>
                <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-white/[0.06] pt-3">
                  {item.status !== 'accepted' && (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void setStatus(item.id, 'accepted')}
                      className="min-h-9 rounded-lg bg-emerald-600/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
                    >
                      {en ? 'Accept' : '采纳'}
                    </button>
                  )}
                  {item.status !== 'rejected' && (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void setStatus(item.id, 'rejected')}
                      className="min-h-9 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10 disabled:opacity-50"
                    >
                      {en ? 'Reject' : '驳回'}
                    </button>
                  )}
                  {item.status !== 'pending' && (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void setStatus(item.id, 'pending')}
                      className="min-h-9 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10 disabled:opacity-50"
                    >
                      {en ? 'Reopen' : '重新打开'}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => void remove(item.id)}
                    className="min-h-9 rounded-lg border border-red-400/25 px-3 py-1.5 text-xs text-red-200 hover:bg-red-500/10 disabled:opacity-50"
                  >
                    {en ? 'Delete' : '删除'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
