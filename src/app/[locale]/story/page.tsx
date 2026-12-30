import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StoryLetter from '@/components/StoryLetter';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'StoryPage' });

  return {
    title: t('title'),
    description: t('description'),
    ...buildOpenGraphMetadata({ title: t('title'), description: t('description'), path: `/${locale}/story`, locale }),
  };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="story-page-scope min-h-screen bg-background text-foreground">
      <Header />

      <main className="relative overflow-hidden">
        {/* 暖色夜空背景 */}
        <div className="story-page-backdrop absolute inset-0" style={{ background: 'linear-gradient(to bottom, black, var(--site-panel) 50%, black)' }} aria-hidden="true" />
        <div className="story-ambient-orb absolute top-[-10%] left-[20%] w-[50%] h-[40%] bg-purple-700/10 rounded-full blur-[120px]" aria-hidden="true" />
        <div className="story-ambient-orb absolute bottom-[10%] right-[10%] w-[35%] h-[30%] bg-amber-600/8 rounded-full blur-[100px]" aria-hidden="true" />

        <StoryLetter />
      </main>

      <Footer />
    </div>
  );
}
