import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getSession } from '@/lib/auth';
import { listListeningTests, listListeningLessons } from '@/lib/ielts-listening/catalog';
import { getListeningPracticeOverview } from '@/lib/ielts-listening/attempts';
import { paginateListeningTests, parseListeningPageParam } from '@/lib/ielts-listening/pagination';
import { listeningText } from '@/components/ielts-listening/listening-text';
import { SITE_URL } from '@/lib/constants';
import { buildOpenGraphMetadata, safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

/**
 * 听力题库：按套题分组，每套四个 Part。卡片上给出题型、原文词数、是否有合成录音，
 * 登录后再补每篇的练习次数、整篇最好分与仍答错的题（直接进错题重练）。
 * 套题按页铺开，?page=N（1 起）；越界归一：小于 1 取第 1 页，超出取末页。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = listeningText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    robots: { index: true, follow: true },
    ...buildOpenGraphMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: `/${locale}/study/ielts/listening`,
      locale,
    }),
  };
}

function estimateMinutes(wordCount: number): number {
  return Math.max(2, Math.round(wordCount / 140));
}

function libraryHref(page: number, part: number): string {
  const params = new URLSearchParams();
  if (part > 0) params.set('part', String(part));
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/study/ielts/listening?${query}` : '/study/ielts/listening';
}

export default async function ListeningLibraryPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = listeningText[typedLocale];

  const tests = listListeningTests();
  const lessons = listListeningLessons();
  const totalQuestions = lessons.length * 10;

  const query = await searchParams;
  const requestedPart = Number.parseInt(String(Array.isArray(query.part) ? query.part[0] : query.part ?? ''), 10);
  const part = [1, 2, 3, 4].includes(requestedPart) ? requestedPart : 0;
  const { items: visibleTests, page, totalPages } = paginateListeningTests(tests, parseListeningPageParam(query.page));
  const pageHref = (target: number) => libraryHref(target, part);

  const session = await getSession();
  const overview = session
    ? await getListeningPracticeOverview(session.userId, 50).catch(() => null)
    : null;
  const wrongByLesson = new Map((overview?.wrongBook ?? []).map(entry => [entry.lessonSlug, entry] as const));
  const bestFull = Math.max(0, ...(overview?.wrongBook ?? []).map(entry => entry.bestFullScore ?? 0));

  const boundaryClass = 'inline-flex min-h-11 items-center rounded-xl border border-white/10 px-4 text-sm font-semibold text-white/35';
  const buttonClass = 'inline-flex min-h-11 items-center rounded-xl border border-white/10 px-4 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10';
  const numberClass = 'inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 px-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10';
  const currentClass = 'inline-flex min-h-11 items-center justify-center rounded-xl border border-violet-300/40 bg-violet-400/15 px-3 text-sm font-semibold text-white';
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: typedLocale === 'zh' ? '首页' : 'Home', url: `${SITE_URL}/${locale}` },
    { name: typedLocale === 'zh' ? '雅思写作对照' : 'IELTS Writing Comparisons', url: `${SITE_URL}/${locale}/study/ielts` },
    { name: copy.title, url: `${SITE_URL}/${locale}/study/ielts/listening` },
  ]);
  const resourceSchema = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: copy.metaTitle,
    description: copy.metaDescription,
    url: `${SITE_URL}/${locale}/study/ielts/listening`,
    inLanguage: typedLocale === 'zh' ? 'zh-CN' : 'en',
    learningResourceType: typedLocale === 'zh' ? '雅思听力练习题库' : 'IELTS listening practice library',
    isAccessibleForFree: true,
    provider: { '@id': ORGANIZATION_ID },
  };

  return <div className="mx-auto max-w-6xl">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd([breadcrumbSchema, resourceSchema]) }}
    />
    <header className="border-b border-white/10 pb-5">
      <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
      <h1 className="mt-2 t-title-2 text-white">{copy.title}</h1>
      {typedLocale === 'zh' && <p lang="en" className="mt-1.5 text-lg font-medium text-white/55">IELTS Listening Library</p>}
      <details className="group mt-3 sm:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 text-sm text-white/70 [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true" className="text-xs text-white/40 transition-transform group-open:rotate-90">▶</span>
          {copy.notesToggle}
        </summary>
        <div className="mt-2 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <p className="t-footnote leading-6 text-white/60">{copy.description}</p>
          <p className="t-footnote text-white/45">{copy.disclaimer}</p>
        </div>
      </details>
      <p className="mt-2 hidden max-w-3xl t-body text-white/60 sm:block">{copy.description}</p>
      <p className="mt-2 hidden t-footnote text-white/45 sm:block">{copy.disclaimer}</p>
      <div className="mt-4 flex items-center gap-2 sm:mt-5">
        <div className="-mx-1 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="shrink-0 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.testsCount(tests.length)}</span>
          <span className="shrink-0 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.partsCount(lessons.length)}</span>
          <span className="shrink-0 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.questionsCount(totalQuestions)}</span>
          {bestFull > 0 && <span className="shrink-0 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">{copy.best} {bestFull}/10</span>}
        </div>
        <Link href="/study/ielts/listening/records" className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-white/20 px-3 text-sm text-white/85 transition-colors hover:bg-white/10 sm:px-4">
          <span className="sm:hidden">{copy.recordsShort}</span>
          <span className="hidden sm:inline">{copy.recordsLabel}</span>
        </Link>
      </div>
      {/* 按 Part 筛选：题库有 208 篇，手机上一张卡就是一屏，先缩到想练的那一类。 */}
      <div className="-mx-1 mt-3 flex items-center gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[0, 1, 2, 3, 4].map(value => <Link key={value} href={libraryHref(1, value)} aria-current={part === value ? 'page' : undefined}
          className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 text-[13px] font-semibold transition-colors ${part === value ? 'border-violet-300/45 bg-violet-400/15 text-white' : 'border-white/12 bg-white/[0.04] text-white/60 hover:bg-white/10'}`}>
          {value === 0 ? copy.allParts : copy.part(value)}
        </Link>)}
      </div>
    </header>

    {visibleTests.map(test => <section key={test.slug} className="mt-7 sm:mt-10">
      <div className="mb-4">
        <h2 className="t-title-2 text-white">{test.title[typedLocale]}</h2>
        {typedLocale === 'zh' && <p lang="en" className="mt-1 text-sm font-medium text-white/45">{test.title.en}</p>}
        <p className="mt-1.5 max-w-3xl text-sm leading-6 text-white/55">{test.description[typedLocale]}</p>
      </div>
      <div className="grid gap-2.5 sm:gap-3 md:grid-cols-2">
        {test.lessons.filter(lesson => part === 0 || lesson.part === part).map(lesson => {
          const record = wrongByLesson.get(lesson.slug);
          const wrongNumbers = record?.wrongNumbers ?? [];
          const retryHref = wrongNumbers.length ? `/study/ielts/listening/${lesson.slug}?q=${wrongNumbers.join(',')}` : null;
          return <article key={lesson.slug} className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-white/20 sm:p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-violet-400/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-violet-100">{copy.part(lesson.part)}</span>
              <span className="t-footnote text-white/45">{lesson.wordCount} words · {copy.minutes(estimateMinutes(lesson.wordCount))}</span>
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-white/55">{lesson.audio ? copy.audioAi : copy.readingMode}</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold leading-7 text-white">{lesson.title[typedLocale]}</h3>
            {typedLocale === 'zh' && <p lang="en" className="mt-1 text-sm font-medium text-white/50">{lesson.title.en}</p>}
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-white/60 sm:line-clamp-none">{lesson.summary[typedLocale]}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">{lesson.kinds.map(kind =>
              <li key={kind} className="rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[11px] text-white/65">{copy.kinds[kind]}</li>)}
            </ul>
            {lesson.accent && <p className="mt-1.5 t-footnote text-white/40">{copy.accent} · {lesson.accent[typedLocale]}</p>}
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-2.5">
              <Link href={`/study/ielts/listening/${lesson.slug}`}
                className="inline-flex min-h-11 items-center rounded-xl border border-violet-300/40 bg-violet-400/15 px-3.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400/25">
                {copy.start}
              </Link>
              {retryHref && <Link href={retryHref}
                className="inline-flex min-h-11 items-center rounded-xl border border-amber-300/40 bg-amber-300/10 px-3 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-300/15">
                {copy.startWrong} · {wrongNumbers.length}
              </Link>}
              <span className="t-footnote text-white/40">
                {record ? record.attempts > 0 ? copy.attempted(record.attempts) : copy.noAttempt : copy.noAttempt}
                {record?.bestFullScore !== null && record?.bestFullScore !== undefined ? ` · ${copy.best} ${record.bestFullScore}/10` : ''}
              </span>
            </div>
          </article>;
        })}
      </div>
    </section>)}

    {totalPages > 1 && <nav aria-label={copy.paginationLabel} className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-6">
      {page > 1
        ? <Link href={pageHref(page - 1)} rel="prev" className={buttonClass}>{copy.previousPage}</Link>
        : <span aria-disabled="true" className={boundaryClass}>{copy.previousPage}</span>}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: totalPages }, (_, offset) => offset + 1).map(number => number === page
          ? <span key={number} aria-current="page" className={currentClass}>{number}</span>
          : <Link key={number} href={pageHref(number)} className={numberClass}>{number}</Link>)}
      </div>
      {page < totalPages
        ? <Link href={pageHref(page + 1)} rel="next" className={buttonClass}>{copy.nextPage}</Link>
        : <span aria-disabled="true" className={boundaryClass}>{copy.nextPage}</span>}
      <p className="w-full text-center t-footnote text-white/45">{copy.pageStatus(page, totalPages)}</p>
    </nav>}

    {!session && <p className="mt-10 t-footnote text-white/45">{copy.practice.loginToSave}</p>}
  </div>;
}
