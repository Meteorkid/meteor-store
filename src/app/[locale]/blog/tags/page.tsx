import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import BlogPageShell from '@/components/blog/BlogPageShell';
import TagDirectory from '@/components/TagDirectory';
import { getFeedTags } from '@/data/blog-feed';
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
    ? 'Blog Tag Directory - Browse Topics by Popularity'
    : '博客标签目录 - 按热度浏览全部文章主题';
  const description = isEn
    ? 'Browse every Meteor Store blog tag sorted by popularity to find posts on AI tools, macOS apps, English learning, product design, and engineering.'
    : '按文章热度汇总 Meteor Store 博客全部标签，快速查找 AI 工具、macOS 开发、英语学习、产品设计与技术实践相关文章。';
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/blog/tags`, locale }),
  };
}

export default async function BlogTagsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'BlogTagsPage' });
  const tags = await getFeedTags(locale as Locale);

  return (
    <BlogPageShell
      locale={locale as Locale}
      header={
        <header className="relative mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="t-title-2">{t('title')}</h1>
            <span aria-hidden className="t-footnote text-white/20">/</span>
            <p className="t-footnote text-white/60">{t('hint')}</p>
          </div>
          <Link
            href={`/${locale}/blog`}
            className="t-footnote shrink-0 text-white/60 transition-colors duration-200 hover:text-white"
          >
            {t('backToBlog')}
          </Link>
        </header>
      }
    >
      <div className="w-full">
        <TagDirectory tags={tags} />
      </div>
    </BlogPageShell>
  );
}
