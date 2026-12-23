'use client';
import { useState } from 'react';
import type { SiteFreeLicenseState } from '@/lib/free-license';
import { formatAdminTimestamp } from '@/lib/admin-date';

export default function FreeLicenseToggle({ initialState }: { initialState: SiteFreeLicenseState }) {
  const [state, setState] = useState(initialState);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const toggle = async () => {
    const next = !state.enabled;
    if (!window.confirm(next ? '确认开启全站限免？付费软件将可免费领取永久激活码，并自动发布公告。' : '确认结束全站限免？将恢复付费价格并自动发布公告，已领取权益不回收。')) return;
    setBusy(true); setError('');
    try {
      const res = await fetch('/api/admin/commerce', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'set-site-free-license', enabled: next }) });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error ?? '切换失败');
      setState(data.state);
    } catch (e) { setError(e instanceof Error ? e.message : '切换失败'); }
    finally { setBusy(false); }
  };
  return <section className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold text-white">全站限免</h2>
        <p className="mt-1 text-sm text-white/65">当前状态：{state.enabled ? '已开启' : '未开启'}{state.changedAt ? ` · ${formatAdminTimestamp(state.changedAt, 'zh')}` : ''}{state.changedBy ? ` · 操作者 ${state.changedBy}` : ''}</p>
        <p className="mt-1 text-sm text-white/50">状态保存在数据库；每次实际切换自动发布中英文公告并写入审计日志。</p>
        {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
      </div>
      <button disabled={busy} onClick={toggle} className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
        {busy ? '处理中…' : state.enabled ? '结束全站限免' : '开启全站限免'}
      </button>
    </div>
  </section>;
}
