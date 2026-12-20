import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { loadDirectMovieById } from '@/lib/tv-direct-movies';
import { loadDirectEpisode, loadDirectSeriesById } from '@/lib/tv-direct-series';

export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'private, no-store' };

/** 先校验影院权限，再查询指定作品或分集。 */
export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session || !canAccessTv(session)) {
    return new NextResponse('Not found', { status: 404, headers });
  }

  const params = request.nextUrl.searchParams;
  const id = params.get('id')?.trim();
  if (!id || id.length > 120) {
    return NextResponse.json({ error: 'invalid-id' }, { status: 400, headers });
  }

  const episode = params.get('episode');
  const movie = params.get('movie');
  const view = params.get('view');
  if ((movie !== null && movie !== '1') || (view !== null && view !== 'summary')
    || (movie !== null && (episode !== null || view !== null))
    || (episode !== null && view !== null)) {
    return NextResponse.json({ error: 'invalid-query' }, { status: 400, headers });
  }

  if (movie === '1') {
    const result = loadDirectMovieById(id);
    return result
      ? NextResponse.json({ movie: result }, { headers })
      : NextResponse.json({ error: 'not-found' }, { status: 404, headers });
  }

  if (episode !== null) {
    const number = Number(episode);
    if (!/^[1-9]\d*$/.test(episode) || !Number.isSafeInteger(number)) {
      return NextResponse.json({ error: 'invalid-episode' }, { status: 400, headers });
    }
    const result = loadDirectEpisode(id, number);
    return result
      ? NextResponse.json({ episode: result }, { headers })
      : NextResponse.json({ error: 'not-found' }, { status: 404, headers });
  }

  const series = loadDirectSeriesById(id, view === 'summary' ? 'summary' : 'full');
  return series
    ? NextResponse.json({ series }, { headers })
    : NextResponse.json({ error: 'not-found' }, { status: 404, headers });
}
