import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import {
  COMMUNITY_PREVIEW_LIMIT,
  getProductGithubLinks,
} from '@/lib/product-community-constants';
import {
  countPublishedCommunityPosts,
  listPublishedCommunityPosts,
  type CommunityPostSummary,
} from '@/lib/product-community';
import { formatDotDate } from '@/lib/date-format';
import {
  CommunityAuthorAvatar,
  CommunityExternalLinksList,
  CommunityGithubBar,
  CommunityKindBadge,
} from './CommunityMetaBadges';

/**
 * 产品详情页里的轻量社区预览区。
 * 查询失败时静默降级为空列表，保证产品页不会因社区表异常而 500。
 */
export default async function ProductCommunityPreview({
  productId,
  productName,
  githubUrl,
  locale,
}: {
  productId: string;
  productName: string;
  githubUrl?: string;
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: 'ProductCommunity' });
  const githubLinks = getProductGithubLinks(githubUrl);

  let posts: CommunityPostSummary[] = [];
  let total = 0;
  try {
    [posts, total] = await Promise.all([
      listPublishedCommunityPosts({
        productId,
        sort: 'latest',
        limit: COMMUNITY_PREVIEW_LIMIT,
        offset: 0,
      }),
      countPublishedCommunityPosts(productId),
    ]);
  } catch (error) {
    console.error('加载产品社区预览失败，按空列表降级:', { productId, error });
  }

  return (
    <section
      id="community"
      aria-labelledby="product-community-heading"
      className="study-window-panel mb-20 scroll-mt-24"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-eyebrow mb-2 text-violet-300">{t('eyebrow')}</p>
          <h2 id="product-community-heading" className="t-title-2 text-white">
            {t('previewTitle', { name: productName })}
          </h2>
          <p className="t-footnote mt-2 max-w-2xl text-white/65">{t('previewSubtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href={`/products/${productId}/community?compose=1`}
            className="inline-flex min-h-10 items-center rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {t('newPostCta')}
          </Link>
          <Link
            href={`/products/${productId}/community`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {t('enterCommunity')}
            {total > 0 && <span className="tabular-nums text-white/65">({total})</span>}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {githubLinks && (
        <div className="mb-6">
          <CommunityGithubBar
            githubLinks={githubLinks}
            locale={locale}
            productName={productName}
            compact
          />
        </div>
      )}

      {posts.length === 0 ? (
        <div className="glass-card rounded-2xl border border-white/10 px-6 py-10 text-center">
          <p className="text-sm text-white/75">{t('emptyPreview')}</p>
          <p className="t-footnote mt-1.5 text-white/60">{t('reviewNoticeShort')}</p>
          <Link
            href={`/products/${productId}/community?compose=1`}
            className="mt-5 inline-flex min-h-10 items-center rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            {t('beFirstCta')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/products/${productId}/community/${post.id}`}
              className="glass-card group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              <div className="flex gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <CommunityKindBadge kind={post.kind} locale={locale} />
                    <time className="t-footnote tabular-nums text-white/60" dateTime={post.publishedAt ?? post.createdAt}>
                      {formatDotDate(post.publishedAt ?? post.createdAt)}
                    </time>
                  </div>
                  <h3 className="t-title-4 line-clamp-2 text-white transition-colors group-hover:text-violet-200">
                    {post.title}
                  </h3>
                  <p className="t-footnote mt-1.5 line-clamp-2 text-white/65">{post.excerpt}</p>
                </div>
                {post.coverImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element -- 社区封面来自 R2，支持任意上传尺寸
                  <img
                    src={post.coverImageUrl}
                    alt=""
                    loading="lazy"
                    className="h-20 w-28 shrink-0 rounded-xl border border-white/10 object-cover"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                <div className="flex min-w-0 items-center gap-2">
                  <CommunityAuthorAvatar name={post.authorName} url={post.authorAvatarUrl} />
                  <span className="t-footnote truncate text-white/70">{post.authorName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <CommunityExternalLinksList links={post.externalLinks} locale={locale} compact />
                  <span className="t-footnote tabular-nums text-white/60">
                    {t('countsInline', { likes: post.likeCount, comments: post.commentCount })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
