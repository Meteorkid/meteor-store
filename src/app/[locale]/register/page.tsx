import { redirect } from 'next/navigation';

/** 注册入口：登录页内已支持登录/注册切换，这里统一跳到注册态，避免旧链接 404 */
export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale === 'en' ? 'en' : 'zh'}/login?mode=register`);
}
