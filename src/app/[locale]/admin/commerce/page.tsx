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

  const [data, freeLicense] = await Promise.all([listCommerceOperations(session.userId), getSiteFreeLicenseState()]);
  return (
    <>
      <header className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="t-title-2">{t('title')}</h1>
          <Link href="/admin/pricing" className="inline-flex min-h-11 items-center text-sm font-semibold text-[color:var(--site-accent)]">
            {locale === 'en' ? 'Manage prices' : '价格管理'} →
          </Link>
        </div>
        <p className="mt-2 text-sm text-white/55">{t('description')}</p>
      </header>
      <div className="mt-8">
        <FreeLicenseToggle initialState={freeLicense} />
        {isSoftwareLicensingEnabled() && <SoftwareLicensePanel ownerId={session.userId} locale={locale} admin />}
        <CommerceManager initialOrders={data.orders} initialLicenses={data.licenses} />
      </div>
    </>
  );
}
