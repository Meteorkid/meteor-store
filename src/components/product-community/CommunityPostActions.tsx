'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import ReportDialog from '@/components/ReportDialog';

export default function CommunityPostActions({
  productId,
  postId,
  isPublished,
  canManage,
}: {
  productId: string;
  postId: string;
  isPublished: boolean;
  canManage: boolean;
}) {
  const t = useTranslations('ProductCommunity');
  const router = useRouter();
  const [reportOpen, setReportOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function handleDelete() {
    if (deleting) return;
    if (!window.confirm(t('confirmDelete'))) return;
    setDeleting(true);
    setError('');
    try {
      const res = await fetch(
        `/api/products/${encodeURIComponent(productId)}/community/${encodeURIComponent(postId)}`,
        { method: 'DELETE' },
      );
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || t('actionFailed'));
      }
      router.push(`/products/${productId}/community`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('actionFailed'));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {canManage && (
        <>
          <Link
            href={`/products/${productId}/community?edit=${encodeURIComponent(postId)}`}
            className="t-footnote text-violet-200 underline decoration-violet-300/30 underline-offset-4 transition-colors hover:text-white"
          >
            {t('edit')}
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="t-footnote text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-red-300 disabled:opacity-40"
          >
            {deleting ? t('deleting') : t('delete')}
          </button>
        </>
      )}
      {isPublished && (
        <button
          type="button"
          onClick={() => setReportOpen(true)}
          className="t-footnote text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-red-300"
        >
          {t('report')}
        </button>
      )}
      {error && <span className="text-xs text-red-300">{error}</span>}
      {reportOpen && (
        <ReportDialog
          targetType="community_post"
          targetId={postId}
          onClose={() => setReportOpen(false)}
        />
      )}
    </div>
  );
}
