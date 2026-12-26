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
      ? 'Organizations · Meteor Pathfinder Sources Directory'
      : '机构目录 · Meteor Pathfinder 发布方与机会来源',
    description: isEn
      ? t('indexDescription.organization')
      : `${t('indexDescription.organization')}全部条目均保留可追溯的官方来源链接。`,
  };
}

export default async function PathfinderOrganizationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <DirectoryIndex kind="organization" locale={locale} />;
}
