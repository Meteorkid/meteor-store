import { NextRequest, NextResponse } from 'next/server';
import { destroySession } from '@/lib/auth';
import { getSiteUrl } from '@/lib/constants';

/** 电视端「退出登录」：原生表单 POST，清 cookie 后跳回登录页。 */
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const locale = form?.get('locale') === 'en' ? 'en' : 'zh';

  await destroySession();

  return NextResponse.redirect(new URL(`${getSiteUrl()}/${locale}/tv-lite`), 303);
}
