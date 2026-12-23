'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { formatAdminTimestamp } from '@/lib/admin-date';

export interface CronRunRecord {
  id: string;
  jobId: string;
  ok: boolean;
  durationMs: number | null;
  summary: string | null;
  adminEmail: string;
  createdAt: string;
}

const JOBS = [
  { id: 'daily-generate', zh: '日刊生成', en: 'Daily Fresh generate', descZh: '生成今日各栏目内容', descEn: 'Generate today’s daily editions' },
  { id: 'daily-remind', zh: '日刊提醒冻结', en: 'Daily reminder freeze', descZh: '冻结今日提醒快照', descEn: 'Freeze daily reminder snapshot' },
  { id: 'masters-sync', zh: '硕士申请同步', en: 'Masters sync', descZh: '同步已配置官方来源', descEn: 'Sync configured official sources' },
  { id: 'masters-deadlines', zh: '硕士截止提醒', en: 'Masters deadlines', descZh: '更新硕士提醒记录', descEn: 'Sync masters deadline notices' },
  { id: 'phd-sync', zh: '博士申请同步', en: 'PhD sync', descZh: '同步已配置博士官方源', descEn: 'Sync configured PhD sources' },
  { id: 'phd-deadlines', zh: '博士截止提醒', en: 'PhD deadlines', descZh: '更新博士提醒记录', descEn: 'Sync PhD deadline notices' },
  { id: 'pathfinder-sync', zh: 'Pathfinder 同步', en: 'Pathfinder sync', descZh: '拉取可信外部机会源', descEn: 'Fetch trusted opportunity sources' },
  { id: 'pathfinder-deadlines', zh: 'Pathfinder 截止提醒', en: 'Pathfinder deadlines', descZh: '发送收藏截止提醒（幂等）', descEn: 'Send deadline reminders (idempotent)' },
  { id: 'pass-expiry', zh: 'Pass 到期提醒', en: 'Pass expiry reminders', descZh: '按到期日幂等发信', descEn: 'Idempotent expiry reminder emails' },
  { id: 'admin-digest', zh: '管理员待办摘要', en: 'Admin pending digest', descZh: '有待办时发邮件通知管理员', descEn: 'Email admins when items are pending' },
] as const;

export default function CronJobsPanel({ initialRuns }: { initialRuns: CronRunRecord[] }) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const en = locale === 'en';
  const [runs, setRuns] = useState(initialRuns);
  const [busyJob, setBusyJob] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function trigger(jobId: string, label: string) {
    if (!window.confirm(en ? `Run "${label}" now?` : `确认立即补跑「${label}」？`)) return;
    setBusyJob(jobId);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/monitoring/cron', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
      });
      const data = await res.json().catch(() => null);
      const ok = res.ok && Boolean(data?.success);
      const summary = typeof data?.summary === 'string' ? data.summary : (data?.error || (en ? 'Request failed' : '执行失败'));
      setMessage({ ok, text: `${label}: ${summary}` });
      if (data?.finishedAt) {
        setRuns((curr) => [
          {
            id: `${jobId}-${Date.now()}`,
            jobId,
            ok,
            durationMs: typeof data.durationMs === 'number' ? data.durationMs : null,
            summary,
            adminEmail: en ? 'current admin' : '当前管理员',
            createdAt: data.finishedAt,
          },
          ...curr,
        ].slice(0, 30));
      }
    } catch {
      setMessage({ ok: false, text: en ? 'Request failed' : '请求失败，请稍后重试' });
    } finally {
      setBusyJob(null);
    }
  }

  return (
    <section className="mt-10 space-y-5" aria-labelledby="cron-jobs-heading">
      <div>
        <h2 id="cron-jobs-heading" className="t-title-3">
          {en ? 'Scheduled jobs & manual re-run' : '定时任务与手动补跑'}
        </h2>
        <p className="t-footnote mt-1 text-white/65">
          {en
            ? 'Triggers server-side handlers directly without exposing cron secrets. Every manual run is audited.'
            : '直接调用服务端任务函数，不暴露定时任务密钥；每次手动补跑均写入审计日志。'}
        </p>
      </div>

      {message && (
        <p
          role={message.ok ? 'status' : 'alert'}
          className={`sticky top-20 z-10 rounded-xl border px-4 py-3 text-sm backdrop-blur-md ${
            message.ok
              ? 'border-emerald-400/25 bg-[#0e1f19]/95 text-emerald-200'
              : 'border-amber-400/25 bg-[#231a10]/95 text-amber-100'
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {JOBS.map((job) => {
          const last = runs.find((run) => run.jobId === job.id);
          const label = en ? job.en : job.zh;
          return (
            <div key={job.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-white">{label}</p>
                  {last && (
                    <span className={`rounded-full px-2 py-0.5 text-xs ${last.ok ? 'bg-emerald-500/15 text-emerald-200' : 'bg-amber-500/15 text-amber-100'}`}>
                      {last.ok ? (en ? 'OK' : '成功') : (en ? 'Check' : '失败')}
                    </span>
                  )}
                </div>
                <p className="t-footnote mt-1 text-white/60">{en ? job.descEn : job.descZh}</p>
                {last && (
                  <p className="t-footnote mt-2 break-words text-white/50">
                    {formatAdminTimestamp(last.createdAt, locale)}
                    {last.durationMs !== null ? ` · ${(last.durationMs / 1000).toFixed(1)}s` : ''}
                    {last.summary ? ` · ${last.summary}` : ''}
                  </p>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={busyJob !== null}
                  onClick={() => void trigger(job.id, label)}
                  className="min-h-10 rounded-lg border border-white/15 px-3.5 py-1.5 text-sm text-violet-200 transition-colors hover:bg-white/10 disabled:opacity-50"
                >
                  {busyJob === job.id ? (en ? 'Running…' : '执行中…') : (en ? 'Run now' : '手动补跑')}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
