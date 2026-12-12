import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { loadDirectSeriesById } from '@/lib/tv-direct-series';

export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'private, no-store' };

/** 先校验影院权限，再加载指定剧集的完整线路。 */
export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session || !canAccessTv(session)) {
    return new NextResponse('Not found', { status: 404, headers });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id || id.length > 120) {
    return NextResponse.json({ error: 'invalid-id' }, { status: 400, headers });
  }

  const series = loadDirectSeriesById(id);
  if (!series) {
    return NextResponse.json({ error: 'not-found' }, { status: 404, headers });
  }

  return NextResponse.json({ series }, { headers });
}
