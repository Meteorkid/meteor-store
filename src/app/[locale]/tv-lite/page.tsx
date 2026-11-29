import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getTvPageSession } from '@/lib/tv-access';
import TvLiteView from '@/components/tv/TvLiteView';

/**
 * 电视专用「低配渲染」页。
 *
 * 这里只负责拿会话和渲染；真正的页面结构在 TvLiteView 里，
 * 这样 `/tv-lite-raw` 的纯 HTML 出口也能复用同一份结构。
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Meteor TV' },
  robots: { index: false, follow: false },
};

export default async function TvLitePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ e?: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'zh' && locale !== 'en') notFound();
  setRequestLocale(locale);

  const session = await getTvPageSession();
  const { e } = await searchParams;
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <TvLiteView
      lang={locale}
      session={session}
      errorCode={e}
      nonce={nonce}
    />
  );
}
