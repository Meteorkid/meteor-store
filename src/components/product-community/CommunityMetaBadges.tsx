import {
  COMMUNITY_KIND_LABELS,
  COMMUNITY_LINK_TYPE_LABELS,
  type CommunityExternalLink,
  type CommunityPostKind,
  type CommunityPostStatus,
  type ProductGithubLinks,
} from '@/lib/product-community-constants';
import type { Locale } from '@/i18n/routing';

const KIND_STYLES: Record<CommunityPostKind, string> = {
  discussion: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
  question: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  showcase: 'border-violet-400/30 bg-violet-500/15 text-violet-200',
  tutorial: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
};

const STATUS_STYLES: Record<CommunityPostStatus, string> = {
  draft: 'border-white/15 bg-white/5 text-white/70',
  pending: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
  published: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
  rejected: 'border-red-400/30 bg-red-500/10 text-red-200',
};

const STATUS_LABELS: Record<CommunityPostStatus, { zh: string; en: string }> = {
  draft: { zh: '草稿', en: 'Draft' },
  pending: { zh: '待审核', en: 'Pending review' },
  published: { zh: '已发布', en: 'Published' },
  rejected: { zh: '已驳回', en: 'Rejected' },
};

export function CommunityKindBadge({
  kind,
  locale,
}: {
  kind: CommunityPostKind;
  locale: Locale;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${KIND_STYLES[kind]}`}
    >
      {COMMUNITY_KIND_LABELS[kind][locale]}
    </span>
  );
}

export function CommunityStatusBadge({
  status,
  locale,
}: {
  status: CommunityPostStatus;
  locale: Locale;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status][locale]}
    </span>
  );
}

export function CommunityAuthorAvatar({
  name,
  url,
  size = 'sm',
}: {
  name: string;
  url: string | null;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'md' ? 'h-9 w-9 text-sm' : 'h-6 w-6 text-[11px]';
  const initial = (name.trim()[0] ?? '?').toUpperCase();
  if (url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- 头像由 R2 提供，避免固定宽高裁剪失真
      <img
        src={url}
        alt=""
        loading="lazy"
        className={`${dim} shrink-0 rounded-full object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-violet-600 font-semibold text-white`}
    >
      {initial}
    </span>
  );
}

/** GitHub 协作入口条：让开发者直达对应产品仓库进行 Fork / 提 PR / 提 Issue。 */
export function CommunityGithubBar({
  githubLinks,
  locale,
  productName,
  compact = false,
}: {
  githubLinks: ProductGithubLinks;
  locale: Locale;
  productName: string;
  compact?: boolean;
}) {
  const copy =
    locale === 'en'
      ? {
          title: `Contribute to ${productName} on GitHub`,
          desc: 'Fork the repository to build extensions or fixes and submit a Pull Request directly. You can also link your repo or PR in a community showcase post.',
          pr: 'Pull Requests',
          fork: 'Fork & PR',
          issues: 'Issues',
          repo: 'Repository',
        }
      : {
          title: `在 GitHub 参与 ${productName} 二创与贡献`,
          desc: '欢迎直接 Fork 仓库做二创或修复问题，然后提交 Pull Request；也可以把你的仓库或 PR 链接发到下方社区帖展示交流。',
          pr: '查看 PR',
          fork: 'Fork 并提 PR',
          issues: '提交 Issue',
          repo: '查看仓库',
        };

  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] ${compact ? 'p-4' : 'p-5 md:p-6'}`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">{copy.title}</p>
          {!compact && <p className="t-footnote mt-1 max-w-2xl text-white/65">{copy.desc}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={githubLinks.fork}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.fork}
          </a>
          <a
            href={githubLinks.pulls}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {copy.pr}
          </a>
          <a
            href={githubLinks.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {copy.issues}
          </a>
          <a
            href={githubLinks.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {copy.repo}
          </a>
        </div>
      </div>
    </div>
  );
}

export function CommunityExternalLinksList({
  links,
  locale,
  compact = false,
}: {
  links: CommunityExternalLink[];
  locale: Locale;
  compact?: boolean;
}) {
  if (!links.length) return null;

  if (compact) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {links.slice(0, 3).map((link, idx) => (
          <span
            key={`${link.type}-${idx}`}
            className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/70"
          >
            {COMMUNITY_LINK_TYPE_LABELS[link.type][locale]}
          </span>
        ))}
        {links.length > 3 && (
          <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/60">
            +{links.length - 3}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {links.map((link, idx) => {
        const isPr = link.type === 'github_pr';
        return (
          <a
            key={`${link.url}-${idx}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
              isPr
                ? 'border-violet-400/30 bg-violet-500/10 hover:border-violet-400/50 hover:bg-violet-500/15'
                : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
            }`}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-violet-200">
                {COMMUNITY_LINK_TYPE_LABELS[link.type][locale]}
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-white">{link.label}</p>
            </div>
            <span aria-hidden="true" className="shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        );
      })}
    </div>
  );
}
