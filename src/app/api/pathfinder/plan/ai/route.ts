import type { NextRequest } from 'next/server';

import { handleAiPlanPost } from '@/lib/pathfinder/plan-ai-api';

export const runtime = 'nodejs';
export const maxDuration = 60;

export function POST(request: NextRequest) {
  return handleAiPlanPost(request);
}
