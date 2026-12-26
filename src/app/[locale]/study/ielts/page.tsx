import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getSession } from '@/lib/auth';
import { listIeltsPairs } from '@/lib/ielts/catalog';
import { listIeltsProgress } from '@/lib/ielts/service';
import { countWords } from '@/lib/ielts/types';
import { ieltsCopy } from '@/components/ielts/ielts-text';
import { SITE_URL } from '@/lib/constants';
import { buildOpenGraphMetadata, safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/structured-data';
import ExpandableText from '@/components/app/ExpandableText';
import IeltsLibrary, { type IeltsLibraryItem } from '@/components/ielts/IeltsLibrary';

export const dynamic = 'force-dynamic';

/**
 * 雅思写作对照库。
 *
 * 这是学习区里唯一公开、可被搜索引擎收录的页面：范文是共享内容而不是私人数据，
 * 游客直接读，登录只是为了跨设备记住「已学 / 收藏」。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = ieltsCopy(locale);
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    robots: { index: true, follow: true },
    ...buildOpenGraphMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: `/${locale}/study/ielts`,
      locale,
    }),
  };
}

export default async function IeltsLibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = ieltsCopy(locale);

  const pairs = await listIeltsPairs();
  const session = await getSession();
  const progress = session ? await listIeltsProgress(session.userId).catch(() => []) : [];
  const progressBySlug = new Map(progress.map(entry => [entry.slug, entry]));

  const items: IeltsLibraryItem[] = pairs.map(pair => ({
    slug: pair.slug,
    task: pair.task,
    category: pair.category,
    topic: pair.topic,
    title: pair.content.title[typedLocale],
    prompt: pair.content.prompt[typedLocale],
    lowWords: countWords(pair.content.segments.map(segment => segment.low).join(' ')),
    highWords: countWords(pair.content.segments.map(segment => segment.high).join(' ')),
    upgrades: pair.content.segments.length,
    studied: Boolean(progressBySlug.get(pair.slug)?.studiedAt),
    bookmarked: Boolean(progressBySlug.get(pair.slug)?.bookmarkedAt),
  }));

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: typedLocale === 'zh' ? '首页' : 'Home', url: `${SITE_URL}/${locale}` },
    { name: typedLocale === 'zh' ? '雅思写作对照' : 'IELTS Writing Comparisons', url: `${SITE_URL}/${locale}/study/ielts` },
  ]);
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.metaTitle,
    description: copy.metaDescription,
    url: `${SITE_URL}/${locale}/study/ielts`,
    inLanguage: typedLocale === 'zh' ? 'zh-CN' : 'en',
    isAccessibleForFree: true,
    publisher: { '@id': ORGANIZATION_ID },
  };

  return (
    <div className="mx-auto max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd([breadcrumbSchema, collectionSchema]) }}
      />
      <header className="mb-5 border-b border-white/10 pb-4">
        {/* 计数并到眉标那一行的右侧：手机上空出一行就是一张卡片的高度 */}
        <div className="flex max-w-3xl items-baseline justify-between gap-3">
          <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
          <p className="shrink-0 t-footnote tabular-nums text-white/40">{copy.libraryCount(items.length)}</p>
        </div>
        <h1 className="mt-2 t-title-2 text-white">{copy.title}</h1>
        <div className="mt-2">
          <ExpandableText text={copy.description} expandLabel={copy.expandDescription} collapseLabel={copy.collapseDescription} />
        </div>
      </header>
      <IeltsLibrary locale={typedLocale} items={items} loginHint={!session ? copy.loginToMark : undefined} />
    </div>
  );
}
