import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { AdmissionsKindSchema, AdmissionsProfileSchema, AdmissionsPrioritySchema, AdmissionsApplicationSchema, AdmissionsSupervisorContactStatusSchema, AdmissionsPlanTaskStatusSchema, AdmissionsPlanTaskKindSchema } from '@/lib/admissions/workspace-types';
import { programmeKeyIsValid } from '@/lib/admissions/programme';
import {
  addAdmissionsShortlist,
  deleteAdmissionsApplication,
  deleteAdmissionsPlanTask,
  generateAdmissionsPlanTasks,
  getAdmissionsWorkspace,
  removeAdmissionsShortlist,
  saveAdmissionsApplication,
  saveAdmissionsPlanTask,
  saveAdmissionsProfile,
  saveAdmissionsSupervisorContact,
} from '@/lib/admissions/workspace-service';

const headers = { 'Cache-Control': 'no-store' };
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers });
const ProgrammeKeySchema = z.string().max(100).refine(programmeKeyIsValid, 'Invalid programme key');
const YearSchema = z.coerce.number().int().min(2020).max(2100);

const ActionSchema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('profile.save'), profile: AdmissionsProfileSchema }).strict(),
  z.object({
    action: z.literal('shortlist.add'), programmeKey: ProgrammeKeySchema,
    priority: AdmissionsPrioritySchema.nullable().optional(), note: z.string().max(500).optional(),
  }).strict(),
  z.object({ action: z.literal('shortlist.remove'), programmeKey: ProgrammeKeySchema }).strict(),
  z.object({
    action: z.literal('plan.generate'), year: YearSchema,
    programmeKeys: z.array(ProgrammeKeySchema).max(20).optional(),
  }).strict(),
  z.object({
    action: z.literal('plan.save'),
    task: z.object({
      id: z.string().uuid().optional(),
      programmeKey: ProgrammeKeySchema.nullable(),
      taskKey: z.string().trim().min(1).max(80),
      title: z.string().trim().min(1).max(200),
      dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
      status: AdmissionsPlanTaskStatusSchema,
      taskKind: AdmissionsPlanTaskKindSchema,
    }).strict(),
  }).strict(),
  z.object({ action: z.literal('plan.delete'), id: z.string().uuid() }).strict(),
  z.object({ action: z.literal('application.save'), application: AdmissionsApplicationSchema.omit({ updatedAt: true }) }).strict(),
  z.object({ action: z.literal('application.delete'), programmeKey: ProgrammeKeySchema }).strict(),
  z.object({
    action: z.literal('supervisor.contact'), supervisorId: z.string().min(1).max(100),
    status: AdmissionsSupervisorContactStatusSchema, note: z.string().max(500).optional(),
  }).strict(),
]);

async function readBody(request: NextRequest): Promise<unknown | null> {
  const text = await request.text();
  if (text.length > 64 * 1024) return null;
  try { return JSON.parse(text) as unknown; } catch { return null; }
}

function kindFrom(value: string | undefined) {
  const parsed = AdmissionsKindSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ kind: string }> }) {
  const session = await getSession();
  if (!session) return json({ error: 'Unauthorized' }, 401);
  const kind = kindFrom((await params).kind);
  if (!kind) return json({ error: 'Not found' }, 404);
  try {
    return json({ userId: session.userId, workspace: await getAdmissionsWorkspace(kind, session.userId) });
  } catch {
    return json({ error: 'Workspace unavailable' }, 503);
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ kind: string }> }) {
  const session = await getSession();
  if (!session) return json({ error: 'Unauthorized' }, 401);
  if (assertMatchingOrigin(request)) return json({ error: 'Forbidden' }, 403);
  if (request.headers.get('x-admissions-user') !== session.userId) return json({ error: 'Account changed' }, 409);
  const kind = kindFrom((await params).kind);
  if (!kind) return json({ error: 'Not found' }, 404);
  const { limited } = await rateLimit(`admissions-workspace:${kind}:${session.userId}:${getClientIp(request)}`, 60, 60_000, { fallback: 'memory' });
  if (limited) return json({ error: 'Too many requests' }, 429);
  const input = ActionSchema.safeParse(await readBody(request));
  if (!input.success) return json({ error: 'Invalid workspace action' }, 400);

  try {
    const action = input.data;
    if (action.action === 'profile.save') {
      await saveAdmissionsProfile(kind, session.userId, action.profile);
    } else if (action.action === 'shortlist.add') {
      const saved = await addAdmissionsShortlist(kind, session.userId, action.programmeKey, action.priority, action.note);
      if (!saved) return json({ error: 'Shortlist limit reached or programme invalid' }, 400);
    } else if (action.action === 'shortlist.remove') {
      await removeAdmissionsShortlist(kind, session.userId, action.programmeKey);
    } else if (action.action === 'plan.generate') {
      await generateAdmissionsPlanTasks(kind, session.userId, action.year, action.programmeKeys);
    } else if (action.action === 'plan.save') {
      const saved = await saveAdmissionsPlanTask(kind, session.userId, action.task);
      if (!saved) return json({ error: 'Task not found' }, 404);
    } else if (action.action === 'plan.delete') {
      await deleteAdmissionsPlanTask(kind, session.userId, action.id);
    } else if (action.action === 'application.save') {
      await saveAdmissionsApplication(kind, session.userId, action.application);
    } else if (action.action === 'application.delete') {
      await deleteAdmissionsApplication(kind, session.userId, action.programmeKey);
    } else {
      const saved = await saveAdmissionsSupervisorContact(kind, session.userId, action.supervisorId, action.status, action.note ?? '');
      if (!saved) return json({ error: 'Supervisor not found' }, 404);
    }
    return json({ userId: session.userId, workspace: await getAdmissionsWorkspace(kind, session.userId) });
  } catch (error) {
    console.error({ event: 'admissions_workspace_failed', kind, action: input.data.action, error });
    return json({ error: 'Workspace update failed' }, 503);
  }
}
