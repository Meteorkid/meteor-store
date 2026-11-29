import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import LearnShell from '@/components/learn/LearnShell';
import { normalizeLearnScope } from '@/lib/learn-nav';
import Footer from '@/components/Footer';
import MastersHub from '@/components/masters/MastersHub';
import { phdText } from '@/components/masters/text';
import { getSession } from '@/lib/auth';
import { defaultMastersYear } from '@/lib/masters/types';
import { getPhdRoundsByIds, getPhdWatches, listPhdRounds } from '@/lib/phd/service';
import { localizeMastersRounds } from '@/lib/masters/localize';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = phdText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: copy.title,
    description: copy.description,
    ...buildOpenGraphMetadata({ title: copy.title, description: copy.description, path: `/${locale}/phd`, locale }),
  };
}

export default async function PhdPage({ params, searchParams }: {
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
    listPhdRounds(year), session ? getPhdWatches(session.userId) : Promise.resolve([]),
  ]);
  const watches = watchesResult.status === 'fulfilled' ? watchesResult.value : [];
  const [watchedRoundsResult] = await Promise.allSettled([
    watches.length ? getPhdRoundsByIds(watches.map(watch => watch.roundId)) : Promise.resolve([]),
  ]);

  const rounds = localizeMastersRounds(roundsResult.status === 'fulfilled' ? roundsResult.value : [], locale);
  const watchedRounds = localizeMastersRounds(watchedRoundsResult.status === 'fulfilled' ? watchedRoundsResult.value : [], locale);

  return <div className="min-h-screen bg-black text-white">
    <Header />
    <LearnShell>
      <main className="container mx-auto px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
        <MastersHub
          hideKindSwitch
          kind="phd"
          year={year}
          initialScope={initialScope}
          nowIso={now.toISOString()}
          userId={session?.userId ?? null}
          rounds={rounds}
          initialWatches={watches} watchedRounds={watchedRounds}
          loadFailed={roundsResult.status === 'rejected'} watchesFailed={watchesResult.status === 'rejected' || watchedRoundsResult.status === 'rejected'} />
      </main>
    </LearnShell>
    <Footer />
  </div>;
}
