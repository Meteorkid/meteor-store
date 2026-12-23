import type { Metadata } from 'next';
import mobile from '@/components/admin/AdminMobile.module.css';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { getAllPosts } from '@/lib/admin-stats';
import { countPendingReports } from '@/lib/reports';
import { getSectionById } from '@/data/blog-sections';
import { formatAdminDate } from '@/lib/admin-date';
import AdminPostActions from '@/components/AdminPostActions';

const POST_FILTERS = ['', 'published', 'pending', 'draft', 'rejected'] as const;
type PostFilter = (typeof POST_FILTERS)[number];

function parsePostFilter(value?: string): PostFilter {
  return value === 'published' || value === 'pending' || value === 'draft' || value === 'rejected'
    ? value
    : '';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AdminPostsPage' });
  const session = await getAdminPageSession();
  const allowed = session && isAdminSession(session);
  return {
    title: allowed ? t('metaTitle') : t('metaNotFound'),
    robots: { index: false, follow: false },
  };
}

export const dynamic = 'force-dynamic';

export default async function PostsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ status?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'AdminPostsPage' });
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const resolvedSearch = searchParams ? await searchParams : {};
  const activeFilter = parsePostFilter(resolvedSearch.status);
  const allPosts = await getAllPosts();
  const statusOf = (p: (typeof allPosts)[number]) => p.source === 'file' ? 'published' : (p.status ?? 'draft');
  const counts: Record<PostFilter, number> = {
    '': allPosts.length,
    published: allPosts.filter((p) => statusOf(p) === 'published').length,
    pending: allPosts.filter((p) => statusOf(p) === 'pending').length,
    draft: allPosts.filter((p) => statusOf(p) === 'draft').length,
    rejected: allPosts.filter((p) => statusOf(p) === 'rejected').length,
  };
  const visiblePosts = activeFilter
    ? allPosts.filter((p) => statusOf(p) === activeFilter)
    : allPosts;

  // 批量取每个数据库投稿的 pending 举报数,文件文章不参与(站主文章不走举报)
  const dbPostIds = visiblePosts
    .filter((p) => p.source === 'database')
    .map((p) => p.id);
  let pendingReports = new Map<string, number>();
  try {
    pendingReports = await countPendingReports('post', dbPostIds);
  } catch (err) {
    // 举报读失败不影响列表展示,只是不显示举报数
    console.error('读取投稿 pending 举报数失败', err);
  }

  const filterLabels: Record<PostFilter, string> = {
    '': t('filterAll'),
    published: t('statusPublished'),
    pending: t('statusPending'),
    draft: t('statusDraft'),
    rejected: t('statusRejected'),
  };

  return (
    <>
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="t-title-2">{t('title')}</h1>
        <p className="t-footnote tabular-nums text-white/60">
          {t('count', { count: visiblePosts.length })}
        </p>
      </header>

      <nav aria-label={t('status')} className="mb-6 flex flex-wrap gap-2">
        {POST_FILTERS.map((status) => {
          const active = activeFilter === status;
          const href = status ? `/admin/posts?status=${status}` : '/admin/posts';
          return (
            <Link
              key={status || 'all'}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm transition-colors ${
                active
                  ? 'bg-violet-600/20 text-violet-200 ring-1 ring-violet-500/40'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>{filterLabels[status]}</span>
              <span className="tabular-nums text-xs text-white/55">{counts[status]}</span>
            </Link>
          );
        })}
      </nav>

      <div className={`mt-6 overflow-x-auto rounded-2xl border border-white/[0.07] bg-white/[0.02] ${mobile.tableShell}`}>
        {visiblePosts.length === 0 ? (
          <p className="t-body p-8 text-center text-white/60">{t('noPosts')}</p>
        ) : (
          <table role="table" className={`w-full min-w-[760px] text-left text-sm ${mobile.responsiveTable}`}>
            <thead role="rowgroup">
              <tr role="row" className="border-b border-white/10 text-white/60 t-footnote">
                <th className="whitespace-nowrap px-4 py-3 font-medium">{t('tableTitle')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableSource')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableSection')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableAuthor')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableStatus')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableDate')}</th>
                <th className="whitespace-nowrap px-3 py-3 font-medium">{t('tableReports')}</th>
                <th className="whitespace-nowrap px-4 py-3 font-medium">{t('tableActions')}</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {visiblePosts.map((post) => {
                const section = getSectionById(post.section);
                const sectionLabel =
                  section?.label[locale as Locale] ?? post.section;
                const date = post.publishedAt ?? post.createdAt;
                const editHref =
                  post.source === 'file'
                    ? `https://github.com/Meteorkid/meteor-store/edit/main/content/blog/zh/${post.id}.md`
                    : `/blog/submit?id=${post.id}&admin=1`;

                return (
                  <tr role="row"
                    key={post.source === 'file' ? `file-${post.id}` : `db-${post.id}`}
                    className="border-b border-white/5 transition-colors last:border-b-0 hover:bg-white/5"
                  >
                    <td role="cell" data-label={t('tableTitle')} className="px-4 py-3"><div>
                      <Link
                        href={post.source === 'database' && post.status !== 'published' ? editHref : post.href}
                        className="flex min-h-11 items-center text-white/90 hover:text-white transition-colors"
                      >
                        {post.title}
                      </Link>
                    </div></td>
                    <td role="cell" data-label={t('tableSource')} className="px-3 py-3"><div>
                      {post.source === 'file' ? (
                        <span className="inline-block rounded bg-white/10 px-2 py-0.5 text-xs text-white/60">
                          {t('sourceFile')}
                        </span>
                      ) : (
                        <span className="inline-block rounded bg-blue-500/15 px-2 py-0.5 text-xs text-blue-400">
                          {t('sourceDatabase')}
                        </span>
                      )}
                    </div></td>
                    <td role="cell" data-label={t('tableSection')} className="px-3 py-3 text-white/70"><div>
                      {sectionLabel}
                    </div></td>
                    <td role="cell" data-label={t('tableAuthor')} className="px-3 py-3 text-white/70"><div>
                      {post.author ?? '—'}
                    </div></td>
                    <td role="cell" data-label={t('tableStatus')} className="px-3 py-3"><div>
                      {post.source === 'database' && post.status ? (
                        <StatusBadge status={post.status} t={t} />
                      ) : (
                        <span className="text-white/40">—</span>
                      )}
                    </div></td>
                    <td role="cell" data-label={t('tableDate')} className="px-3 py-3 text-white/60 tabular-nums whitespace-nowrap"><div>
                      {formatAdminDate(date, locale)}
                    </div></td>
                    <td role="cell" data-label={t('tableReports')} className="px-3 py-3 whitespace-nowrap"><div>
                      {post.source === 'database' ? (
                        (() => {
                          const n = pendingReports.get(post.id) ?? 0;
                          if (n === 0) {
                            return <span className="text-white/30">—</span>;
                          }
                          return (
                            <Link
                              href={`/admin/reports?status=pending&targetType=post&targetId=${post.id}`}
                              className="inline-flex min-h-8 items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/25"
                              title={t('reportsHint', { count: n })}
                            >
                              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-red-400" />
                              {n}
                            </Link>
                          );
                        })()
                      ) : (
                        <span className="text-white/30">—</span>
                      )}
                    </div></td>
                    <td role="cell" data-label={t('tableActions')} className="px-4 py-3 whitespace-nowrap"><div className="flex flex-wrap items-center gap-2">
                      {post.source === 'database' ? (
                        <>
                          <Link href={editHref} data-admin-action className="text-sm text-violet-200 underline-offset-4 hover:underline">{t('editLink')}</Link>
                          <AdminPostActions
                            postId={post.id}
                            title={post.title}
                            status={post.status ?? 'draft'}
                            sectionId={post.section}
                          />
                        </>
                      ) : (
                        <a href={editHref} target="_blank" rel="noopener noreferrer" data-admin-action className="text-sm text-violet-200 underline-offset-4 hover:underline">{t('editLink')}</a>
                      )}
                    </div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

function StatusBadge({
  status,
  t,
}: {
  status: string;
  t: (key: string) => string;
}) {
  const styles: Record<string, string> = {
    published: 'bg-green-500/15 text-green-400',
    pending: 'bg-yellow-500/15 text-yellow-400',
    draft: 'bg-white/10 text-white/50',
    rejected: 'bg-red-500/15 text-red-400',
  };

  const labels: Record<string, string> = {
    published: t('statusPublished'),
    pending: t('statusPending'),
    draft: t('statusDraft'),
    rejected: t('statusRejected'),
  };

  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs ${styles[status] ?? 'bg-white/10 text-white/50'}`}
    >
      {labels[status] ?? status}
    </span>
  );
}
