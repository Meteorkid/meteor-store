import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { desc } from 'drizzle-orm';
import { setRequestLocale } from 'next-intl/server';
import TopicProposalsManager from '@/components/TopicProposalsManager';
import { isAdminSession } from '@/lib/admin';
import { getAdminPageSession } from '@/lib/admin-session';
import { db } from '@/lib/db';
import { topicProposals } from '@/lib/db/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const session = await getAdminPageSession();
  const allowed = Boolean(session && isAdminSession(session));
  return {
    title: allowed
      ? (locale === 'en' ? 'Topic Proposals · Admin' : '话题提议 · 管理后台')
      : (locale === 'en' ? 'Page not found' : '页面不存在'),
    robots: { index: false, follow: false },
  };
}

export default async function AdminTopicsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const proposals = await db
    .select()
    .from(topicProposals)
    .orderBy(desc(topicProposals.createdAt))
    .limit(200);

  return (
    <>
      <header className="mb-8">
        <h1 className="t-title-2">{locale === 'en' ? 'Topic proposals' : '话题提议'}</h1>
        <p className="t-footnote mt-2 text-white/65">
          {locale === 'en'
            ? 'Private reader topic inbox. Accepting marks a proposal as planned; reply via email when ready.'
            : '读者提交的私有选题收件箱（不公开展示）。可标记采纳/驳回，并点击邮箱直接回复读者。'}
        </p>
      </header>
      <TopicProposalsManager initialProposals={proposals} />
    </>
  );
}
