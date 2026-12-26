import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import BlogPageShell from '@/components/blog/BlogPageShell';
import StarMap from '@/components/StarMap';
import { getFeedPosts } from '@/data/blog-feed';
import type { Locale } from '@/i18n/routing';
import { buildOpenGraphMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const title = isEn
    ? 'Blog Star Map - Explore Posts by Time & Topic'
    : '博客星图 - 按时间与主题浏览全部文章';
  const description = isEn
    ? 'Explore every Meteor Store blog post as a connected night sky of star trails organized by publication time and thematic section.'
    : '以星轨与星座视角浏览 Meteor Store 博客全部文章，按发布时间与主题分区定位产品动态、技术分享与人文随笔之间的关联。';
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/blog/stars`, locale }),
  };
}

export default async function BlogStarsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'StarMap' });
  const posts = await getFeedPosts(locale as Locale);

  return (
    <BlogPageShell
      locale={locale as Locale}
      activeStarMap
      header={
        <header className="relative mb-8">
          <h1 className="t-title-2">{t('title')}</h1>
          <p className="t-footnote mt-2 text-white/60">{t('description')}</p>
        </header>
      }
    >
      <div className="w-full">
        <StarMap posts={posts} />

        <p className="t-footnote mt-4 text-white/40">{t('hint')}</p>
      </div>
    </BlogPageShell>
  );
}
