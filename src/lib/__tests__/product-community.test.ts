import { describe, expect, it, afterEach } from 'vitest';
import { products } from '@/data/products';
import {
  communityTargetId,
  getProductGithubLinks,
  isCommunityTargetId,
  makeCommunityExcerpt,
  stripCommunityTargetPrefix,
} from '../product-community-constants';
import {
  AdminCommunityReviewSchema,
  CommunityPostCreateSchema,
  isAllowedCoverImageUrl,
  isSafeHttpUrl,
} from '../product-community-validation';

const originalR2Base = process.env.R2_PUBLIC_BASE;

afterEach(() => {
  if (originalR2Base === undefined) delete process.env.R2_PUBLIC_BASE;
  else process.env.R2_PUBLIC_BASE = originalR2Base;
});

describe('产品社区命名空间与工具', () => {
  it('community targetId 前缀编解码与边界', () => {
    expect(communityTargetId('abc123')).toBe('community:abc123');
    expect(isCommunityTargetId('community:abc123')).toBe(true);
    expect(isCommunityTargetId('abc123')).toBe(false);
    expect(stripCommunityTargetPrefix('community:abc123')).toBe('abc123');
    expect(stripCommunityTargetPrefix('community:')).toBeNull();
    expect(stripCommunityTargetPrefix('blog-slug')).toBeNull();
  });

  it('站内全部 19 款产品均能正确派生 GitHub Fork / PR / Issues 链接', () => {
    expect(products).toHaveLength(19);
    for (const product of products) {
      const links = getProductGithubLinks(product.github);
      expect(links, `${product.id} 缺少有效 github 仓库链接`).not.toBeNull();
      expect(links!.fork).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/fork$/);
      expect(links!.pulls).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/pulls$/);
      expect(links!.issues).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+\/issues$/);
    }
  });

  it('getProductGithubLinks 拒绝非 github.com 或非法链接并剥离 .git', () => {
    expect(getProductGithubLinks('https://example.com/a/b')).toBeNull();
    expect(getProductGithubLinks('http://github.com/a/b')).toBeNull();
    expect(getProductGithubLinks('javascript:alert(1)')).toBeNull();
    expect(getProductGithubLinks('https://github.com/Meteorkid/XIsland.git')?.repo)
      .toBe('https://github.com/Meteorkid/XIsland');
  });

  it('makeCommunityExcerpt 清理 Markdown 语法并按长度截断', () => {
    const md = '# 标题\n\n看 [演示](https://example.com) ![图](https://cdn.example.com/a.png)\n```ts\nconst x = 1;\n```\n正文内容非常长非常长';
    const excerpt = makeCommunityExcerpt(md, 16);
    expect(excerpt).not.toContain('https://');
    expect(excerpt).not.toContain('const x');
    expect(excerpt.endsWith('…')).toBe(true);
  });
});

describe('产品社区参数校验', () => {
  it('URL 安全校验拒绝危险协议，并按 R2_PUBLIC_BASE 限定封面来源', () => {
    expect(isSafeHttpUrl('https://github.com/Meteorkid/XIsland/pull/1')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:image/png;base64,abc')).toBe(false);

    process.env.R2_PUBLIC_BASE = 'https://cdn.imagentx.top';
    expect(isAllowedCoverImageUrl('https://cdn.imagentx.top/blog/u1/abc.webp')).toBe(true);
    expect(isAllowedCoverImageUrl('https://evil.example.com/a.webp')).toBe(false);
  });

  it('发帖默认 submit=true（先审后发），并限制外链数量与协议', () => {
    const parsed = CommunityPostCreateSchema.safeParse({
      kind: 'showcase',
      title: '深色主题二创',
      content: '这是一个完整的二创说明，包含安装方法与效果描述。',
      externalLinks: [
        { type: 'github_pr', label: '我的 PR', url: 'https://github.com/Meteorkid/XIsland/pull/12' },
      ],
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.submit).toBe(true);
    }

    const badLink = CommunityPostCreateSchema.safeParse({
      kind: 'showcase',
      title: '非法外链测试',
      content: '这是一个包含危险协议外链的测试正文。',
      externalLinks: [{ type: 'other', label: 'bad', url: 'javascript:alert(1)' }],
    });
    expect(badLink.success).toBe(false);

    const tooManyLinks = CommunityPostCreateSchema.safeParse({
      kind: 'discussion',
      title: '外链超限测试',
      content: '这是一个测试外链上限的正文内容。',
      externalLinks: Array.from({ length: 7 }, (_, i) => ({
        type: 'other',
        label: `L${i}`,
        url: `https://example.com/${i}`,
      })),
    });
    expect(tooManyLinks.success).toBe(false);
  });

  it('管理员审核校验支持 approve / reject / takedown', () => {
    expect(
      AdminCommunityReviewSchema.safeParse({
        postId: 'abc',
        action: 'approve',
        expectedUpdatedAt: '2026-12-26T00:00:00.000Z',
      }).success,
    ).toBe(true);
    expect(
      AdminCommunityReviewSchema.safeParse({
        postId: 'abc',
        action: 'unknown',
      }).success,
    ).toBe(false);
  });
});

describe('产品社区列表查询生成 SQL', () => {
  process.env.DATABASE_URL ??= 'postgresql://user:pass@localhost/placeholder';

  it('不返回完整正文列，且相关子查询带表限定名', async () => {
    const { buildPublishedCommunityListQuery } = await import('../product-community');
    const generated = buildPublishedCommunityListQuery({
      productId: 'xisland',
      kind: 'showcase',
      sort: 'hot',
    }).toSQL().sql;

    expect(generated).toContain('"product_community_posts"."id"');
    expect(generated).not.toMatch(/=\s*"id"/);
    expect(generated).toContain('left("product_community_posts"."content", 240)');
    expect(generated).not.toMatch(/,\s*"product_community_posts"\."content",/);
    expect(generated).toContain("('community:' || \"product_community_posts\".\"id\")");
    expect(generated).toContain('FROM likes');
    expect(generated).toContain('FROM comments');
    expect(generated).toContain('FROM post_favorites');
    expect(generated).toContain('FROM page_views');
  });
});
