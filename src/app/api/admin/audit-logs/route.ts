import { NextRequest, NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin';
import { queryAdminAuditLogs, toAuditCsv } from '@/lib/admin-audit';
import { getSession } from '@/lib/auth';

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const params = req.nextUrl.searchParams;
  const format = params.get('format');
  const pageSize = format === 'csv' ? 500 : Number(params.get('pageSize')) || 50;
  const result = await queryAdminAuditLogs({
    adminEmail: params.get('adminEmail') ?? undefined,
    action: params.get('action') ?? undefined,
    targetId: params.get('targetId') ?? undefined,
    page: format === 'csv' ? 1 : Number(params.get('page')) || 1,
    pageSize,
  });

  if (format === 'csv') {
    return new NextResponse(`\uFEFF${toAuditCsv(result.logs)}`, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="admin-audit-logs.csv"',
        'Cache-Control': 'no-store',
      },
    });
  }

  return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
}
