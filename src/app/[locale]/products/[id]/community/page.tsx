import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductLogo from '@/components/ProductLogo';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { SITE_URL } from '@/lib/constants';
import { findProduct } from '@/lib/products';
import { localizeProduct } from '@/data/products';
import { markdownToHtml } from '@/lib/markdown';
import { buildOpenGraphMetadata, notFoundTitle, safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';
import {
  COMMUNITY_POST_KINDS,
  COMMUNITY_SORT_OPTIONS,
  getProductGithubLinks,
  type CommunityPostKind,
  type CommunitySort,
} from '@/lib/product-community-constants';
import {
  countPublishedCommunityPosts,
  getCommunityPostById,
  listMyCommunityPosts,
  listPublishedCommunityPosts,
  type CommunityPostDetail,
} from '@/lib/product-community';
import CommunityBoard from '@/components/product-community/CommunityBoard';
import { CommunityGithubBar } from '@/components/product-community/CommunityMetaBadges';

export const dynamic = 'force-dynamic';

interface CommunityPageProps {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ kind?: string; sort?: string; compose?: string; edit?: string }>;
}

export async function generateMetadata({ params }: CommunityPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const raw = findProduct(id);
  if (!raw) {
    return { title: notFoundTitle(locale), robots: { index: false, follow: false } };
  }
  const product = localizeProduct(raw, locale as Locale);
  const t = await getTranslations({ locale, namespace: 'ProductCommunity' });
  const title = t('pageMetaTitle', { name: product.name });
  const description = t('pageMetaDesc', { name: product.name });
  return {
    title,
    description,
    ...buildOpenGraphMetadata({
      title,
      description,
      path: `/${locale}/products/${product.id}/community`,
      locale,
      image: product.media?.cover,
      imageAlt: product.name,
      imageWidth: 1280,
      imageHeight: 720,
    }),
  };
}

export default async function ProductCommunityPage({ params, searchParams }: CommunityPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const raw = findProduct(id);
  if (!raw) notFound();

  const product = localizeProduct(raw, loc);
  const t = await getTranslations({ locale, namespace: 'ProductCommunity' });
  const tNav = await getTranslations({ locale, namespace: 'Header' });
  const { kind: kindParam, sort: sortParam, compose, edit } = await searchParams;

  const activeKind =
    kindParam && (COMMUNITY_POST_KINDS as readonly string[]).includes(kindParam)
      ? (kindParam as CommunityPostKind)
      : undefined;
  const activeSort: CommunitySort =
    sortParam && (COMMUNITY_SORT_OPTIONS as readonly string[]).includes(sortParam)
      ? (sortParam as CommunitySort)
      : 'latest';

  const session = await getSession();
  const [posts, total, myPosts] = await Promise.all([
    listPublishedCommunityPosts({ productId: product.id, kind: activeKind, sort: activeSort }),
    countPublishedCommunityPosts(product.id, activeKind),
    session
      ? listMyCommunityPosts({ productId: product.id, authorId: session.userId })
      : Promise.resolve([]),
  ]);

  let editingPost: CommunityPostDetail | null = null;
  if (edit && session) {
    const candidate = await getCommunityPostById(edit);
    if (
      candidate &&
      candidate.productId === product.id &&
      (candidate.authorId === session.userId || isAdminSession(session)) &&
      (candidate.status !== 'pending' || isAdminSession(session))
    ) {
      editingPost = candidate;
    }
  }

  const githubLinks = getProductGithubLinks(product.github);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tNav('home'), url: `${SITE_URL}/${locale}` },
    { name: tNav('products'), url: `${SITE_URL}/${locale}/products` },
    { name: product.name, url: `${SITE_URL}/${locale}/products/${product.id}` },
    { name: t('eyebrow'), url: `${SITE_URL}/${locale}/products/${product.id}/community` },
  ]);

  async function renderPreview(markdown: string): Promise<string> {
    'use server';
    return markdownToHtml(markdown.slice(0, 20_000));
  }

  return (
    <div className="study-product-subpage min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <Header />
      <main className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
        <Link
          href={`/products/${product.id}`}
          className="t-footnote mb-8 inline-flex min-h-8 items-center gap-1.5 text-white/65 transition-colors hover:text-white"
        >
          <span aria-hidden="true">←</span> {t('backToProduct', { name: product.name })}
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-3">
            <ProductLogo src={product.logo} size={44} />
            <div className="min-w-0">
              <p className="t-eyebrow text-violet-300">{t('eyebrow')}</p>
              <h1 className="t-title-2 mt-0.5 break-words text-white">
                {t('pageTitle', { name: product.name })}
              </h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
            {t('pageSubtitle')}
          </p>
        </header>

        {githubLinks && (
          <div className="mb-8">
            <CommunityGithubBar
              githubLinks={githubLinks}
              locale={loc}
              productName={product.name}
            />
          </div>
        )}

        <CommunityBoard
          productId={product.id}
          productName={product.name}
          posts={posts}
          total={total}
          activeKind={activeKind}
          activeSort={activeSort}
          myPosts={myPosts}
          initialComposerOpen={compose === '1'}
          editingPost={editingPost}
          renderPreview={renderPreview}
        />
      </main>
      <Footer />
    </div>
  );
}
