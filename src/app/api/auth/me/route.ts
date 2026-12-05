import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { canAccessTv } from '@/lib/tv-access';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const [row] = await db
    .select({
      avatarUrl: users.avatarUrl,
      bio: users.bio,
      isStudent: users.isStudent,
    })
    .from(users)
    .where(eq(users.id, session.userId))
    .limit(1);

  const { hasTvMembership, ...account } = session;
  return NextResponse.json({
    user: {
      ...account,
      id: session.userId,
      avatarUrl: row?.avatarUrl ?? null,
      bio: row?.bio ?? null,
      isStudent: row?.isStudent ?? false,
      isAdmin: isAdminSession(session),
      canAccessTv: canAccessTv({ ...account, hasTvMembership }),
    },
  }, { headers: { 'Cache-Control': 'no-store' } });
}
