import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { markdownToHtml } from '@/lib/markdown';
import { findProduct } from '@/lib/products';
import type { Locale } from '@/i18n/routing';
import { listAdminCommunityPosts } from '@/lib/product-community';
import CommunityModeration, {
  type AdminCommunityQueueItem,
} from '@/components/product-community/CommunityModeration';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminCommunityPage' });
  const session = await getAdminPageSession();
  const allowed = session && isAdminSession(session);
  return {
    title: allowed ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export const dynamic = 'force-dynamic';

export default async function AdminCommunityPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminCommunityPage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const { status: rawStatus } = await searchParams;
  const activeStatus =
    rawStatus === 'published' || rawStatus === 'rejected' ? rawStatus : 'pending';

  const rows = await listAdminCommunityPosts(activeStatus);
  const loc = locale as Locale;

  const items: AdminCommunityQueueItem[] = rows.map((row) => ({
    id: row.id,
    productId: row.productId,
    productName: findProduct(row.productId)?.name[loc] ?? row.productId,
    authorName: row.authorName,
    kind: row.kind,
    title: row.title,
    html: markdownToHtml(row.content),
    coverImageUrl: row.coverImageUrl,
    externalLinks: row.externalLinks,
    status: row.status,
    reviewNote: row.reviewNote,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }));

  return (
    <div className="max-w-3xl">
      <header className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="t-title-2">{t('title')}</h1>
        <p className="t-footnote tabular-nums text-white/60">
          {t('count', { count: items.length })}
        </p>
      </header>
      <CommunityModeration items={items} activeStatus={activeStatus} />
    </div>
  );
}
