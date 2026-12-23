import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import FeedbackManager from '@/components/FeedbackManager';
import DanmakuRanking from '@/components/DanmakuRanking';
import { isAdminSession } from '@/lib/admin';
import { listDanmakuRanking, listFeedback } from '@/lib/admin-feedback';
import { getAdminPageSession } from '@/lib/admin-session';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminFeedbackPage' });
  const session = await getAdminPageSession();
  return {
    title: session && isAdminSession(session) ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export default async function AdminFeedbackPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ status?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminFeedbackPage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const resolvedSearch = searchParams ? await searchParams : {};
  const s = resolvedSearch.status;
  const initialStatus = s === 'pending' || s === 'resolved' || s === 'dismissed' ? s : '';

  const feedback = await listFeedback();
  const ranking = await listDanmakuRanking();
  return (
    <>
      <header className="mb-8">
        <h1 className="t-title-2">{t('title')}</h1>
        <p className="mt-2 text-sm text-white/55">{t('description')}</p>
      </header>
      <div className="mt-8 space-y-8">
        <DanmakuRanking entries={ranking} locale={locale} />
        <FeedbackManager initialFeedback={feedback} initialStatus={initialStatus} />
      </div>
    </>
  );
}
