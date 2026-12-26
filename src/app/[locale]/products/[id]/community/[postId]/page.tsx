import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PostStats from '@/components/PostStats';
import CommentSection from '@/components/CommentSection';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { SITE_URL } from '@/lib/constants';
import { formatDotDate } from '@/lib/date-format';
import { markdownToHtml } from '@/lib/markdown';
import { findProduct } from '@/lib/products';
import { localizeProduct } from '@/data/products';
import { buildOpenGraphMetadata, notFoundTitle, safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema } from '@/lib/structured-data';
import {
  communityTargetId,
  makeCommunityExcerpt,
} from '@/lib/product-community-constants';
import { getCommunityPostById } from '@/lib/product-community';
import {
  CommunityAuthorAvatar,
  CommunityExternalLinksList,
  CommunityKindBadge,
  CommunityStatusBadge,
} from '@/components/product-community/CommunityMetaBadges';
import CommunityPostActions from '@/components/product-community/CommunityPostActions';

export const dynamic = 'force-dynamic';

interface CommunityDetailPageProps {
  params: Promise<{ locale: string; id: string; postId: string }>;
}

export async function generateMetadata({ params }: CommunityDetailPageProps): Promise<Metadata> {
  const { locale, id, postId } = await params;
  const raw = findProduct(id);
  const post = raw ? await getCommunityPostById(postId) : null;
  if (!raw || !post || post.productId !== id) {
    return { title: notFoundTitle(locale), robots: { index: false, follow: false } };
  }
  if (post.status !== 'published') {
    const session = await getSession();
    const canView =
      session && (session.userId === post.authorId || isAdminSession(session));
    if (!canView) {
      return { title: notFoundTitle(locale), robots: { index: false, follow: false } };
    }
    return { title: post.title, robots: { index: false, follow: false } };
  }
  const product = localizeProduct(raw, locale as Locale);
  const description = makeCommunityExcerpt(post.content, 140);
  return {
    title: `${post.title} - ${product.name}`,
    description,
    ...buildOpenGraphMetadata({
      title: `${post.title} - ${product.name}`,
      description,
      path: `/${locale}/products/${product.id}/community/${post.id}`,
      locale,
      image: post.coverImageUrl ?? product.media?.cover,
      imageAlt: post.title,
      imageWidth: 1280,
      imageHeight: 720,
    }),
  };
}

export default async function ProductCommunityPostPage({ params }: CommunityDetailPageProps) {
  const { locale, id, postId } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const raw = findProduct(id);
  if (!raw) notFound();

  const post = await getCommunityPostById(postId);
  if (!post || post.productId !== id) notFound();

  const session = await getSession();
  const isAdmin = Boolean(session && isAdminSession(session));
  const isAuthor = Boolean(session && session.userId === post.authorId);
  const isPublished = post.status === 'published';

  if (!isPublished && !isAuthor && !isAdmin) notFound();

  const product = localizeProduct(raw, loc);
  const t = await getTranslations({ locale, namespace: 'ProductCommunity' });
  const tNav = await getTranslations({ locale, namespace: 'Header' });
  const targetId = communityTargetId(post.id);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tNav('home'), url: `${SITE_URL}/${locale}` },
    { name: tNav('products'), url: `${SITE_URL}/${locale}/products` },
    { name: product.name, url: `${SITE_URL}/${locale}/products/${product.id}` },
    { name: t('eyebrow'), url: `${SITE_URL}/${locale}/products/${product.id}/community` },
    { name: post.title, url: `${SITE_URL}/${locale}/products/${product.id}/community/${post.id}` },
  ]);

  return (
    <div className="min-h-screen bg-black text-white">
      {isPublished && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
        />
      )}
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-10 md:py-14">
        <Link
          href={`/products/${product.id}/community`}
          className="t-footnote mb-8 inline-flex min-h-8 items-center gap-1.5 text-white/65 transition-colors hover:text-white"
        >
          <span aria-hidden="true">←</span> {t('backToCommunity', { name: product.name })}
        </Link>

        {!isPublished && (
          <div className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <div className="flex flex-wrap items-center gap-2">
              <CommunityStatusBadge status={post.status} locale={loc} />
              <span>{t('nonPublishedBanner')}</span>
            </div>
            {post.status === 'rejected' && post.reviewNote && (
              <p className="t-footnote mt-2 text-red-200">
                {t('rejectReason', { note: post.reviewNote })}
              </p>
            )}
          </div>
        )}

        <article>
          <header className="mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <CommunityKindBadge kind={post.kind} locale={loc} />
              <time className="t-footnote tabular-nums text-white/60" dateTime={post.publishedAt ?? post.createdAt}>
                {formatDotDate(post.publishedAt ?? post.createdAt)}
              </time>
            </div>
            <h1 className="t-title-1 break-words text-white">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3">
                <CommunityAuthorAvatar name={post.authorName} url={post.authorAvatarUrl} size="md" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{post.authorName}</p>
                  {post.authorBio && (
                    <p className="t-footnote truncate text-white/60">{post.authorBio}</p>
                  )}
                </div>
              </div>
              <CommunityPostActions
                productId={product.id}
                postId={post.id}
                isPublished={isPublished}
                canManage={isAuthor || isAdmin}
              />
            </div>
          </header>

          {post.coverImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- 社区封面来自 R2，保持原始宽高比
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="mb-8 w-full rounded-2xl border border-white/10 object-cover"
            />
          )}

          {post.externalLinks.length > 0 && (
            <section aria-label={t('externalLinksLabel')} className="mb-8">
              <p className="t-footnote mb-2.5 text-white/65">{t('externalLinksLabel')}</p>
              <CommunityExternalLinksList links={post.externalLinks} locale={loc} />
            </section>
          )}

          <div
            className="blog-prose prose-invert prose max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-white prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-[1.5rem] prose-h3:mt-8 prose-h3:text-[1.125rem] prose-h3:text-white/80 prose-p:text-[1rem] prose-p:leading-[1.8] prose-p:text-white/75 prose-li:text-[1rem] prose-li:leading-[1.8] prose-li:text-white/75 prose-a:text-violet-200 prose-a:underline prose-a:decoration-violet-300/30 prose-a:underline-offset-4 prose-blockquote:border-l-2 prose-blockquote:border-white/15 prose-blockquote:not-italic prose-blockquote:text-white/60 prose-strong:text-white prose-code:rounded prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-emerald-300 prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-2xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-white/[0.03] prose-hr:border-white/10 prose-img:rounded-2xl"
            dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
          />
        </article>

        {isPublished && (
          <>
            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <PostStats
                targetId={targetId}
                initialViewCount={post.viewCount}
                initialLikeCount={post.likeCount}
                initialCommentCount={post.commentCount}
                initialFavoriteCount={post.favoriteCount}
              />
            </div>

            <CommentSection targetId={targetId} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
