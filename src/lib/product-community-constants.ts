import type { LocalizedText } from '@/data/blog-sections';

/**
 * 产品社区的唯一枚举与命名空间配置。
 * 供数据库 schema、服务端校验、API 路由和前端组件共同引用，避免多处硬编码漂移。
 */

export const COMMUNITY_TARGET_PREFIX = 'community:';

export function communityTargetId(postId: string): string {
  return `${COMMUNITY_TARGET_PREFIX}${postId}`;
}

export function isCommunityTargetId(targetId: string): boolean {
  return targetId.startsWith(COMMUNITY_TARGET_PREFIX);
}

export function stripCommunityTargetPrefix(targetId: string): string | null {
  if (!isCommunityTargetId(targetId)) return null;
  const id = targetId.slice(COMMUNITY_TARGET_PREFIX.length);
  return id.length > 0 ? id : null;
}

export const COMMUNITY_POST_KINDS = ['discussion', 'question', 'showcase', 'tutorial'] as const;
export type CommunityPostKind = (typeof COMMUNITY_POST_KINDS)[number];

export const COMMUNITY_POST_STATUSES = ['draft', 'pending', 'published', 'rejected'] as const;
export type CommunityPostStatus = (typeof COMMUNITY_POST_STATUSES)[number];

export const COMMUNITY_EXTERNAL_LINK_TYPES = [
  'github_repo',
  'github_pr',
  'demo',
  'video',
  'download',
  'other',
] as const;
export type CommunityExternalLinkType = (typeof COMMUNITY_EXTERNAL_LINK_TYPES)[number];

export interface CommunityExternalLink {
  type: CommunityExternalLinkType;
  label: string;
  url: string;
}

export const COMMUNITY_KIND_LABELS: Record<CommunityPostKind, LocalizedText> = {
  discussion: { zh: '讨论', en: 'Discussion' },
  question: { zh: '提问', en: 'Question' },
  showcase: { zh: '二创作品', en: 'Remix & Showcase' },
  tutorial: { zh: '教程', en: 'Guide' },
};

export const COMMUNITY_LINK_TYPE_LABELS: Record<CommunityExternalLinkType, LocalizedText> = {
  github_repo: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
  github_pr: { zh: 'GitHub PR', en: 'GitHub PR' },
  demo: { zh: '在线体验', en: 'Live Demo' },
  video: { zh: '视频演示', en: 'Video' },
  download: { zh: '下载地址', en: 'Download' },
  other: { zh: '相关链接', en: 'Link' },
};

export const COMMUNITY_SORT_OPTIONS = ['latest', 'hot'] as const;
export type CommunitySort = (typeof COMMUNITY_SORT_OPTIONS)[number];

export const COMMUNITY_MAX_LINKS = 6;
export const COMMUNITY_PAGE_SIZE = 20;
export const COMMUNITY_PREVIEW_LIMIT = 4;

export interface ProductGithubLinks {
  repo: string;
  pulls: string;
  issues: string;
  fork: string;
}

/**
 * 从产品的 GitHub 仓库地址派生 Fork / PR / Issues 直达链接。
 * 只接受合法的 github.com 仓库路径，避免误拼出坏链或非预期协议。
 */
export function getProductGithubLinks(githubUrl?: string): ProductGithubLinks | null {
  if (!githubUrl) return null;
  let parsed: URL;
  try {
    parsed = new URL(githubUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') return null;

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) return null;

  const owner = segments[0];
  const repo = segments[1].replace(/\.git$/i, '');
  if (!owner || !repo) return null;

  const base = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  return {
    repo: base,
    pulls: `${base}/pulls`,
    issues: `${base}/issues`,
    fork: `${base}/fork`,
  };
}

/** 把 Markdown 正文压缩成卡片列表用的纯文本摘要（列表查询不拉正文，单篇/我的发帖可用） */
export function makeCommunityExcerpt(markdown: string, maxLength = 120): string {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trimEnd()}…`;
}
