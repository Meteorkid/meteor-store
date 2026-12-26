'use client';

import { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { buildLocalizedLoginHref } from '@/lib/login-return';
import { useAuth } from '@/components/AuthProvider';
import { formatDotDate } from '@/lib/date-format';
import {
  COMMUNITY_EXTERNAL_LINK_TYPES,
  COMMUNITY_KIND_LABELS,
  COMMUNITY_LINK_TYPE_LABELS,
  COMMUNITY_MAX_LINKS,
  COMMUNITY_POST_KINDS,
  type CommunityExternalLink,
  type CommunityExternalLinkType,
  type CommunityPostKind,
  type CommunitySort,
} from '@/lib/product-community-constants';
import type { CommunityPostDetail, CommunityPostSummary } from '@/lib/product-community';
import type { Locale } from '@/i18n/routing';
import {
  CommunityAuthorAvatar,
  CommunityExternalLinksList,
  CommunityKindBadge,
  CommunityStatusBadge,
} from './CommunityMetaBadges';

interface CommunityBoardProps {
  productId: string;
  productName: string;
  posts: CommunityPostSummary[];
  total: number;
  activeKind?: CommunityPostKind;
  activeSort: CommunitySort;
  myPosts: CommunityPostSummary[];
  initialComposerOpen: boolean;
  editingPost: CommunityPostDetail | null;
  renderPreview: (markdown: string) => Promise<string>;
}

const DEFAULT_LINK: CommunityExternalLink = {
  type: 'github_pr',
  label: '',
  url: '',
};

export default function CommunityBoard({
  productId,
  productName,
  posts,
  total,
  activeKind,
  activeSort,
  myPosts: initialMyPosts,
  initialComposerOpen,
  editingPost,
  renderPreview,
}: CommunityBoardProps) {
  const t = useTranslations('ProductCommunity');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { user } = useAuth();

  const [myPosts, setMyPosts] = useState<CommunityPostSummary[]>(initialMyPosts);
  const [composerOpen, setComposerOpen] = useState(initialComposerOpen || Boolean(editingPost));
  const [editingId, setEditingId] = useState<string | null>(editingPost?.id ?? null);
  const [editingUpdatedAt, setEditingUpdatedAt] = useState<string | null>(
    editingPost?.updatedAt ?? null,
  );

  const [kind, setKind] = useState<CommunityPostKind>(editingPost?.kind ?? 'showcase');
  const [title, setTitle] = useState(editingPost?.title ?? '');
  const [content, setContent] = useState(editingPost?.content ?? '');
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(
    editingPost?.coverImageUrl ?? null,
  );
  const [links, setLinks] = useState<CommunityExternalLink[]>(editingPost?.externalLinks ?? []);

  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [previewHtml, setPreviewHtml] = useState('');
  const [previewLoading, setPreviewLoading] = useState(false);

  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [busyMyPostId, setBusyMyPostId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function goToLogin() {
    window.location.href = buildLocalizedLoginHref(
      `${window.location.pathname}${window.location.search}`,
      locale,
    );
  }

  function resetComposer() {
    setEditingId(null);
    setEditingUpdatedAt(null);
    setKind('showcase');
    setTitle('');
    setContent('');
    setCoverImageUrl(null);
    setLinks([]);
    setTab('write');
    setPreviewHtml('');
    setError('');
  }

  function openNewComposer() {
    if (!user) {
      goToLogin();
      return;
    }
    resetComposer();
    setNotice('');
    setComposerOpen(true);
  }

  async function switchTab(next: 'write' | 'preview') {
    setTab(next);
    if (next === 'preview') {
      setPreviewLoading(true);
      try {
        const html = await renderPreview(content);
        setPreviewHtml(html);
      } finally {
        setPreviewLoading(false);
      }
    }
  }

  async function uploadImage(file: File, target: 'cover' | 'inline') {
    if (!user) {
      goToLogin();
      return;
    }
    setError('');
    if (target === 'cover') setUploadingCover(true);
    else setUploadingInline(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/blog/upload-image', { method: 'POST', body: formData });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.url) {
        throw new Error(data?.error || t('uploadFailed'));
      }
      if (target === 'cover') {
        setCoverImageUrl(data.url);
      } else {
        const snippet = `\n![${file.name.replace(/[\[\]]/g, '')}](${data.url})\n`;
        const el = textareaRef.current;
        if (el) {
          const start = el.selectionStart ?? content.length;
          const end = el.selectionEnd ?? content.length;
          setContent((prev) => `${prev.slice(0, start)}${snippet}${prev.slice(end)}`);
        } else {
          setContent((prev) => `${prev}${snippet}`);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('uploadFailed'));
    } finally {
      if (target === 'cover') setUploadingCover(false);
      else setUploadingInline(false);
    }
  }

  function addLink() {
    if (links.length >= COMMUNITY_MAX_LINKS) return;
    setLinks((prev) => [...prev, { ...DEFAULT_LINK }]);
  }

  function updateLink(index: number, patch: Partial<CommunityExternalLink>) {
    setLinks((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function removeLink(index: number) {
    setLinks((prev) => prev.filter((_, i) => i !== index));
  }

  async function refreshMyPosts() {
    const res = await fetch(`/api/products/${encodeURIComponent(productId)}/community?mine=1`);
    if (res.ok) {
      const data = await res.json();
      setMyPosts(data.posts ?? []);
    }
  }

  async function handleSubmit(submitForReview: boolean) {
    if (!user) {
      goToLogin();
      return;
    }
    if (submitting) return;
    setError('');
    setNotice('');
    setSubmitting(true);

    const cleanedLinks = links
      .map((l) => ({ type: l.type, label: l.label.trim(), url: l.url.trim() }))
      .filter((l) => l.label.length > 0 || l.url.length > 0);

    try {
      const endpoint = editingId
        ? `/api/products/${encodeURIComponent(productId)}/community/${encodeURIComponent(editingId)}`
        : `/api/products/${encodeURIComponent(productId)}/community`;
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(editingId ? { action: 'update', expectedUpdatedAt: editingUpdatedAt ?? undefined } : {}),
          kind,
          title: title.trim(),
          content: content.trim(),
          coverImageUrl: coverImageUrl || null,
          externalLinks: cleanedLinks,
          locale,
          submit: submitForReview,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || t('submitFailed'));
      }

      setNotice(submitForReview ? t('submittedPendingNotice') : t('savedDraftNotice'));
      resetComposer();
      setComposerOpen(false);
      await refreshMyPosts();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('submitFailed'));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleWithdraw(post: CommunityPostSummary) {
    setBusyMyPostId(post.id);
    setError('');
    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(productId)}/community/${encodeURIComponent(post.id)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'withdraw', expectedUpdatedAt: post.updatedAt }),
        },
      );
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t('actionFailed'));
      await refreshMyPosts();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('actionFailed'));
    } finally {
      setBusyMyPostId(null);
    }
  }

  async function handleDelete(postId: string) {
    if (!window.confirm(t('confirmDelete'))) return;
    setBusyMyPostId(postId);
    setError('');
    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(productId)}/community/${encodeURIComponent(postId)}`,
        { method: 'DELETE' },
      );
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t('actionFailed'));
      setMyPosts((prev) => prev.filter((p) => p.id !== postId));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('actionFailed'));
    } finally {
      setBusyMyPostId(null);
    }
  }

  function buildFilterHref(nextKind?: CommunityPostKind, nextSort?: CommunitySort) {
    const params = new URLSearchParams();
    if (nextKind) params.set('kind', nextKind);
    if (nextSort && nextSort !== 'latest') params.set('sort', nextSort);
    const qs = params.toString();
    return `/products/${productId}/community${qs ? `?${qs}` : ''}`;
  }

  return (
    <div className="space-y-8">
      {/* 顶部筛选与发帖动作栏 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t('filterAriaLabel')}>
          <Link
            href={buildFilterHref(undefined, activeSort)}
            className={`inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm transition-colors ${
              !activeKind
                ? 'border-white/30 bg-white/15 font-medium text-white'
                : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white'
            }`}
          >
            {t('filterAll')}
          </Link>
          {COMMUNITY_POST_KINDS.map((item) => (
            <Link
              key={item}
              href={buildFilterHref(item, activeSort)}
              className={`inline-flex min-h-9 items-center rounded-full border px-3.5 text-sm transition-colors ${
                activeKind === item
                  ? 'border-violet-400/50 bg-violet-500/20 font-medium text-white'
                  : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white'
              }`}
            >
              {COMMUNITY_KIND_LABELS[item][locale]}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-0.5">
            {(['latest', 'hot'] as const).map((sortOption) => (
              <Link
                key={sortOption}
                href={buildFilterHref(activeKind, sortOption)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  activeSort === sortOption
                    ? 'bg-white/15 text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {sortOption === 'latest' ? t('sortLatest') : t('sortHot')}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={composerOpen ? () => setComposerOpen(false) : openNewComposer}
            className="inline-flex min-h-9 items-center rounded-full bg-violet-600 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            {composerOpen ? t('closeComposer') : t('newPostCta')}
          </button>
        </div>
      </div>

      {/* 反馈提示 */}
      {notice && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3.5 text-sm text-emerald-200"
        >
          {notice}
        </div>
      )}
      {error && !composerOpen && (
        <div role="alert" className="rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-3.5 text-sm text-red-200">
          {error}
        </div>
      )}

      {/* 发帖 / 编辑编辑器 */}
      {composerOpen && (
        <section className="glass-card rounded-3xl border border-white/15 p-5 md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="t-title-3 text-white">
                {editingId ? t('editPostTitle') : t('composeTitle', { name: productName })}
              </h2>
              <p className="t-footnote mt-1 text-white/60">{t('reviewNoticeFull')}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setComposerOpen(false);
                resetComposer();
              }}
              className="t-footnote text-white/60 hover:text-white"
            >
              {t('cancel')}
            </button>
          </div>

          {!user ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 text-center">
              <p className="text-sm text-white/75">{t('loginRequiredToPost')}</p>
              <button
                type="button"
                onClick={goToLogin}
                className="mt-4 inline-flex min-h-10 items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black hover:opacity-90"
              >
                {t('loginCta')}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* 分类 */}
              <div>
                <p className="t-footnote mb-2 text-white/70">{t('kindLabel')}</p>
                <div className="flex flex-wrap gap-2">
                  {COMMUNITY_POST_KINDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setKind(item)}
                      className={`min-h-9 rounded-full border px-3.5 text-sm transition-colors ${
                        kind === item
                          ? 'border-violet-400/60 bg-violet-500/20 font-medium text-white'
                          : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25'
                      }`}
                    >
                      {COMMUNITY_KIND_LABELS[item][locale]}
                    </button>
                  ))}
                </div>
              </div>

              {/* 标题 */}
              <div>
                <label htmlFor="community-post-title" className="t-footnote mb-1.5 block text-white/70">
                  {t('titleLabel')}
                </label>
                <input
                  id="community-post-title"
                  type="text"
                  value={title}
                  maxLength={100}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('titlePlaceholder')}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-white/40 focus:border-violet-500/60 focus:outline-none focus:ring-1 focus:ring-violet-500/40"
                />
              </div>

              {/* 封面图上传（可选，适合二创展示） */}
              <div>
                <p className="t-footnote mb-1.5 text-white/70">{t('coverLabel')}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-white/10">
                    {uploadingCover ? t('uploading') : coverImageUrl ? t('replaceCover') : t('uploadCover')}
                    <input
                      type="file"
                      accept="image/webp,image/jpeg,image/png,image/gif"
                      className="sr-only"
                      disabled={uploadingCover}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void uploadImage(file, 'cover');
                        e.target.value = '';
                      }}
                    />
                  </label>
                  {coverImageUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCoverImageUrl(null)}
                        className="text-xs text-white/60 hover:text-red-300"
                      >
                        {t('removeCover')}
                      </button>
                      {/* eslint-disable-next-line @next/next/no-img-element -- 刚上传的 R2 图片预览 */}
                      <img
                        src={coverImageUrl}
                        alt=""
                        className="h-14 w-24 rounded-lg border border-white/10 object-cover"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* 正文 Markdown 编辑/预览 */}
              <div>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
                    <button
                      type="button"
                      onClick={() => void switchTab('write')}
                      className={`rounded-md px-3 py-1 text-xs font-medium ${
                        tab === 'write' ? 'bg-white/15 text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {t('writeTab')}
                    </button>
                    <button
                      type="button"
                      onClick={() => void switchTab('preview')}
                      className={`rounded-md px-3 py-1 text-xs font-medium ${
                        tab === 'preview' ? 'bg-white/15 text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {t('previewTab')}
                    </button>
                  </div>

                  {tab === 'write' && (
                    <label className="inline-flex cursor-pointer items-center text-xs text-violet-200 hover:text-white">
                      {uploadingInline ? t('uploading') : t('insertImage')}
                      <input
                        type="file"
                        accept="image/webp,image/jpeg,image/png,image/gif"
                        className="sr-only"
                        disabled={uploadingInline}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void uploadImage(file, 'inline');
                          e.target.value = '';
                        }}
                      />
                    </label>
                  )}
                </div>

                {tab === 'write' ? (
                  <textarea
                    ref={textareaRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={8}
                    maxLength={20_000}
                    placeholder={t('contentPlaceholder')}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm leading-relaxed text-white placeholder-white/40 focus:border-violet-500/60 focus:outline-none focus:ring-1 focus:ring-violet-500/40"
                  />
                ) : (
                  <div className="min-h-[12rem] rounded-xl border border-white/10 bg-black/30 p-4">
                    {previewLoading ? (
                      <p className="t-footnote text-white/60">{t('loading')}</p>
                    ) : previewHtml ? (
                      <div
                        className="blog-prose prose-invert prose max-w-none prose-p:text-white/75 prose-a:text-violet-200 prose-img:rounded-xl"
                        dangerouslySetInnerHTML={{ __html: previewHtml }}
                      />
                    ) : (
                      <p className="t-footnote text-white/60">{t('emptyPreviewText')}</p>
                    )}
                  </div>
                )}
                <p className="t-footnote mt-1 text-white/60">{content.length} / 20000</p>
              </div>

              {/* 外链（GitHub 仓库 / PR / Demo / 视频 / 下载） */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="t-footnote text-white/70">{t('externalLinksLabel')}</p>
                  {links.length < COMMUNITY_MAX_LINKS && (
                    <button
                      type="button"
                      onClick={addLink}
                      className="text-xs font-medium text-violet-200 hover:text-white"
                    >
                      + {t('addLink')}
                    </button>
                  )}
                </div>
                {links.length > 0 && (
                  <div className="space-y-2.5">
                    {links.map((link, index) => (
                      <div key={index} className="grid grid-cols-1 gap-2 sm:grid-cols-[9rem_1fr_1.4fr_auto]">
                        <select
                          value={link.type}
                          onChange={(e) =>
                            updateLink(index, { type: e.target.value as CommunityExternalLinkType })
                          }
                          aria-label={t('linkTypeLabel')}
                          className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-2 text-xs text-white focus:border-violet-500/60 focus:outline-none"
                        >
                          {COMMUNITY_EXTERNAL_LINK_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {COMMUNITY_LINK_TYPE_LABELS[type][locale]}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={link.label}
                          maxLength={40}
                          onChange={(e) => updateLink(index, { label: e.target.value })}
                          placeholder={t('linkLabelPlaceholder')}
                          className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-white placeholder-white/40 focus:border-violet-500/60 focus:outline-none"
                        />
                        <input
                          type="url"
                          value={link.url}
                          maxLength={500}
                          onChange={(e) => updateLink(index, { url: e.target.value })}
                          placeholder="https://github.com/..."
                          className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-white placeholder-white/40 focus:border-violet-500/60 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => removeLink(index)}
                          className="rounded-lg border border-white/10 px-2.5 py-2 text-xs text-white/60 hover:border-red-400/40 hover:text-red-300"
                        >
                          {t('removeLink')}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {error && <p className="text-sm text-red-300">{error}</p>}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleSubmit(false)}
                  className="min-h-10 rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 disabled:opacity-40"
                >
                  {t('saveDraft')}
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleSubmit(true)}
                  className="min-h-10 rounded-full bg-white px-6 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  {submitting ? t('submitting') : t('submitForReview')}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 我的发帖（仅登录后且本产品有帖子时显示） */}
      {user && myPosts.length > 0 && (
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="t-title-4 mb-3 text-white">{t('myPostsTitle')}</h2>
          <ul className="divide-y divide-white/[0.06]">
            {myPosts.map((post) => (
              <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CommunityStatusBadge status={post.status} locale={locale} />
                    <CommunityKindBadge kind={post.kind} locale={locale} />
                    <Link
                      href={`/products/${productId}/community/${post.id}`}
                      className="truncate text-sm font-medium text-white hover:text-violet-200"
                    >
                      {post.title}
                    </Link>
                  </div>
                  {post.status === 'rejected' && post.reviewNote && (
                    <p className="t-footnote mt-1 text-red-200/90">
                      {t('rejectReason', { note: post.reviewNote })}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {post.status === 'pending' ? (
                    <button
                      type="button"
                      disabled={busyMyPostId === post.id}
                      onClick={() => void handleWithdraw(post)}
                      className="t-footnote text-amber-200 hover:underline disabled:opacity-40"
                    >
                      {t('withdraw')}
                    </button>
                  ) : (
                    <Link
                      href={`/products/${productId}/community?edit=${encodeURIComponent(post.id)}`}
                      className="t-footnote text-violet-200 hover:underline"
                    >
                      {t('edit')}
                    </Link>
                  )}
                  <button
                    type="button"
                    disabled={busyMyPostId === post.id}
                    onClick={() => void handleDelete(post.id)}
                    className="t-footnote text-white/60 hover:text-red-300 disabled:opacity-40"
                  >
                    {t('delete')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 公开帖子列表 */}
      <div>
        <div className="mb-4 flex items-baseline justify-between">
          <p className="t-footnote tabular-nums text-white/60">{t('totalPosts', { count: total })}</p>
        </div>

        {posts.length === 0 ? (
          <div className="glass-card rounded-2xl border border-white/10 px-6 py-14 text-center">
            <p className="text-base text-white/80">{t('emptyList')}</p>
            <p className="t-footnote mt-2 text-white/60">{t('reviewNoticeShort')}</p>
            <button
              type="button"
              onClick={openNewComposer}
              className="mt-5 inline-flex min-h-10 items-center rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              {t('beFirstCta')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/products/${productId}/community/${post.id}`}
                className="glass-card group flex flex-col justify-between gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              >
                <div>
                  {post.coverImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element -- 社区封面来自 R2，保持原始宽高比裁切
                    <img
                      src={post.coverImageUrl}
                      alt=""
                      loading="lazy"
                      className="mb-4 aspect-video w-full rounded-xl border border-white/10 object-cover"
                    />
                  )}
                  <div className="mb-2 flex items-center gap-2">
                    <CommunityKindBadge kind={post.kind} locale={locale} />
                    <time className="t-footnote tabular-nums text-white/60" dateTime={post.publishedAt ?? post.createdAt}>
                      {formatDotDate(post.publishedAt ?? post.createdAt)}
                    </time>
                  </div>
                  <h3 className="t-title-4 line-clamp-2 text-white transition-colors group-hover:text-violet-200">
                    {post.title}
                  </h3>
                  <p className="t-footnote mt-2 line-clamp-2 text-white/65">{post.excerpt}</p>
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
      </div>
    </div>
  );
}
