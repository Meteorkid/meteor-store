import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { listDebateTranscripts } from '@/lib/debate-transcripts/catalog';
import { debateCopy } from '@/components/debate-transcripts/debate-text';
import DebateLibrary, { type DebateLibraryItem } from '@/components/debate-transcripts/DebateLibrary';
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
        <p className="mt-2 t-footnote text-white/45">
          {copy.libraryCount(items.length)} · {copy.collectionNote}
        </p>
      </header>
      <DebateLibrary locale={typedLocale} items={items} />
    </div>
  );
}
