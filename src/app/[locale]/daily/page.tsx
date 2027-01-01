import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DailyHub from '@/components/daily/DailyHub';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { getSession } from '@/lib/auth';
import { dailyDate, isDailyHistoryDate } from '@/lib/daily/types';
import { getDailyEditions, getDailyPreferencesState, getLatestPublishedDailyDates } from '@/lib/daily/service';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const title = isEn
    ? 'Daily Digest - AI News, Papers, English & Opportunities'
    : '每日一新 - AI 动态、英语阅读、论文与竞赛日报';
  const description = isEn
    ? 'A daily digest for developers and students covering AI news, arXiv papers, English practice, events, open source, competitions, and internships with 30-day archive.'
    : '每日自动更新的开发者与学生日刊，精选 AI 圈动态、arXiv 新论文、原创英语阅读、技术活动、开源项目、编程竞赛与实习岗位，支持自定义栏目与回看 30 天。';
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/daily`, locale }),
  };
}

export default async function DailyPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ date?: string | string[]; view?: string | string[] }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const today = dailyDate();
  const date = query.date ?? today;
  if (typeof date !== 'string' || !isDailyHistoryDate(date, today)) notFound();
  const session = await getSession();
  const [editionResult, preferencesResult, historyResult] = await Promise.allSettled([
    getDailyEditions(date),
    session ? getDailyPreferencesState(session.userId) : Promise.resolve({ preferences: null, revision: null }),
    getLatestPublishedDailyDates(date),
  ]);

  return (
    <div className="study-daily-page min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-12 pt-6 sm:pb-16 sm:pt-8">
        <DailyHub date={date} today={today} viewAll={query.view === 'all'} userId={session?.userId ?? null}
          editions={editionResult.status === 'fulfilled' ? editionResult.value : []}
          initialPreferences={preferencesResult.status === 'fulfilled' ? preferencesResult.value.preferences : null}
          initialPreferencesRevision={preferencesResult.status === 'fulfilled' ? preferencesResult.value.revision : null}
          previousPublishedDates={historyResult.status === 'fulfilled' ? historyResult.value : {}}
          previousPublishedDatesFailed={historyResult.status === 'rejected'}
          loadFailed={editionResult.status === 'rejected'} preferencesFailed={preferencesResult.status === 'rejected'} />
      </main>
      <Footer />
    </div>
  );
}
