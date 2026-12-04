import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { listDebateTranscripts } from '@/lib/debate-transcripts/catalog';
import { debateSeries } from '@/lib/debate-transcripts/types';
import { debateCopy } from '@/components/debate-transcripts/debate-text';
import DebateLibrary, { type DebateLibraryItem } from '@/components/debate-transcripts/DebateLibrary';
import { listClassicDebates } from '@/lib/debate-classics/catalog';
import { classicReadingMinutes } from '@/lib/debate-classics/types';
import { classicCopy } from '@/components/debate-classics/classic-text';
import { SITE_URL } from '@/lib/constants';
import { safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

/**
 * 辩论双语文稿库。
 *
 * 和雅思写作对照同级：学习区里的独立入口、公开可收录、不要求登录。
 * 内容全部随代码上线，没有数据库依赖；列表只传摘要字段，正文留在详情页。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = debateCopy(locale);
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate`;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    robots: { index: true, follow: true },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: pageUrl,
      siteName: 'Meteor Store',
      type: 'website',
    },
  };
}

export default async function DebateLibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = debateCopy(locale);

  const transcripts = listDebateTranscripts();
  const fullCount = transcripts.filter(entry => entry.format === 'full').length;
  const classics = listClassicDebates();
  const classic = classicCopy(locale);
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate`;
  const homeLabel = typedLocale === 'en' ? 'Home' : '首页';
  const workbenchLabel = typedLocale === 'en' ? 'Workbench' : '学习工作台';
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: copy.title,
      description: copy.metaDescription,
      url: pageUrl,
      inLanguage: typedLocale === 'en' ? 'en' : 'zh-Hans',
      hasPart: transcripts.map(entry => ({
        '@type': 'Article',
        headline: entry.title[typedLocale],
        url: `${SITE_URL}/${typedLocale}/study/debate/${entry.slug}`,
        ...(entry.date ? { datePublished: entry.date } : {}),
      })),
    },
    buildBreadcrumbSchema([
      { name: homeLabel, url: `${SITE_URL}/${typedLocale}` },
      { name: workbenchLabel, url: `${SITE_URL}/${typedLocale}/study` },
      { name: copy.title, url: pageUrl },
    ]),
  ];
  const items: DebateLibraryItem[] = transcripts.map(entry => ({
    slug: entry.slug,
    year: entry.year,
    title: entry.title[typedLocale],
    topic: entry.topic[typedLocale],
    event: entry.event[typedLocale],
    side: entry.side[typedLocale],
    speaker: entry.speaker[typedLocale],
    duration: entry.duration,
    excerpt: entry.excerpt,
    full: Boolean(entry.stages?.length),
    stageCount: entry.stages?.length,
    series: debateSeries(entry),
    summary: typedLocale === 'en' ? entry.summaryEn : entry.summary,
    segments: entry.segments.length,
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <header className="mb-6 border-b border-white/10 pb-5">
        <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
        <h1 className="mt-2 t-title-2 text-white">{copy.title}</h1>
        <p className="mt-2 max-w-3xl t-body text-white/65">{copy.description}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 t-footnote text-white/45">
          <span>{copy.libraryCount(items.length)} · {copy.fullCount(fullCount)}</span>
          <span aria-hidden>·</span>
          <Link
            href="/docs/debate-library-guide"
            className="text-violet-200 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.guideLink} →
          </Link>
        </p>
      </header>

      <section
        className="mb-8 rounded-2xl border border-violet-400/25 bg-violet-400/[0.07] p-5"
        aria-labelledby="classic-debate-entry"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="t-eyebrow text-violet-200">{classic.eyebrow}</p>
            <h2 id="classic-debate-entry" className="mt-1 t-title-3 text-white">
              {classic.title}
            </h2>
          </div>
          <span className="t-footnote text-white/50">{classic.count(classics.length)}</span>
        </div>
        <p className="mt-2 max-w-3xl t-footnote leading-6 text-white/60">{classic.description}</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {classics.map(entry => (
            <Link
              key={entry.slug}
              href={`/study/debate/classics/${entry.slug}`}
              className="flex min-h-16 items-center gap-3 rounded-xl border border-white/10 bg-black/10 px-3 py-2.5 transition-colors hover:border-violet-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              <span className="shrink-0 rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[11px] tabular-nums text-white/55">{entry.year}</span>
              <span className="min-w-0">
                <span className="block truncate t-footnote text-white/85">{entry.title[typedLocale]}</span>
                <span className="block truncate text-[11px] text-white/45">{entry.motion[typedLocale]}</span>
              </span>
              <span className="ml-auto shrink-0 text-[11px] text-white/40">{classic.minutes(classicReadingMinutes(entry))}</span>
            </Link>
          ))}
        </div>

        <Link
          href="/study/debate/classics"
          className="mt-4 inline-flex min-h-11 items-center t-footnote text-violet-200 transition-colors hover:text-white"
        >
          {classic.enterClassics} →
        </Link>
      </section>

      <DebateLibrary locale={typedLocale} items={items} />
    </div>
  );
}
