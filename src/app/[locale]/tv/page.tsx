import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import MeteorTv from '@/components/tv/MeteorTv';
import { tvText } from '@/components/tv/text';
import { loadPreviewSource, previewItems } from '@/lib/tv-preview';
import { canAccessTv, getTvPageSession } from '@/lib/tv-access';
import { buildLoginHref } from '@/lib/login-return';
import { notFoundTitle } from '@/lib/seo';
import { redirect } from '@/i18n/navigation';

export const dynamic = 'force-dynamic';

/**
 * Meteor TV 是私用放映室，不是公开内容页。
 *
 * 访问控制放在页面本身：未登录去登录页，登录后只有管理员或 `TV_EMAILS`
 * 里的电视专用账号可以进入，其他人直接 404。
 * 不要把它加进 Header 的公开导航、搜索索引和 sitemap；后台导航里的入口是给管理员用的。
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const session = await getTvPageSession();
  const authorized = canAccessTv(session);
  const copy = tvText[locale === 'en' ? 'en' : 'zh'];
  return {
    title: { absolute: authorized ? copy.title : notFoundTitle(locale) },
    description: authorized ? copy.lede : undefined,
    robots: { index: false, follow: false },
  };
}

export default async function MeteorTvPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await getTvPageSession();
  if (!session) return redirect({ href: buildLoginHref('/tv'), locale });
  if (!canAccessTv(session)) notFound();

  const previews = previewItems.filter(item => loadPreviewSource(item.id)).map(item => ({
    id: `preview-${item.id}`,
    title: { zh: item.zh, en: item.en },
    previewType: item.type,
    previewUrl: `/api/tv/preview?id=${item.id}`,
    episode: /^feng-([123])$/.exec(item.id)?.[1],
  }));

  return (
    <div className="min-h-screen bg-black text-white">
      <main>
        <MeteorTv locale={locale} previews={previews} />
      </main>
    </div>
  );
}
