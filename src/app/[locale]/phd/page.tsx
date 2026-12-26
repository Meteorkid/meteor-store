import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import LearnSubnav from '@/components/learn/LearnSubnav';
import { normalizeLearnScope } from '@/lib/learn-nav';
import Footer from '@/components/Footer';
import MastersHub from '@/components/masters/MastersHub';
import { getSession } from '@/lib/auth';
import { defaultMastersYear } from '@/lib/masters/types';
import { getPhdRoundsByIds, getPhdWatches, listPhdRounds } from '@/lib/phd/service';
import { getAdmissionsShortlistKeys } from '@/lib/admissions/workspace-service';
import { localizeMastersRounds } from '@/lib/masters/localize';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const title = isEn
    ? 'PhD Application Calendar - Programmes, Funding & Deadlines'
    : '博士申请日历 - 研究型项目、奖学金与材料截止';
  const description = isEn
    ? 'Track verified CS and AI research PhD programmes, scholarship dates, and document deadlines across Hong Kong, Macao, Singapore, the UK, and Australia.'
    : '优先核验港新澳英等地区计算机与人工智能研究型博士项目，分开记录申请、奖学金与材料截止时间，协助规划导师联系与选校对比。';
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/phd`, locale }),
  };
}

export default async function PhdPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ year?: string | string[]; scope?: string | string[]; view?: string | string[] }>;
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
  const viewText = Array.isArray(query.view) ? query.view[0] : query.view;
  const initialView = viewText === 'time' || viewText === 'schools' ? viewText : initialScope === 'mine' ? 'time' : 'schools';
  const session = await getSession();
  const [roundsResult, watchesResult, shortlistResult] = await Promise.allSettled([
    listPhdRounds(year), session ? getPhdWatches(session.userId) : Promise.resolve([]),
    session ? getAdmissionsShortlistKeys('phd', session.userId) : Promise.resolve([]),
  ]);
  const watches = watchesResult.status === 'fulfilled' ? watchesResult.value : [];
  const initialShortlistKeys = shortlistResult.status === 'fulfilled' ? shortlistResult.value : [];
  const [watchedRoundsResult] = await Promise.allSettled([
    watches.length ? getPhdRoundsByIds(watches.map(watch => watch.roundId)) : Promise.resolve([]),
  ]);

  const rounds = localizeMastersRounds(roundsResult.status === 'fulfilled' ? roundsResult.value : [], locale);
  const watchedRounds = localizeMastersRounds(watchedRoundsResult.status === 'fulfilled' ? watchedRoundsResult.value : [], locale);

  return <div className="min-h-screen bg-black text-white">
    <Header />
    <LearnSubnav year={String(year)} scope={initialScope} hideMobileSecondary />
    <main className="container mx-auto px-4 pb-10 pt-2 sm:pb-12">
      <MastersHub
          kind="phd"
          year={year}
          initialScope={initialScope}
          initialView={initialView}
          nowIso={now.toISOString()}
          userId={session?.userId ?? null}
          rounds={rounds}
          initialWatches={watches} watchedRounds={watchedRounds} initialShortlistKeys={initialShortlistKeys}
        loadFailed={roundsResult.status === 'rejected'} watchesFailed={watchesResult.status === 'rejected' || watchedRoundsResult.status === 'rejected'} />
    </main>
    <Footer />
  </div>;
}
