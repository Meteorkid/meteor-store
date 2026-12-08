import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { classicNeighbors, getClassicDebate } from '@/lib/debate-classics/catalog';
import { classicCopy } from '@/components/debate-classics/classic-text';
import ClassicDebateReader from '@/components/debate-classics/ClassicDebateReader';
import { classicReadingMinutes } from '@/lib/debate-classics/types';
import { SITE_URL } from '@/lib/constants';
import { safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';
import { loadClassicAlignment } from '@/data/debate-alignments';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const copy = classicCopy(locale);
  const entry = getClassicDebate(slug);
  if (!entry) return { title: copy.title, robots: { index: false, follow: false } };
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/classics/${entry.slug}`;
  const title = `${entry.title[typedLocale]} · ${copy.title}`;
  const description = (typedLocale === 'en' ? entry.summaryEn : entry.summary).slice(0, 160);
  return {
    title,
    description,
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'Meteor Store',
      type: 'article',
    },
  };
}

export default async function ClassicDebatePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = classicCopy(locale);
  const entry = getClassicDebate(slug);
  if (!entry) notFound();

  const { previous, next } = classicNeighbors(slug);
  const alignment = await loadClassicAlignment(entry.slug);
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/classics/${entry.slug}`;
  const homeLabel = typedLocale === 'en' ? 'Home' : '首页';
  const workbenchLabel = typedLocale === 'en' ? 'Workbench' : '学习工作台';
  const libraryLabel = typedLocale === 'en' ? 'Bilingual debate transcripts' : '辩论双语文稿';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.title[typedLocale],
      description: typedLocale === 'en' ? entry.summaryEn : entry.summary,
      inLanguage: typedLocale === 'en' ? 'en' : 'zh-Hans',
      about: entry.motion[typedLocale],
      author: { '@type': 'Organization', name: 'Meteor Store' },
      isBasedOn: entry.sourceUrl,
      url: pageUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      isPartOf: { '@type': 'CollectionPage', name: copy.title, url: `${SITE_URL}/${typedLocale}/study/debate/classics` },
    },
    buildBreadcrumbSchema([
      { name: homeLabel, url: `${SITE_URL}/${typedLocale}` },
      { name: workbenchLabel, url: `${SITE_URL}/${typedLocale}/study` },
      { name: libraryLabel, url: `${SITE_URL}/${typedLocale}/study/debate` },
      { name: copy.title, url: `${SITE_URL}/${typedLocale}/study/debate/classics` },
      { name: entry.title[typedLocale], url: pageUrl },
    ]),
  ];

  return (
    <article className="mx-auto max-w-6xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />

      <Link href="/study/debate/classics" className="t-footnote text-white/55 transition-colors hover:text-white">
        {copy.backToClassics}
      </Link>

      <header className="mt-5 border-b border-white/10 pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-0.5 text-[11px] text-violet-200">{entry.year}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">{copy.stageCount(entry.stages.length)}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">{copy.minutes(classicReadingMinutes(entry))}</span>
        </div>
        <h1 className="mt-4 t-title-1 text-white">{entry.title[typedLocale]}</h1>
        <p className="mt-3 max-w-3xl t-body text-white/72">{typedLocale === 'en' ? entry.summaryEn : entry.summary}</p>

        <dl className="mt-5 grid gap-x-8 gap-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="t-eyebrow text-white/45">{copy.infoMotion}</dt>
            <dd className="mt-1 t-title-3 text-white">{entry.motion[typedLocale]}</dd>
          </div>
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoAff}</dt>
            <dd className="mt-1 t-body text-white/85">{entry.affirmative[typedLocale]}</dd>
          </div>
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoNeg}</dt>
            <dd className="mt-1 t-body text-white/85">{entry.negative[typedLocale]}</dd>
          </div>
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoOrigin}</dt>
            <dd className="mt-1 t-body text-white/85">{entry.origin[typedLocale]}</dd>
          </div>
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoFormat}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 t-body text-white/85">
              {copy.formatItems.map(item => (
                <span key={item} className="whitespace-nowrap">{item}</span>
              ))}
            </dd>
          </div>
        </dl>

        <p className="mt-3 t-footnote text-white/45">{copy.shortNote}</p>
      </header>

      <div className="mt-7">
        <ClassicDebateReader locale={typedLocale} stages={entry.stages} alignment={alignment} />
      </div>

      <section className="mt-12 border-t border-white/10 pt-8" aria-labelledby="classic-clashes">
        <p className="t-eyebrow text-violet-300">{copy.clashesTitle}</p>
        <h2 id="classic-clashes" className="mt-1 t-title-3 text-white">{copy.clashesTitle}</h2>
        <p className="mt-2 t-footnote text-white/50">{copy.clashesIntro}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {entry.clashes.map((clash, index) => (
            <div key={clash.title.zh} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="t-footnote tabular-nums text-white/35">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 t-title-4 text-white">{clash.title[typedLocale]}</h3>
              <p className="mt-2 t-footnote leading-6 text-white/60">{typedLocale === 'en' ? clash.en : clash.zh}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-400/[0.06] p-5" aria-labelledby="classic-judge">
        <p className="t-eyebrow text-violet-200">{copy.judgeTitle}</p>
        <h2 id="classic-judge" className="mt-1 t-title-3 text-white">{copy.judgeTitle}</h2>
        <p className="mt-2 t-body leading-7 text-white/75">{typedLocale === 'en' ? entry.judgeNoteEn : entry.judgeNoteZh}</p>
      </section>

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5" aria-labelledby="classic-source">
        <p className="t-eyebrow text-white/45">{copy.sourceTitle}</p>
        <h2 id="classic-source" className="mt-1 t-title-4 text-white">{copy.sourceTitle}</h2>
        <p className="mt-2 t-footnote leading-6 text-white/55">{entry.sourceNote[typedLocale]}</p>
        <a
          href={entry.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block t-footnote text-violet-300 underline decoration-violet-300/30 underline-offset-4 transition-colors hover:text-violet-200"
        >
          {copy.sourceLink} ↗
        </a>
      </section>

      <p className="mt-10 border-t border-white/10 pt-6 t-footnote text-white/40">{copy.copyright}</p>

      {(previous || next) && (
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-4" aria-label={copy.relatedTitle}>
          {previous ? (
            <Link href={`/study/debate/classics/${previous.slug}`} className="t-footnote text-white/65 transition-colors hover:text-white">
              ← {copy.prev}：{previous.title[typedLocale]}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/study/debate/classics/${next.slug}`} className="t-footnote text-white/65 transition-colors hover:text-white">
              {copy.next}：{next.title[typedLocale]} →
            </Link>
          ) : <span />}
        </nav>
      )}
    </article>
  );
}
