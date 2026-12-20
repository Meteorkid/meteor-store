import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { priceCommand, updatePrice } from '@/lib/pricing/admin';
import { PriceError } from '@/lib/pricing/catalog';
import { loadDashboard } from '@/lib/pricing/store';

const reply = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });

export async function GET() {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return reply({ error: 'Not found' }, 404);
  try {
    return reply(await loadDashboard());
  } catch {
    return reply({ error: 'unavailable' }, 503);
  }
}

export async function PATCH(request: NextRequest) {
  const originError = assertMatchingOrigin(request);
  if (originError || !request.headers.get('origin')) return reply({ error: 'origin' }, 403);
  const session = await getSession();
  if (!session || !isAdminSession(session)) return reply({ error: 'Not found' }, 404);
  const ip = getClientIp(request);
  const { limited } = await rateLimit(`admin-pricing:${session.userId}:${ip}`, 20, 60_000, { failClosed: true, fallback: 'memory' });
  if (limited) return reply({ error: 'rateLimit' }, 429);
  const parsed = priceCommand.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply({ error: 'invalidTerms' }, 400);
  try {
    const result = await updatePrice(parsed.data, { adminId: session.userId, adminEmail: session.email, ip });
    return reply('observed' in result ? result : { success: true });
  } catch (error) {
    if (error instanceof PriceError) return reply({ error: error.code }, error.status);
    return reply({ error: 'unavailable' }, 503);
  }
}
