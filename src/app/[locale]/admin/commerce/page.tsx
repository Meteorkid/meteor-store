import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import CommerceManager from '@/components/CommerceManager';
import { isAdminSession } from '@/lib/admin';
import { listCommerceOperations } from '@/lib/admin-commerce';
import { getAdminPageSession } from '@/lib/admin-session';
import SoftwareLicensePanel from '@/components/SoftwareLicensePanel';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import FreeLicenseToggle from '@/components/FreeLicenseToggle';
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

export default async function AdminCommercePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminCommercePage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const licensingEnabled = isSoftwareLicensingEnabled();
  const [data, freeLicense] = await Promise.all([listCommerceOperations(session.userId), getSiteFreeLicenseState()]);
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
      <nav aria-label={t('title')} className="mb-6 flex flex-wrap gap-2">
        <a href="#free-toggle" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('jumpFreeToggle')}</a>
        {licensingEnabled && (
          <a href="#software-licenses" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('jumpSoftwareLicenses')}</a>
        )}
        <a href="#orders" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('ordersTitle')} ({data.orders.length})</a>
        <a href="#licenses" className="inline-flex min-h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white">{t('licensesTitle')} ({data.licenses.length})</a>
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
        <CommerceManager initialOrders={data.orders} initialLicenses={data.licenses} />
      </div>
    </>
  );
}
