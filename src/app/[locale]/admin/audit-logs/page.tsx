import type { Metadata } from 'next';
import mobile from '@/components/admin/AdminMobile.module.css';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { AUDIT_LOG_PAGE_SIZE, queryAdminAuditLogs } from '@/lib/admin-audit';
import { formatAdminTimestamp } from '@/lib/admin-date';
import { Link } from '@/i18n/navigation';

function resolveTargetHref(targetType: string | null, targetId: string | null): string | null {
  if (!targetType || !targetId) return null;
  if (targetType === 'post') return `/blog/submit?id=${encodeURIComponent(targetId)}&admin=1`;
  if (targetType === 'comment') return `/admin/comments#comment-${encodeURIComponent(targetId)}`;
  if (targetType === 'report') return '/admin/reports';
  if (targetType === 'user') return `/admin/users?q=${encodeURIComponent(targetId)}`;
  if (targetType === 'order') return `/admin/commerce#order-${encodeURIComponent(targetId)}`;
  if (targetType === 'license') return '/admin/commerce#licenses';
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminAuditLogsPage' });
  const session = await getAdminPageSession();
  const allowed = session && isAdminSession(session);
  return {
    title: allowed ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export const dynamic = 'force-dynamic';

function formatTime(iso: string, locale: string): string {
  return formatAdminTimestamp(iso, locale);
}

function formatDetail(detail: Record<string, unknown> | null): string {
  if (!detail) return '';
  try {
    return JSON.stringify(detail);
  } catch {
    return '';
  }
}

export default async function AdminAuditLogsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ adminEmail?: string; action?: string; targetId?: string; page?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminAuditLogsPage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const resolved = searchParams ? await searchParams : {};
  const adminEmail = resolved.adminEmail?.trim() ?? '';
  const action = resolved.action?.trim() ?? '';
  const targetId = resolved.targetId?.trim() ?? '';
  const currentPage = Math.max(Number(resolved.page) || 1, 1);

  const pageSize = Math.min(AUDIT_LOG_PAGE_SIZE, 50);
  const result = await queryAdminAuditLogs({
    adminEmail: adminEmail || undefined,
    action: action || undefined,
    targetId: targetId || undefined,
    page: currentPage,
    pageSize,
  });
  const logs = result.logs;
  const totalPages = Math.max(Math.ceil(result.total / result.pageSize), 1);

  const buildQs = (overrides: Record<string, string | number | undefined>) => {
    const qs = new URLSearchParams();
    const merged = { adminEmail, action, targetId, ...overrides };
    for (const [k, v] of Object.entries(merged)) {
      if (v !== undefined && String(v).trim()) qs.set(k, String(v).trim());
    }
    const text = qs.toString();
    return text ? `?${text}` : '';
  };

  return (
    <>
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="t-title-2">{t('title')}</h1>
          <p className="t-footnote mt-2 text-white/60">
            {t('subtitle', { count: result.total })}
          </p>
        </div>
        <a
          href={`/api/admin/audit-logs${buildQs({ format: 'csv', page: undefined })}`}
          className="inline-flex min-h-10 items-center rounded-xl border border-white/15 px-3.5 py-2 text-sm text-violet-200 transition-colors hover:bg-white/10"
        >
          {t('exportCsv')}
        </a>
      </header>

      <form method="get" className="mb-6 grid gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:grid-cols-4">
        <input
          name="adminEmail"
          defaultValue={adminEmail}
          placeholder={t('filterAdminPlaceholder')}
          aria-label={t('colAdmin')}
          className="min-h-10 min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white placeholder:text-white/40 focus:border-violet-400 focus:outline-none"
        />
        <input
          name="action"
          defaultValue={action}
          placeholder={t('filterActionPlaceholder')}
          aria-label={t('colAction')}
          className="min-h-10 min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white placeholder:text-white/40 focus:border-violet-400 focus:outline-none"
        />
        <input
          name="targetId"
          defaultValue={targetId}
          placeholder={t('filterTargetPlaceholder')}
          aria-label={t('colTarget')}
          className="min-h-10 min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white placeholder:text-white/40 focus:border-violet-400 focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="min-h-10 flex-1 rounded-xl bg-violet-600 px-3 text-sm font-medium text-white hover:bg-violet-500"
          >
            {t('filterApply')}
          </button>
          {(adminEmail || action || targetId) && (
            <Link
              href="/admin/audit-logs"
              className="inline-flex min-h-10 items-center rounded-xl border border-white/15 px-3 text-sm text-white/70 hover:bg-white/10"
            >
              {t('filterClear')}
            </Link>
          )}
        </div>
      </form>

      {logs.length === 0 ? (
        <p className="t-body mt-8 text-white/60">{t('empty')}</p>
      ) : (
        <div className={`mt-8 overflow-x-auto rounded-2xl border border-white/[0.07] bg-white/[0.02] ${mobile.tableShell}`}>
          <table role="table" className={`w-full min-w-[720px] text-left text-sm ${mobile.responsiveTable}`}>
            <thead role="rowgroup">
              <tr role="row" className="border-b border-white/[0.07] text-white/60">
                <th className="t-footnote px-4 py-3">{t('colTime')}</th>
                <th className="t-footnote px-4 py-3">{t('colAdmin')}</th>
                <th className="t-footnote px-4 py-3">{t('colAction')}</th>
                <th className="t-footnote px-4 py-3">{t('colTarget')}</th>
                <th className="t-footnote px-4 py-3">{t('colDetail')}</th>
                <th className="t-footnote px-4 py-3">IP</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {logs.map((log) => (
                <tr role="row"
                  key={log.id}
                  className="border-b border-white/[0.04] text-white/70 last:border-b-0"
                >
                  <td role="cell" data-label={t('colTime')} className="whitespace-nowrap px-4 py-3 font-mono text-xs text-white/60"><div>
                    {formatTime(log.createdAt, locale)}
                  </div></td>
                  <td role="cell" data-label={t('colAdmin')} className="px-4 py-3"><div>{log.adminEmail}</div></td>
                  <td role="cell" data-label={t('colAction')} className="px-4 py-3"><div>
                    <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs text-white/80">
                      {log.action}
                    </code>
                  </div></td>
                  <td role="cell" data-label={t('colTarget')} className="px-4 py-3 font-mono text-xs"><div>
                    {(() => {
                      if (!log.targetType) return '—';
                      const label = `${log.targetType}:${log.targetId ?? ''}`;
                      const href = resolveTargetHref(log.targetType, log.targetId);
                      return href ? (
                        <Link href={href} className="text-violet-200 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-100">
                          {label}
                        </Link>
                      ) : label;
                    })()}
                  </div></td>
                  <td role="cell" data-label={t('colDetail')} className="max-w-[240px] truncate px-4 py-3 font-mono text-xs text-white/60"><div>
                    {log.detail ? <details><summary className="cursor-pointer text-violet-200">{t('viewDetail')}</summary><p className="mt-2 whitespace-pre-wrap break-all">{formatDetail(log.detail)}</p></details> : '—'}
                  </div></td>
                  <td role="cell" data-label="IP" className="whitespace-nowrap px-4 py-3 font-mono text-xs text-white/60"><div>
                    {log.ip ?? '—'}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {result.page > 1 ? (
            <Link
              href={`/admin/audit-logs${buildQs({ page: result.page - 1 })}`}
              className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 text-sm text-white hover:bg-white/10"
            >
              {t('prevPage')}
            </Link>
          ) : (
            <span className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-3.5 text-sm text-white/35">{t('prevPage')}</span>
          )}
          <span className="t-footnote tabular-nums text-white/60">
            {t('pageIndicator', { page: result.page, pages: totalPages })}
          </span>
          {result.page < totalPages ? (
            <Link
              href={`/admin/audit-logs${buildQs({ page: result.page + 1 })}`}
              className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 text-sm text-white hover:bg-white/10"
            >
              {t('nextPage')}
            </Link>
          ) : (
            <span className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-3.5 text-sm text-white/35">{t('nextPage')}</span>
          )}
        </div>
      )}
    </>
  );
}
