'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { formatAdminTimestamp } from '@/lib/admin-date';

export interface BlogImageLedgerRow {
  id: string;
  userId: string;
  ownerEmail: string | null;
  objectKey: string;
  sizeBytes: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  referencedInPosts: boolean;
  referencedInXhs: boolean;
}

type ImageFilter = 'all' | 'orphan' | 'referenced' | 'incomplete';

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MiB`;
}

export default function BlogImagesManager({
  initialImages,
  publicBase,
}: {
  initialImages: BlogImageLedgerRow[];
  publicBase: string | null;
}) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const en = locale === 'en';
  const [images, setImages] = useState(initialImages);
  const [filter, setFilter] = useState<ImageFilter>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const isReferenced = (row: BlogImageLedgerRow) => row.referencedInPosts || row.referencedInXhs;
  const totalBytes = images.reduce((sum, row) => sum + Number(row.sizeBytes || 0), 0);
  const orphanRows = images.filter((row) => !isReferenced(row));
  const orphanBytes = orphanRows.reduce((sum, row) => sum + Number(row.sizeBytes || 0), 0);

  const visible = images.filter((row) => {
    if (filter === 'orphan') return !isReferenced(row);
    if (filter === 'referenced') return isReferenced(row);
    if (filter === 'incomplete') return row.status !== 'ready';
    return true;
  });

  async function remove(row: BlogImageLedgerRow) {
    const referenced = isReferenced(row);
    const message = referenced
      ? (en ? 'This image is still referenced. Force delete from R2 and DB?' : '这张图片仍被文章或小红书草稿引用。确定强制删除 R2 对象和账本记录？')
      : (en ? `Delete orphan image "${row.objectKey}" from R2 and DB?` : `确定删除未引用图片「${row.objectKey}」（同步删除 R2 对象和账本）？`);
    if (!window.confirm(message)) return;
    setBusyId(row.id);
    setError('');
    setNotice('');
    try {
      const qs = new URLSearchParams({ id: row.id });
      if (referenced) qs.set('force', '1');
      const res = await fetch(`/api/admin/blog-images?${qs}`, { method: 'DELETE' });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || (en ? 'Delete failed' : '删除失败'));
      setImages((curr) => curr.filter((item) => item.id !== row.id));
      setNotice(data?.r2Result === 'unconfigured'
        ? (en ? 'Ledger row deleted (R2 not configured).' : '已删除账本记录（当前未配置 R2）。')
        : (en ? 'Deleted from R2 and ledger.' : '已删除 R2 对象及账本记录。'));
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Delete failed' : '删除失败'));
    } finally {
      setBusyId(null);
    }
  }

  const tabs: { value: ImageFilter; label: string; count: number }[] = [
    { value: 'all', label: en ? 'All' : '全部', count: images.length },
    { value: 'orphan', label: en ? 'Unreferenced' : '未引用孤儿', count: orphanRows.length },
    { value: 'referenced', label: en ? 'Referenced' : '已引用', count: images.length - orphanRows.length },
    { value: 'incomplete', label: en ? 'Non-ready' : '中间态', count: images.filter((r) => r.status !== 'ready').length },
  ];

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{en ? 'Total objects' : '账本图片总数'}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{images.length}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{en ? 'Total size' : '累计占用空间'}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{formatBytes(totalBytes)}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{en ? 'Unreferenced' : '未引用孤儿'}</p>
          <p className="t-title-3 mt-1 tabular-nums text-amber-200">{orphanRows.length} · {formatBytes(orphanBytes)}</p>
        </div>
      </section>

      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={filter === tab.value}
            onClick={() => setFilter(tab.value)}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm transition-colors ${
              filter === tab.value
                ? 'bg-violet-600/20 text-violet-200 ring-1 ring-violet-500/40'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            <span className="tabular-nums text-xs text-white/55">{tab.count}</span>
          </button>
        ))}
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
        <p className="py-12 text-center text-sm text-white/60">{en ? 'No images match this filter.' : '当前筛选下没有图片记录。'}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((row) => {
            const referenced = isReferenced(row);
            const url = publicBase && row.status === 'ready' ? `${publicBase}/${row.objectKey}` : null;
            return (
              <article key={row.id} className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <div className="flex items-start gap-3">
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </a>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-xs text-white/40">
                      {row.status}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="break-all font-mono text-xs text-white/80">{row.objectKey}</p>
                    <p className="t-footnote mt-1 text-white/55">
                      {formatBytes(row.sizeBytes)} · {row.ownerEmail ?? row.userId}
                    </p>
                    <p className="t-footnote mt-0.5 tabular-nums text-white/45">
                      {formatAdminTimestamp(row.createdAt, locale)}
                    </p>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${row.status === 'ready' ? 'bg-emerald-500/15 text-emerald-200' : 'bg-amber-500/15 text-amber-200'}`}>
                    {row.status}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${referenced ? 'bg-sky-500/15 text-sky-200' : 'bg-amber-500/15 text-amber-200'}`}>
                    {referenced
                      ? [row.referencedInPosts ? (en ? 'Post' : '文章') : '', row.referencedInXhs ? (en ? 'RedNote' : '小红书') : ''].filter(Boolean).join(' + ')
                      : (en ? 'Orphan' : '未引用')}
                  </span>
                  <button
                    type="button"
                    disabled={busyId === row.id}
                    onClick={() => void remove(row)}
                    className={`ml-auto min-h-9 rounded-lg border px-3 py-1 text-xs disabled:opacity-50 ${
                      referenced
                        ? 'border-white/15 text-white/55 hover:border-red-400/35 hover:text-red-200'
                        : 'border-red-400/30 text-red-200 hover:bg-red-500/10'
                    }`}
                  >
                    {referenced ? (en ? 'Force delete' : '强删') : (en ? 'Delete' : '删除')}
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
