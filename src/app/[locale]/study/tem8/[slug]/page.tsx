import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getTem8Paper } from '@/lib/tem8/catalog';
import { tem8Text } from '@/components/tem8/tem8-text';
import Tem8PaperRunner from '@/components/tem8/Tem8PaperRunner';

export const dynamic = 'force-dynamic';

/**
 * 一套专八整卷。
 *
 * 试卷数据随代码上线；作答、计时与判分都在客户端完成，刷新后从 localStorage 恢复。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const copy = tem8Text[locale === 'en' ? 'en' : 'zh'];
  const paper = getTem8Paper(slug);
  if (!paper) return { title: copy.title, robots: { index: false, follow: false } };
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  return {
    title: `${paper.title[typedLocale]} · ${copy.title}`,
    description: paper.description[typedLocale].slice(0, 160),
    robots: { index: true, follow: true },
  };
}

export default async function Tem8PaperPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const paper = getTem8Paper(slug);
  if (!paper) notFound();
  return <Tem8PaperRunner key={paper.slug} paper={paper} locale={typedLocale} />;
}
