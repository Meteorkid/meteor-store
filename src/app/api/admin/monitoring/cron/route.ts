import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';
import { getAdminEmails, isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { getAdminBadgeCounts } from '@/lib/admin-stats';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { freezeDailyReminder, generateDailyEditions } from '@/lib/daily/service';
import { dailyEnglishSiteAiConfig } from '@/lib/daily/site-ai';
import { dailyDate } from '@/lib/daily/types';
import { sendAdminPendingDigest } from '@/lib/email';
import { syncMastersSources } from '@/lib/masters/automation';
import { syncMastersNotices } from '@/lib/masters/service';
import { notifyExpiringPasses } from '@/lib/pass-expiry';
import { PATHFINDER_CATALOG_CACHE_TAG } from '@/lib/pathfinder/catalog';
import { notifyPathfinderDeadlines } from '@/lib/pathfinder/deadline-reminders';
import { syncPathfinderSources } from '@/lib/pathfinder/ingestion';
import { syncPhdSources } from '@/lib/phd/automation';
import { syncPhdNotices } from '@/lib/phd/service';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { SPOTLIGHT_CONTENT_CACHE_TAG } from '@/lib/search-cache';

export const runtime = 'nodejs';
export const maxDuration = 120;

const headers = { 'Cache-Control': 'no-store' };

const JOB_IDS = [
  'daily-generate',
  'daily-remind',
  'masters-sync',
  'masters-deadlines',
  'phd-sync',
  'phd-deadlines',
  'pathfinder-sync',
  'pathfinder-deadlines',
  'pass-expiry',
  'admin-digest',
] as const;

export type AdminCronJobId = (typeof JOB_IDS)[number];

const BodySchema = z.object({
  jobId: z.enum(JOB_IDS),
});

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
}

export async function POST(request: NextRequest) {
  const originError = assertMatchingOrigin(request);
  if (originError) return originError;

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const ip = getClientIp(request);
  const { limited } = await rateLimit(`admin-cron:${session.userId}:${ip}`, 5, 60_000, {
    failClosed: true,
  });
  if (limited) return NextResponse.json({ error: '请求过于频繁，请稍后重试' }, { status: 429, headers });

  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: '不支持的任务 ID' }, { status: 400, headers });

  const { jobId } = parsed.data;
  const startedAt = Date.now();
  let ok = true;
  let summary = '';

  try {
    switch (jobId) {
      case 'daily-generate': {
        const siteAi = dailyEnglishSiteAiConfig();
        const editions = await generateDailyEditions(
          dailyDate(),
          undefined,
          siteAi ?? undefined,
          siteAi ? [] : ['english'],
        );
        revalidatePath('/[locale]/daily', 'page');
        revalidateTag(SPOTLIGHT_CONTENT_CACHE_TAG, { expire: 0 });
        const failed = editions.filter((row) => row.status === 'failed').length;
        ok = failed === 0;
        summary = `${editions.length} editions (${failed} failed)`;
        break;
      }
      case 'daily-remind': {
        const result = await freezeDailyReminder();
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'masters-sync': {
        const result = await syncMastersSources();
        revalidatePath('/[locale]/masters', 'page');
        revalidatePath('/[locale]/daily', 'page');
        ok = result.failed === 0;
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'masters-deadlines': {
        const result = await syncMastersNotices();
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'phd-sync': {
        const result = await syncPhdSources();
        revalidatePath('/[locale]/phd', 'page');
        ok = result.failed === 0;
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'phd-deadlines': {
        const result = await syncPhdNotices();
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'pathfinder-sync': {
        const batch = await syncPathfinderSources();
        const failedCount = batch.results.filter((item) => item.error).length;
        if (batch.maintenanceChanged > 0 || batch.results.some((r) => r.inserted > 0 || r.updated > 0)) {
          revalidateTag(PATHFINDER_CATALOG_CACHE_TAG, { expire: 0 });
          revalidateTag(SPOTLIGHT_CONTENT_CACHE_TAG, { expire: 0 });
          revalidatePath('/[locale]/pathfinder', 'layout');
          revalidatePath('/api/pathfinder/items');
          revalidatePath('/sitemap.xml');
        }
        ok = failedCount === 0;
        summary = `${batch.results.length} sources (${failedCount} failed)`;
        break;
      }
      case 'pathfinder-deadlines': {
        const result = await notifyPathfinderDeadlines();
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'pass-expiry': {
        const result = await notifyExpiringPasses();
        summary = JSON.stringify(result).slice(0, 180);
        break;
      }
      case 'admin-digest': {
        const recipients = getAdminEmails();
        const counts = await getAdminBadgeCounts();
        const items = [
          { label: '待审文章', count: counts.pendingPosts, href: '/zh/admin/review' },
          { label: '待审评论', count: counts.pendingComments, href: '/zh/admin/comments' },
          { label: '待处理举报', count: counts.pendingReports, href: '/zh/admin/reports' },
          { label: '待处理反馈', count: counts.pendingFeedback, href: '/zh/admin/feedback' },
          { label: 'Pathfinder 待办', count: counts.pendingPathfinder, href: '/zh/admin/pathfinder' },
        ].filter((item) => item.count > 0);
        const total = items.reduce((sum, item) => sum + item.count, 0);
        if (recipients.length === 0 || total === 0) {
          summary = total === 0 ? '0 pending items (skipped email)' : 'ADMIN_EMAILS empty';
        } else {
          await sendAdminPendingDigest({ to: recipients, items, total });
          summary = `Sent digest (${total} items to ${recipients.length})`;
        }
        break;
      }
    }
  } catch (error) {
    ok = false;
    summary = error instanceof Error ? error.message.slice(0, 180) : 'Execution failed';
    console.error({ event: 'admin_cron_run_failed', jobId });
  }

  const durationMs = Date.now() - startedAt;
  await logAdminAction(session, {
    action: 'monitoring.cron-run',
    targetType: 'cron',
    targetId: jobId,
    detail: { ok, durationMs, summary },
    ip,
  });

  return NextResponse.json(
    {
      success: ok,
      jobId,
      summary,
      durationMs,
      finishedAt: new Date().toISOString(),
    },
    { status: ok ? 200 : 502, headers },
  );
}
