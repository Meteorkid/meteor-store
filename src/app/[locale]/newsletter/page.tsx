import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsletterSection from '@/components/NewsletterSection';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'NewsletterSection' });
  return {
    title: `${t('title')} | Meteor Store`,
    description: t('subtitle'),
  };
}

export default async function NewsletterPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <main id="main-content" className="study-newsletter-page pt-10">
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
