import { NextRequest, NextResponse } from 'next/server';
import { desc, eq, sql } from 'drizzle-orm';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { getSession } from '@/lib/auth';
import { deleteBlogImageObject } from '@/lib/blog-image-storage';
import { assertMatchingOrigin } from '@/lib/csrf';
import { db } from '@/lib/db';
import { blogImages, users } from '@/lib/db/schema';
import { readR2Config } from '@/lib/r2-client';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const headers = { 'Cache-Control': 'no-store' };

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
}

export async function GET() {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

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

  return NextResponse.json({ images: rows, publicBase }, { headers });
}

export async function DELETE(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-blog-images-delete:ip:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) return NextResponse.json({ error: '请求过于频繁' }, { status: 429, headers });

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const id = req.nextUrl.searchParams.get('id')?.trim();
  const force = req.nextUrl.searchParams.get('force') === '1';
  if (!id || id.length > 120) {
    return NextResponse.json({ error: '缺少有效的 id 参数' }, { status: 400, headers });
  }

  const [row] = await db
    .select({
      id: blogImages.id,
      objectKey: blogImages.objectKey,
      sizeBytes: blogImages.sizeBytes,
      referencedInPosts: sql<boolean>`exists (select 1 from posts p where p.content like '%' || "blog_images"."object_key" || '%')`,
      referencedInXhs: sql<boolean>`exists (select 1 from xiaohongshu_notes xn where xn.images::text like '%' || "blog_images"."object_key" || '%')`,
    })
    .from(blogImages)
    .where(eq(blogImages.id, id))
    .limit(1);

  if (!row) return NextResponse.json({ error: '图片记录不存在' }, { status: 404, headers });

  const referenced = Boolean(row.referencedInPosts || row.referencedInXhs);
  if (referenced && !force) {
    return NextResponse.json(
      { error: '图片仍被文章或小红书草稿引用，请先移除引用后再删除' },
      { status: 409, headers },
    );
  }

  const r2Result = await deleteBlogImageObject(row.objectKey);
  if (r2Result === 'failed') {
    return NextResponse.json({ error: '对象存储删除失败，未清除账本记录' }, { status: 502, headers });
  }

  await db.delete(blogImages).where(eq(blogImages.id, id));
  await logAdminAction(session, {
    action: 'blog-image.delete',
    targetType: 'blog_image',
    targetId: id,
    detail: { objectKey: row.objectKey, sizeBytes: row.sizeBytes, r2Result, forced: referenced && force },
    ip,
  });

  return NextResponse.json({ success: true, r2Result }, { headers });
}
