import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import UserManager from '@/components/UserManager';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { getAdminRoster, listAdminUsers, type AdminUserFilter } from '@/lib/admin-users';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';

const VALID_FILTERS = new Set<AdminUserFilter>([
  'all', 'pass', 'pass-expired', 'tv', 'admin', 'unverified', 'disabled', 'mfa', 'wechat',
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminUsersPage' });
  const session = await getAdminPageSession();
  const allowed = session && isAdminSession(session);
  return {
    title: allowed ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ q?: string; filter?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminUsersPage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const resolvedSearch = searchParams ? await searchParams : {};
  const initialQuery = resolvedSearch.q?.trim() ?? '';
  const rawFilter = resolvedSearch.filter as AdminUserFilter | undefined;
  const initialFilter: AdminUserFilter = rawFilter && VALID_FILTERS.has(rawFilter) ? rawFilter : 'all';

  const [initial, roster] = await Promise.all([
    initialQuery || initialFilter !== 'all'
      ? listAdminUsers({ query: initialQuery, filter: initialFilter })
      : listAdminUsers(),
    getAdminRoster(),
  ]);

  return (
    <>
      <header className="mb-8">
        <h1 className="t-title-2">{t('title')}</h1>
        <p className="mt-2 text-sm text-white/55">{t('description')}</p>
      </header>
      <UserManager
        initial={initial}
        roster={roster}
        ownerId={session.userId}
        softwareLicensingEnabled={isSoftwareLicensingEnabled()}
        initialQuery={initialQuery}
        initialFilter={initialFilter}
      />
    </>
  );
}
