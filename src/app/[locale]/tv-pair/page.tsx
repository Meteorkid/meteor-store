import type { Metadata } from 'next';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { getTvPairing } from '@/lib/tv/pairing';
import { buildLoginHref } from '@/lib/login-return';
import { redirect } from '@/i18n/navigation';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '授权 Meteor TV',
  robots: { index: false, follow: false },
};

const copy = {
  zh: {
    title: '授权这台电视',
    lede: '确认下面的代码与电视屏幕一致。授权后，电视会自动登录，不需要在遥控器上输入密码。',
    codeLabel: '电视上的 6 位代码',
    approve: '授权这台电视',
    account: '当前账号',
    successTitle: '已授权',
    successBody: '电视会在几秒内自动刷新并进入 Meteor TV。现在可以关掉这个页面。',
    invalid: '这个代码不存在或已经过期。请回到电视上刷新，获取新的代码。',
    noAccess: '当前账号没有 Meteor TV 权限，请换用电视专用账号。',
    back: '返回 TV 登录页',
  },
  en: {
    title: 'Authorize this TV',
    lede: 'Make sure the code matches the one on your TV. After approval the TV signs in automatically, with no remote typing.',
    codeLabel: '6-digit code on the TV',
    approve: 'Authorize this TV',
    account: 'Signed in as',
    successTitle: 'Authorized',
    successBody: 'The TV will refresh and enter Meteor TV within a few seconds. You can close this page.',
    invalid: 'This code is missing or expired. Refresh the TV to get a new one.',
    noAccess: 'This account cannot access Meteor TV. Use the TV account instead.',
    back: 'Back to TV sign-in',
  },
} as const;

export default async function TvPairPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ code?: string; ok?: string; e?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'zh' | 'en' = rawLocale === 'en' ? 'en' : 'zh';
  const t = copy[locale];
  const { code = '', ok, e } = await searchParams;

  const session = await getSession();
  if (!session) {
    const next = `/tv-pair?code=${encodeURIComponent(code)}`;
    return redirect({ href: buildLoginHref(next), locale });
  }

  const pairing = getTvPairing(code);
  const hasAccess = canAccessTv(session);
  const success = ok === '1';

  return (
    <div className="min-h-screen bg-[#05060a] px-6 py-12 text-white">
      <main className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-xl items-center justify-center">
        <section className="w-full rounded-[32px] border border-white/10 bg-white/[0.045] p-8 shadow-[0_30px_100px_rgba(0,0,0,.5)] backdrop-blur-2xl sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">METEOR TV</p>
          {success ? (
            <>
              <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">{t.successTitle}</h1>
              <p className="mt-4 text-sm leading-7 text-white/60">{t.successBody}</p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                {code}
              </div>
            </>
          ) : (
            <>
              <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">{t.title}</h1>
              <p className="mt-4 text-sm leading-7 text-white/60">{t.lede}</p>

              <div className="mt-7 rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/35">{t.account}</p>
                <p className="mt-1 text-sm text-white/80">{session.name || session.email}</p>
              </div>

              {!hasAccess || !pairing ? (
                <p className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/10 px-5 py-4 text-sm leading-6 text-amber-100/80">
                  {!hasAccess ? t.noAccess : t.invalid}
                </p>
              ) : (
                <form method="post" action="/api/tv/quick-connect/approve" className="mt-7">
                  <input type="hidden" name="locale" value={locale} />
                  <label className="block text-xs uppercase tracking-[0.18em] text-white/35" htmlFor="pair-code">
                    {t.codeLabel}
                  </label>
                  <input
                    id="pair-code"
                    name="code"
                    defaultValue={code}
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    className="mt-2 w-full rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 text-center font-mono text-2xl tracking-[0.35em] text-white outline-none focus:border-white/30 focus:bg-white/[0.09]"
                  />
                  {e === '3' && <p className="mt-3 text-sm text-amber-200/80">操作太频繁，请稍后再试。</p>}
                  <button
                    type="submit"
                    className="mt-5 w-full rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-white/90"
                  >
                    {t.approve}
                  </button>
                </form>
              )}

              <a className="mt-6 inline-block text-sm text-white/40 underline-offset-4 hover:text-white/70 hover:underline" href={`/${locale}/tv-lite`}>
                {t.back}
              </a>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
