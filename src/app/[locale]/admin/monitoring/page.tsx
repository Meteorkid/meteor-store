import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { count, desc, eq, gte, isNotNull } from 'drizzle-orm';
import { readMonitoringSnapshot } from '@/lib/monitoring';
import { readRecheckSnapshot } from '@/lib/task-monitoring';
import { monitoringText } from '@/lib/monitoring-text';
import { getNewsletterOverview } from '@/lib/newsletter';
import { db } from '@/lib/db';
import { adminAuditLogs, tvWatchStates, users } from '@/lib/db/schema';
import MonitoringPanel from './MonitoringPanel';
import OpsOverviewPanel from './OpsOverviewPanel';
import CronJobsPanel, { type CronRunRecord } from './CronJobsPanel';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const session = await getAdminPageSession();
  return {
    title: session && isAdminSession(session) ? monitoringText[locale === 'en' ? 'en' : 'zh'].title : 'Not found',
    robots: { index: false, follow: false },
  };
}

async function readTvOpsBrief() {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const [tvMemberRows, tvWatchRows, tvActiveRows] = await Promise.all([
    db.select({ total: count() }).from(users).where(isNotNull(users.tvMembershipGrantedAt)).catch(() => []),
    db.select({ total: count() }).from(tvWatchStates).catch(() => []),
    db.select({ total: count() }).from(tvWatchStates).where(gte(tvWatchStates.updatedAt, sevenDaysAgo)).catch(() => []),
  ]);
  return {
    members: Number(tvMemberRows[0]?.total ?? 0),
    watchTotal: Number(tvWatchRows[0]?.total ?? 0),
    active7d: Number(tvActiveRows[0]?.total ?? 0),
  };
}

export default async function AdminMonitoringPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();
  const [snapshot, task, cronRows, newsletter, tvBrief] = await Promise.all([
    readMonitoringSnapshot(),
    readRecheckSnapshot(),
    db
      .select()
      .from(adminAuditLogs)
      .where(eq(adminAuditLogs.action, 'monitoring.cron-run'))
      .orderBy(desc(adminAuditLogs.createdAt))
      .limit(30)
      .catch(() => []),
    getNewsletterOverview(),
    readTvOpsBrief(),
  ]);
  const initialRuns: CronRunRecord[] = cronRows.map((row) => {
    let parsed: { ok?: boolean; durationMs?: number; summary?: string } = {};
    if (row.detail) {
      try {
        parsed = JSON.parse(row.detail) as typeof parsed;
      } catch {
        parsed = {};
      }
    }
    return {
      id: row.id,
      jobId: row.targetId ?? '',
      ok: Boolean(parsed.ok),
      durationMs: typeof parsed.durationMs === 'number' ? parsed.durationMs : null,
      summary: typeof parsed.summary === 'string' ? parsed.summary : null,
      adminEmail: row.adminEmail,
      createdAt: row.createdAt,
    };
  });
  return (
    <>
      <MonitoringPanel userId={session.userId} initialSnapshot={snapshot} initialTask={task} />
      <OpsOverviewPanel tvBrief={tvBrief} newsletter={newsletter} />
      <CronJobsPanel initialRuns={initialRuns} />
    </>
  );
}
