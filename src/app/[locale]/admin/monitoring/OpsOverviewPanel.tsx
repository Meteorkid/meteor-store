'use client';

import { useState, type FormEvent } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { formatAdminTimestamp } from '@/lib/admin-date';
import type { NewsletterLookupResult, NewsletterOverview } from '@/lib/newsletter';

export interface TvOpsBrief {
  members: number;
  watchTotal: number;
  active7d: number;
}

export default function OpsOverviewPanel({
  tvBrief,
  newsletter,
}: {
  tvBrief: TvOpsBrief;
  newsletter: NewsletterOverview;
}) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const en = locale === 'en';
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ email: string; lookup: NewsletterLookupResult } | null>(null);

  async function onLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = email.trim().toLowerCase();
    if (!target) return;
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`/api/admin/newsletter?email=${encodeURIComponent(target)}`);
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(typeof body?.error === 'string' ? body.error : (en ? 'Lookup failed' : '查询失败'));
      }
      if (!body?.configured) {
        setError(en ? 'Newsletter is not configured.' : 'Newsletter 尚未配置。');
        return;
      }
      setResult({ email: target, lookup: body.lookup as NewsletterLookupResult });
    } catch (err) {
      setError(err instanceof Error ? err.message : (en ? 'Lookup failed' : '查询失败'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label={en ? 'TV and Newsletter overview' : 'Meteor TV 与 Newsletter 概览'}
      className="mt-8 grid gap-4 md:grid-cols-2"
    >
      <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="t-title-3">{en ? 'Meteor TV brief' : 'Meteor TV 简报'}</h2>
          <Link
            href="/admin/users?filter=tv"
            className="inline-flex min-h-11 items-center rounded-lg border border-white/15 px-3 text-xs text-violet-200 transition-colors hover:bg-white/[0.06]"
          >
            {en ? 'View TV members' : '查看 TV 会员'}
          </Link>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3">
          <div>
            <dt className="t-footnote text-white/60">{en ? 'TV members' : 'TV 会员'}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-white">{tvBrief.members}</dd>
          </div>
          <div>
            <dt className="t-footnote text-white/60">{en ? 'Watch profiles' : '观看记录'}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-white">{tvBrief.watchTotal}</dd>
          </div>
          <div>
            <dt className="t-footnote text-white/60">{en ? 'Active (7d)' : '近 7 天活跃'}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-white">{tvBrief.active7d}</dd>
          </div>
        </dl>
      </article>

      <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
        <h2 className="t-title-3">{en ? 'Newsletter overview' : 'Newsletter 订阅概览'}</h2>
        {!newsletter.configured ? (
          <p className="mt-3 t-footnote text-white/70">
            {en ? 'Not configured (RESEND_API_KEY / RESEND_AUDIENCE_ID).' : '尚未配置（缺少 RESEND_API_KEY 或 RESEND_AUDIENCE_ID）。'}
          </p>
        ) : newsletter.error ? (
          <p className="mt-3 t-footnote text-amber-200">
            {en ? 'Unable to load subscriber counts right now.' : '暂无法读取 Resend 订阅统计。'}
          </p>
        ) : (
          <dl className="mt-5 grid grid-cols-3 gap-3">
            <div>
              <dt className="t-footnote text-white/60">{en ? 'Total' : '联系人'}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-white">
                {newsletter.total}{newsletter.hasMore ? '+' : ''}
              </dd>
            </div>
            <div>
              <dt className="t-footnote text-white/60">{en ? 'Subscribed' : '订阅中'}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-emerald-300">
                {newsletter.subscribed}{newsletter.hasMore ? '+' : ''}
              </dd>
            </div>
            <div>
              <dt className="t-footnote text-white/60">{en ? 'Unsubscribed' : '已退订'}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-white/70">
                {newsletter.unsubscribed}{newsletter.hasMore ? '+' : ''}
              </dd>
            </div>
          </dl>
        )}

        {newsletter.configured && (
          <form onSubmit={onLookup} className="mt-5 flex flex-wrap gap-2">
            <input
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={en ? 'Check subscriber email' : '查询单个邮箱订阅状态'}
              aria-label={en ? 'Subscriber email' : '订阅者邮箱'}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-background px-3 py-2 text-sm text-white placeholder:text-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            />
            <button
              type="submit"
              disabled={busy}
              className="min-h-11 shrink-0 rounded-xl border border-white/15 px-4 text-sm text-white transition-colors hover:bg-white/[0.06] disabled:opacity-50"
            >
              {busy ? (en ? 'Checking…' : '查询中…') : (en ? 'Check' : '查询')}
            </button>
          </form>
        )}

        {error && <p role="alert" className="mt-3 t-footnote text-red-300">{error}</p>}
        {result && (
          <p role="status" className="mt-3 t-footnote text-white/80">
            <span className="font-mono break-all">{result.email}</span>
            {' · '}
            {!result.lookup.exists
              ? (en ? 'Not found in audience' : '未在订阅列表中找到')
              : result.lookup.unsubscribed
                ? (en ? 'Unsubscribed' : '已退订')
                : (en ? 'Subscribed' : '订阅中')}
            {result.lookup.exists && result.lookup.createdAt
              ? ` · ${formatAdminTimestamp(result.lookup.createdAt, locale)}`
              : ''}
          </p>
        )}
      </article>
    </section>
  );
}
