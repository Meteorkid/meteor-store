import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { DirectoryIndex } from '@/components/pathfinder/DirectoryPage';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PathfinderHub.directory' });
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Topics · Meteor Pathfinder Opportunity Directory'
      : '主题索引 · Meteor Pathfinder 机会分类浏览',
    description: isEn
      ? t('indexDescription.topic')
      : `${t('indexDescription.topic')}覆盖 AI、前后端、科研、开源与学科竞赛方向。`,
  };
}

export default async function PathfinderTopicsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <DirectoryIndex kind="topic" locale={locale} />;
}
