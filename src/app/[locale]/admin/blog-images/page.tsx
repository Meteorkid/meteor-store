import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { desc, eq, sql } from 'drizzle-orm';
import { setRequestLocale } from 'next-intl/server';
import BlogImagesManager from '@/components/BlogImagesManager';
import { isAdminSession } from '@/lib/admin';
import { getAdminPageSession } from '@/lib/admin-session';
import { db } from '@/lib/db';
import { blogImages, users } from '@/lib/db/schema';
import { readR2Config } from '@/lib/r2-client';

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
      ? (locale === 'en' ? 'Blog Images · Admin' : '博客图片 · 管理后台')
      : (locale === 'en' ? 'Page not found' : '页面不存在'),
    robots: { index: false, follow: false },
  };
}

export default async function AdminBlogImagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();

  const publicBase = readR2Config()?.publicBase ?? null;
  const rows = await db
    .select({
      id: blogImages.id,
      userId: blogImages.userId,
      ownerEmail: users.email,
      objectKey: blogImages.objectKey,
      sizeBytes: blogImages.sizeBytes,
      status: blogImages.status,
      createdAt: blogImages.createdAt,
      updatedAt: blogImages.updatedAt,
      referencedInPosts: sql<boolean>`exists (select 1 from posts p where p.content like '%' || "blog_images"."object_key" || '%')`,
      referencedInXhs: sql<boolean>`exists (select 1 from xiaohongshu_notes xn where xn.images::text like '%' || "blog_images"."object_key" || '%')`,
    })
    .from(blogImages)
    .leftJoin(users, eq(users.id, blogImages.userId))
    .orderBy(desc(blogImages.createdAt))
    .limit(300);

  return (
    <>
      <header className="mb-8">
        <h1 className="t-title-2">{locale === 'en' ? 'Blog images' : '博客图片账本'}</h1>
        <p className="t-footnote mt-2 text-white/65">
          {locale === 'en'
            ? 'Inspect uploaded R2 image objects (latest 300), detect unreferenced orphans across posts and RedNote drafts, and clean them up safely.'
            : '查看最近 300 条 R2 图片账本，自动比对文章与小红书草稿引用；清理孤儿图会同步删除 R2 对象和账本记录。'}
        </p>
      </header>
      <BlogImagesManager initialImages={rows} publicBase={publicBase} />
    </>
  );
}
