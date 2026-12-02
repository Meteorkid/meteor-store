import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import LearnSubnav from '@/components/learn/LearnSubnav';
import { normalizeLearnScope } from '@/lib/learn-nav';
import Footer from '@/components/Footer';
import MastersHub from '@/components/masters/MastersHub';
import { mastersText } from '@/components/masters/text';
import { getSession } from '@/lib/auth';
import { localizeMastersRounds } from '@/lib/masters/localize';
import { defaultMastersYear } from '@/lib/masters/types';
import { getMastersRoundsByIds, getMastersWatches, listMastersRounds } from '@/lib/masters/service';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = mastersText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: copy.title,
    description: copy.description,
    ...buildOpenGraphMetadata({ title: copy.title, description: copy.description, path: `/${locale}/masters`, locale }),
  };
}

export default async function MastersPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ year?: string | string[]; scope?: string | string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const now = new Date();
  const yearText = query.year ?? String(defaultMastersYear(now));
  if (typeof yearText !== 'string' || !/^\d{4}$/.test(yearText)) notFound();
  const year = Number(yearText);
  if (year < 2020 || year > 2100) notFound();
  const initialScope = normalizeLearnScope(query.scope);
  const session = await getSession();
  const [roundsResult, watchesResult] = await Promise.allSettled([
    listMastersRounds(year), session ? getMastersWatches(session.userId) : Promise.resolve([]),
  ]);
  const watches = watchesResult.status === 'fulfilled' ? watchesResult.value : [];
  const [watchedRoundsResult] = await Promise.allSettled([
    watches.length ? getMastersRoundsByIds(watches.map(watch => watch.roundId)) : Promise.resolve([]),
  ]);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const rounds = roundsResult.status === 'fulfilled' ? localizeMastersRounds(roundsResult.value, typedLocale) : [];
  const watchedRounds = watchedRoundsResult.status === 'fulfilled' ? localizeMastersRounds(watchedRoundsResult.value, typedLocale) : [];

  return <div className="min-h-screen bg-black text-white">
    <Header />
    <LearnSubnav year={String(year)} scope={initialScope} hideMobileSecondary />
    <main className="container mx-auto px-4 pb-10 pt-2 sm:pb-12">
      <MastersHub
        year={year}
        initialScope={initialScope}
        nowIso={now.toISOString()}
        userId={session?.userId ?? null}
        rounds={rounds}
        initialWatches={watches} watchedRounds={watchedRounds}
        loadFailed={roundsResult.status === 'rejected'} watchesFailed={watchesResult.status === 'rejected' || watchedRoundsResult.status === 'rejected'} />
    </main>
    <Footer />
  </div>;
}
