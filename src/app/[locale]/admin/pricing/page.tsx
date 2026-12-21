import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { loadDashboard } from '@/lib/pricing/store';
import PriceManager from '@/components/admin/PriceManager';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const session = await getAdminPageSession();
  const t = await getTranslations({ locale });
  return {
    title: session && isAdminSession(session) ? t('AdminNav.pricing') : t('AdminCommercePage.metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export default async function AdminPricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const en = locale === 'en';
  const data = await loadDashboard().catch(() => null);
  return (
    <>
      <header className="mb-6">
        <h1 className="t-title-2">{en ? 'Manage prices' : '价格管理'}</h1>
        <p className="mt-2 text-sm leading-6 text-white/70">
          {en ? 'Each currency is priced independently. Existing orders keep their original amount.' : '人民币与美元独立定价，已生成的订单保留原金额。'}
        </p>
      </header>
      {data ? <PriceManager initial={data} locale={en ? 'en' : 'zh'} /> : (
        <p role="alert">{en ? 'Could not load prices. Refresh to retry.' : '无法获取价格，请刷新重试。'}</p>
      )}
    </>
  );
}
