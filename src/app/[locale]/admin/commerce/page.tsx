import { formatMinor } from '@/lib/creem-refunds/money';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import CommerceManager from '@/components/CommerceManager';
import { isAdminSession } from '@/lib/admin';
import { getCommerceInsights, listCommerceOperations } from '@/lib/admin-commerce';
import { getAdminPageSession } from '@/lib/admin-session';
import SoftwareLicensePanel from '@/components/SoftwareLicensePanel';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import FreeLicenseToggle from '@/components/FreeLicenseToggle';
import mobile from '@/components/admin/AdminMobile.module.css';
import { formatAdminTimestamp } from '@/lib/admin-date';
import { Link } from '@/i18n/navigation';
import { getSiteFreeLicenseState } from '@/lib/free-license';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminCommercePage' });
  const session = await getAdminPageSession();
  return {
    title: session && isAdminSession(session) ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export default async function AdminCommercePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ q?: string; status?: string; method?: string; page?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminCommercePage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const resolved = searchParams ? await searchParams : {};
  const q = resolved.q?.trim() ?? '';
  const status = resolved.status?.trim() ?? '';
  const method = resolved.method?.trim() ?? '';
  const page = Math.max(Number(resolved.page) || 1, 1);
  const pageSize = 50;

  const licensingEnabled = isSoftwareLicensingEnabled();
  const [data, insights, freeLicense] = await Promise.all([
    listCommerceOperations(session.userId, undefined, { query: q || undefined, status: status || undefined, method: method || undefined, page, pageSize }),
    getCommerceInsights(q || undefined),
    getSiteFreeLicenseState(),
  ]);
  const totalPages = Math.max(Math.ceil(data.orderTotal / data.pageSize), 1);
  const buildQs = (overrides: Record<string, string | number | undefined>) => {
    const qs = new URLSearchParams();
    const merged = { q, status, method, ...overrides };
    for (const [k, v] of Object.entries(merged)) {
      if (v !== undefined && String(v).trim()) qs.set(k, String(v).trim());
    }
    const text = qs.toString();
    return text ? `?${text}` : '';
  };

  const { summary } = insights;
  const formatCny = (val: number) => `¥${Number.isInteger(val) ? val : val.toFixed(2)}`;
  const formatUsd = (minor: number) => `$${(minor / 100).toFixed(2)}`;

  return (
    <>
      <header className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="t-title-2">{t('title')}</h1>
          <Link href="/admin/pricing" className="inline-flex min-h-11 items-center text-sm font-semibold text-[color:var(--site-accent)]">
            {locale === 'en' ? 'Manage prices' : '价格管理'} →
          </Link>
        </div>
        <p className="mt-2 text-sm text-white/55">{t('description')}</p>
      </header>
      <section aria-label={t('summaryTitle')} className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{t('summaryCnyPaid')}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{formatCny(summary.cnyPaidTotal)}</p>
          <p className="t-footnote mt-1 text-white/50">{t('summaryRefunded', { amount: formatCny(summary.cnyRefundedTotal) })}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{t('summaryUsdPaid')}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{formatUsd(summary.usdPaidMinorTotal)}</p>
          {summary.internationalRefunds.map(({ currency, minor }) => (
            <p key={currency} className="t-footnote mt-1 text-white/60">
              {t('summaryRefunded', { amount: formatMinor(minor, currency) })}
            </p>
          ))}
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{t('summaryCounts')}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{summary.cnyPaidCount + summary.usdPaidCount}</p>
          <p className="t-footnote mt-1 text-white/50">{t('summaryFree', { count: summary.freeCount })} · {t('summaryGifts', { count: summary.giftCount })}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
          <p className="t-footnote text-white/60">{t('summarySoftware')}</p>
          <p className="t-title-3 mt-1 tabular-nums text-white">{summary.softwareCodeCount}</p>
          <p className="t-footnote mt-1 text-white/50">{t('summaryTrials', { count: summary.trialCount })}</p>
        </div>
      </section>
      {summary.deliveryFailedCount > 0 && (
        <Link href="/admin/commerce?status=delivery-failed" className="mb-4 flex min-h-11 items-center rounded-xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-sm text-amber-100">
          {t('deliveryReview', { count: summary.deliveryFailedCount })} →
        </Link>
      )}
      <nav aria-label={t('title')} className="mb-6 flex flex-wrap gap-2">
        <a href="#free-toggle" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('jumpFreeToggle')}</a>
        {licensingEnabled && (
          <a href="#software-licenses" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('jumpSoftwareLicenses')}</a>
        )}
        <a href="#orders" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('ordersTitle')} ({data.orderTotal})</a>
        <a href="#licenses" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('licensesTitle')} ({data.licenses.length})</a>
        <a href="#software-codes" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('softwareCodesTitle')} ({summary.softwareCodeCount})</a>
        <a href="#software-trials" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('softwareTrialsTitle')} ({summary.trialCount})</a>
      </nav>
      <div className="space-y-8">
        <div id="free-toggle" className="scroll-mt-24">
          <FreeLicenseToggle initialState={freeLicense} />
        </div>
        {licensingEnabled && (
          <div id="software-licenses" className="scroll-mt-24">
            <SoftwareLicensePanel ownerId={session.userId} locale={locale} admin />
          </div>
        )}
        <form method="get" action="#orders" className="grid gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:grid-cols-4">
          <input
            name="q"
            defaultValue={q}
            placeholder={t('filterPlaceholder')}
            aria-label={t('filterPlaceholder')}
            className="min-h-10 min-w-0 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white placeholder:text-white/40 focus:border-violet-400 focus:outline-none"
          />
          <select
            name="status"
            defaultValue={status}
            aria-label={t('payment')}
            className="min-h-10 rounded-xl border border-white/10 bg-black/60 px-3 text-sm text-white focus:border-violet-400 focus:outline-none"
          >
            <option value="">{t('filterAllStatus')}</option>
            <option value="positive">{t('summaryCounts')}</option>
            <option value="paid">{t('allCompleted')}</option>
            <option value="delivery-failed">{t('delivery_failed')}</option>
            <option value="pending">{t('status_pending')}</option>
            <option value="failed">{t('status_failed')}</option>
            <option value="refunded">{t('status_refunded')}</option>
            <option value="revoked">{t('status_revoked')}</option>
          </select>
          <select
            name="method"
            defaultValue={method}
            aria-label={t('filterMethodLabel')}
            className="min-h-10 rounded-xl border border-white/10 bg-black/60 px-3 text-sm text-white focus:border-violet-400 focus:outline-none"
          >
            <option value="">{t('filterAllMethod')}</option>
            <option value="alipay">{t('method_alipay')}</option>
            <option value="wechat">{t('method_wechat')}</option>
            <option value="creem">Creem</option>
            <option value="free">{t('method_free')}</option>
            <option value="gift">{t('method_gift')}</option>
          </select>
          <div className="flex items-center gap-2">
            <button type="submit" className="min-h-10 flex-1 rounded-xl bg-violet-600 px-3 text-sm font-medium text-white hover:bg-violet-500">
              {t('filterApply')}
            </button>
            {(q || status || method) && (
              <Link href="/admin/commerce#orders" className="inline-flex min-h-10 items-center rounded-xl border border-white/15 px-3 text-sm text-white/70 hover:bg-white/10">
                {t('filterClear')}
              </Link>
            )}
          </div>
        </form>
        <CommerceManager initialOrders={data.orders} initialLicenses={data.licenses} />
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4">
            {data.page > 1 ? (
              <Link href={`/admin/commerce${buildQs({ page: data.page - 1 })}#orders`} className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 text-sm text-white hover:bg-white/10">
                {t('prevPage')}
              </Link>
            ) : (
              <span className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-3.5 text-sm text-white/35">{t('prevPage')}</span>
            )}
            <span className="t-footnote tabular-nums text-white/60">{t('pageIndicator', { page: data.page, pages: totalPages })}</span>
            {data.page < totalPages ? (
              <Link href={`/admin/commerce${buildQs({ page: data.page + 1 })}#orders`} className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 text-sm text-white hover:bg-white/10">
                {t('nextPage')}
              </Link>
            ) : (
              <span className="inline-flex min-h-10 items-center rounded-lg border border-white/10 px-3.5 text-sm text-white/35">{t('nextPage')}</span>
            )}
          </div>
        )}
        <section id="software-codes" className="scroll-mt-24">
          <h2 className="t-title-3 mb-4">{t('softwareCodesTitle')}</h2>
          {insights.softwareCodes.length === 0 ? (
            <p className="py-6 text-sm text-white/55">{t('licensesEmpty')}</p>
          ) : (
            <div className={`overflow-x-auto rounded-2xl border border-white/[0.07] bg-white/[0.02] ${mobile.tableShell}`}>
              <table role="table" className={`w-full min-w-[680px] text-left text-sm ${mobile.responsiveTable}`}>
                <thead role="rowgroup">
                  <tr role="row" className="border-b border-white/10 text-white/60 t-footnote">
                    <th className="px-4 py-3 font-medium">{t('colProduct')}</th>
                    <th className="px-3 py-3 font-medium">{t('colEmail')}</th>
                    <th className="px-3 py-3 font-medium">{t('colCode')}</th>
                    <th className="px-3 py-3 font-medium">{t('colKindSource')}</th>
                    <th className="px-4 py-3 font-medium">{t('colTime')}</th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {insights.softwareCodes.map((row) => (
                    <tr role="row" key={row.id} className="border-b border-white/5 last:border-b-0">
                      <td role="cell" data-label={t('colProduct')} className="px-4 py-3"><div>{row.productId}</div></td>
                      <td role="cell" data-label={t('colEmail')} className="px-3 py-3 text-white/75"><div>{row.email}</div></td>
                      <td role="cell" data-label={t('colCode')} className="px-3 py-3 font-mono text-xs text-emerald-300 select-all"><div>{row.code}</div></td>
                      <td role="cell" data-label={t('colKindSource')} className="px-3 py-3 text-xs text-white/70"><div>{row.kind} / {row.sourceType}</div></td>
                      <td role="cell" data-label={t('colTime')} className="whitespace-nowrap px-4 py-3 font-mono text-xs text-white/60"><div>{formatAdminTimestamp(row.grantedAt, locale)}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section id="software-trials" className="scroll-mt-24">
          <h2 className="t-title-3 mb-4">{t('softwareTrialsTitle')}</h2>
          {insights.softwareTrials.length === 0 ? (
            <p className="py-6 text-sm text-white/55">{t('trialsEmpty')}</p>
          ) : (
            <div className={`overflow-x-auto rounded-2xl border border-white/[0.07] bg-white/[0.02] ${mobile.tableShell}`}>
              <table role="table" className={`w-full min-w-[520px] text-left text-sm ${mobile.responsiveTable}`}>
                <thead role="rowgroup">
                  <tr role="row" className="border-b border-white/10 text-white/60 t-footnote">
                    <th className="px-4 py-3 font-medium">{t('colProduct')}</th>
                    <th className="px-3 py-3 font-medium">{t('colDevice')}</th>
                    <th className="px-4 py-3 font-medium">{t('colTime')}</th>
                  </tr>
                </thead>
                <tbody role="rowgroup">
                  {insights.softwareTrials.map((row) => (
                    <tr role="row" key={row.id} className="border-b border-white/5 last:border-b-0">
                      <td role="cell" data-label={t('colProduct')} className="px-4 py-3"><div>{row.productId}</div></td>
                      <td role="cell" data-label={t('colDevice')} className="px-3 py-3 font-mono text-xs text-white/75"><div>{row.deviceId}</div></td>
                      <td role="cell" data-label={t('colTime')} className="whitespace-nowrap px-4 py-3 font-mono text-xs text-white/60"><div>{formatAdminTimestamp(row.startedAt, locale)}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
