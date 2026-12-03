import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { listClassicDebates } from '@/lib/debate-classics/catalog';
import { classicCopy } from '@/components/debate-classics/classic-text';
import ClassicDebateLibrary from '@/components/debate-classics/ClassicDebateLibrary';
import { SITE_URL } from '@/lib/constants';
import { safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = classicCopy(locale);
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/classics`;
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

export default async function ClassicDebateIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = classicCopy(locale);
  const debates = listClassicDebates();
  const pageUrl = `${SITE_URL}/${typedLocale}/study/debate/classics`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: copy.title,
      description: copy.metaDescription,
      url: pageUrl,
      inLanguage: typedLocale === 'en' ? 'en' : 'zh-Hans',
      hasPart: debates.map(entry => ({
        '@type': 'Article',
        headline: entry.title[typedLocale],
        about: entry.motion[typedLocale],
        url: `${SITE_URL}/${typedLocale}/study/debate/classics/${entry.slug}`,
      })),
    },
    buildBreadcrumbSchema([
      { name: typedLocale === 'en' ? 'Home' : '首页', url: `${SITE_URL}/${typedLocale}` },
      { name: typedLocale === 'en' ? 'Workbench' : '学习工作台', url: `${SITE_URL}/${typedLocale}/study` },
      { name: typedLocale === 'en' ? 'Bilingual debate transcripts' : '辩论双语文稿', url: `${SITE_URL}/${typedLocale}/study/debate` },
      { name: copy.title, url: pageUrl },
    ]),
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />

      <header className="mb-7 border-b border-white/10 pb-6">
        <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
        <h1 className="mt-2 t-title-2 text-white">{copy.title}</h1>
        <p className="mt-3 max-w-3xl t-body text-white/65">{copy.description}</p>
        <p className="mt-3 t-footnote text-white/45">
          {copy.count(debates.length)} · {copy.note}
        </p>
      </header>

      <ClassicDebateLibrary locale={typedLocale} items={debates} />
    </div>
  );
}
