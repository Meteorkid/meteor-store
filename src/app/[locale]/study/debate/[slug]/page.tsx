import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { debateNeighbors, getDebateTranscript } from '@/lib/debate-transcripts/catalog';
import { debateCopy } from '@/components/debate-transcripts/debate-text';
import DebateReader from '@/components/debate-transcripts/DebateReader';
import ClassicDebateReader from '@/components/debate-classics/ClassicDebateReader';
import DebateStudyNotes from '@/components/debate-transcripts/DebateStudyNotes';
import DebateGoldenLines from '@/components/debate-transcripts/DebateGoldenLines';
import { debateQuotes } from '@/data/debate-transcripts/quotes';
import { loadDebateAlignment } from '@/data/debate-alignments';
import { SITE_URL } from '@/lib/constants';
import { safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

/**
 * 一篇结辩的详情页：现场信息 → 双语正文 → 重点表达 → 译注 → 学习提示。
 *
 * 正文由服务端渲染，阅读模式切换只是客户端隐藏一栏；两种语言都在首屏 HTML 里，
 * 搜索引擎和禁 JavaScript 的读者都能拿到完整内容。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const copy = debateCopy(locale);
  const entry = getDebateTranscript(slug);
  if (!entry) return { title: copy.metaTitle, robots: { index: false, follow: false } };
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/${entry.slug}`;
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

export default async function DebateTranscriptPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = debateCopy(locale);

  const entry = getDebateTranscript(slug);
  if (!entry) notFound();

  const { previous, next } = debateNeighbors(slug);
  const takeaways = typedLocale === 'en' ? entry.takeawaysEn : entry.takeaways;
  const hasStages = Boolean(entry.stages?.length);
  const alignment = await loadDebateAlignment(entry.slug);

  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/${entry.slug}`;
  const homeLabel = typedLocale === 'en' ? 'Home' : '首页';
  const workbenchLabel = typedLocale === 'en' ? 'Workbench' : '学习工作台';
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.title[typedLocale],
      description: typedLocale === 'en' ? entry.summaryEn : entry.summary,
      inLanguage: typedLocale === 'en' ? 'en' : 'zh-Hans',
      about: entry.topic[typedLocale],
      ...(entry.date ? { datePublished: entry.date } : {}),
      author: { '@type': 'Person', name: entry.speaker[typedLocale] },
      url: pageUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      isPartOf: { '@type': 'CollectionPage', name: copy.title, url: `${SITE_URL}/${typedLocale}/study/debate` },
    },
    buildBreadcrumbSchema([
      { name: homeLabel, url: `${SITE_URL}/${typedLocale}` },
      { name: workbenchLabel, url: `${SITE_URL}/${typedLocale}/study` },
      { name: copy.title, url: `${SITE_URL}/${typedLocale}/study/debate` },
      { name: entry.title[typedLocale], url: pageUrl },
    ]),
  ];

  return (
    <article className="mx-auto max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <Link href="/study/debate" className="t-footnote text-white/55 transition-colors hover:text-white">
        {copy.backToLibrary}
      </Link>

      <header className="mt-5 border-b border-white/10 pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-0.5 text-[11px] text-violet-200">{entry.year}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">{entry.event[typedLocale]}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">{entry.side[typedLocale]}</span>
          {entry.study ? (
            <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-2.5 py-0.5 text-[11px] text-sky-100">{copy.studyBadge}</span>
          ) : entry.excerpt && (
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[11px] text-amber-100">{copy.excerptBadge}</span>
          )}
          {hasStages && entry.formatLabel && (
            <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-0.5 text-[11px] text-emerald-100">
              {entry.formatLabel[typedLocale]}
            </span>
          )}
        </div>
        <h1 className="mt-4 t-title-1 text-white">{entry.title[typedLocale]}</h1>
        <p className="mt-3 max-w-3xl t-body text-white/70">{typedLocale === 'en' ? entry.summaryEn : entry.summary}</p>

        <dl className="mt-5 grid gap-x-8 gap-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="t-eyebrow text-white/45">{copy.infoTopic}</dt>
            <dd className="mt-1 t-body text-white/85">{entry.topic[typedLocale]}</dd>
          </div>
          {hasStages ? (
            <>
              <div>
                <dt className="t-eyebrow text-white/45">{copy.infoAff}</dt>
                <dd className="mt-1 t-body text-white/85">{entry.affirmative?.[typedLocale]}</dd>
              </div>
              <div>
                <dt className="t-eyebrow text-white/45">{copy.infoNeg}</dt>
                <dd className="mt-1 t-body text-white/85">{entry.negative?.[typedLocale]}</dd>
              </div>
            </>
          ) : (
            <div>
              <dt className="t-eyebrow text-white/45">{copy.infoSpeaker}</dt>
              <dd className="mt-1 t-body text-white/85">
                {entry.speaker[typedLocale]}
                {entry.team && <span className="text-white/55"> · {entry.team[typedLocale]}</span>}
              </dd>
            </div>
          )}
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoEvent}</dt>
            <dd className="mt-1 t-body text-white/85">{entry.event[typedLocale]}</dd>
          </div>
          <div>
            <dt className="t-eyebrow text-white/45">{copy.infoDuration}</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 t-body text-white/85">
              {hasStages && <span>{entry.duration}</span>}
              <a
                href={entry.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="t-footnote text-violet-300 underline decoration-violet-300/30 underline-offset-4 transition-colors hover:text-violet-200"
              >
                {copy.infoVideo} · {entry.videoLabel} ↗
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-3 t-footnote leading-6 text-white/45">
          <span className="text-white/65">{copy.transcriptTitle}：</span>
          {entry.sourceNote?.[typedLocale] ?? copy.transcriptNote}
        </p>
      </header>

      <div className="mt-6">
        {hasStages && entry.stages ? (
          <ClassicDebateReader locale={typedLocale} stages={entry.stages} alignment={alignment} />
        ) : (
          <DebateReader locale={typedLocale} slug={entry.slug} segments={entry.segments} videoUrl={entry.videoUrl} showTime={hasStages} alignment={alignment} />
        )}
      </div>

      <div className="mt-12">
        <DebateStudyNotes locale={typedLocale} keyPhrases={entry.keyPhrases} notes={entry.notes} takeaways={takeaways} />
      </div>

      <DebateGoldenLines locale={typedLocale} quotes={debateQuotes[entry.slug] ?? []} />

      <p className="mt-12 border-t border-white/10 pt-6 t-footnote text-white/40">{copy.copyright}</p>

      {(previous || next) && (
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-4" aria-label={copy.relatedTitle}>
          {previous ? (
            <Link href={`/study/debate/${previous.slug}`} className="t-footnote text-white/65 transition-colors hover:text-white">
              ← {copy.prev}：{previous.title[typedLocale]}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/study/debate/${next.slug}`} className="t-footnote text-white/65 transition-colors hover:text-white">
              {copy.next}：{next.title[typedLocale]} →
            </Link>
          ) : <span />}
        </nav>
      )}
    </article>
  );
}
