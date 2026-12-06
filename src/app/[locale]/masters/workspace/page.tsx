import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LearnShell from '@/components/learn/LearnShell';
import MastersWorkspace, { type WorkspaceTab } from '@/components/masters/workspace/MastersWorkspace';
import { buildProgrammeCards } from '@/lib/admissions/programme';
import { getAdmissionsProgrammeProfiles, getAdmissionsSupervisors, getAdmissionsWorkspace } from '@/lib/admissions/workspace-service';
import { EMPTY_ADMISSIONS_WORKSPACE } from '@/lib/admissions/workspace-types';
import { getSession } from '@/lib/auth';
import { localizeMastersRounds } from '@/lib/masters/localize';
import { defaultMastersYear } from '@/lib/masters/types';
import { listMastersRounds } from '@/lib/masters/service';
import { mastersCatalogue } from '@/data/masters-catalogue';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { workspaceText } from '@/components/masters/workspace/text';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = workspaceText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: copy.title,
    description: copy.description,
    ...buildOpenGraphMetadata({ title: copy.title, description: copy.description, path: `/${locale}/masters/workspace`, locale }),
  };
}

function tabFrom(value: string | string[] | undefined): WorkspaceTab {
  const text = Array.isArray(value) ? value[0] : value;
  return text === 'fit' || text === 'plan' || text === 'supervisors' || text === 'applications' ? text : 'shortlist';
}

export default async function MastersWorkspacePage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ year?: string | string[]; tab?: string | string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const now = new Date();
  const yearText = query.year ?? String(defaultMastersYear(now));
  if (typeof yearText !== 'string' || !/^\d{4}$/.test(yearText)) notFound();
  const year = Number(yearText);
  if (year < 2020 || year > 2100) notFound();
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const session = await getSession();

  const [roundsResult, profilesResult, supervisorsResult, workspaceResult] = await Promise.allSettled([
    listMastersRounds(year),
    getAdmissionsProgrammeProfiles('masters'),
    getAdmissionsSupervisors('masters'),
    getAdmissionsWorkspace('masters', session?.userId ?? null),
  ]);
  const rounds = roundsResult.status === 'fulfilled' ? localizeMastersRounds(roundsResult.value, typedLocale) : [];
  const profiles = profilesResult.status === 'fulfilled' ? profilesResult.value : [];
  const supervisors = supervisorsResult.status === 'fulfilled' ? supervisorsResult.value : [];
  const workspace = workspaceResult.status === 'fulfilled' ? workspaceResult.value : EMPTY_ADMISSIONS_WORKSPACE;
  const programmes = buildProgrammeCards(rounds, profiles, 'masters', now, mastersCatalogue);

  return <div className="min-h-screen bg-black text-white">
    <Header />
    <LearnShell>
      <main className="container mx-auto max-w-7xl px-4 pb-10 pt-6 sm:pb-12 sm:pt-8">
        <MastersWorkspace
          kind="masters"
          year={year}
          nowIso={now.toISOString()}
          programmes={programmes}
          supervisors={supervisors}
          workspace={workspace}
          userId={session?.userId ?? null}
          initialTab={tabFrom(query.tab)}
          loadFailed={roundsResult.status === 'rejected' || profilesResult.status === 'rejected'
            || supervisorsResult.status === 'rejected' || workspaceResult.status === 'rejected'}
        />
      </main>
    </LearnShell>
    <Footer />
  </div>;
}
