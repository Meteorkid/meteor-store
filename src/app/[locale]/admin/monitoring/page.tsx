import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getAdminPageSession } from '@/lib/admin-session';
import { isAdminSession } from '@/lib/admin';
import { desc, eq } from 'drizzle-orm';
import { readMonitoringSnapshot } from '@/lib/monitoring';
import { readRecheckSnapshot } from '@/lib/task-monitoring';
import { monitoringText } from '@/lib/monitoring-text';
import { db } from '@/lib/db';
import { adminAuditLogs } from '@/lib/db/schema';
import MonitoringPanel from './MonitoringPanel';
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

export default async function AdminMonitoringPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await getAdminPageSession();
  if (!session || !isAdminSession(session)) notFound();
  const [snapshot, task, cronRows] = await Promise.all([
    readMonitoringSnapshot(),
    readRecheckSnapshot(),
    db
      .select()
      .from(adminAuditLogs)
      .where(eq(adminAuditLogs.action, 'monitoring.cron-run'))
      .orderBy(desc(adminAuditLogs.createdAt))
      .limit(30)
      .catch(() => []),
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
      <CronJobsPanel initialRuns={initialRuns} />
    </>
  );
}
