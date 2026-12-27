const HOST_BLOCKED_RETRY_MS = 6 * 3_600_000;
const HOST_BLOCKED_ALERT_WINDOW_MS = 6 * 3_600_000;
const MAX_BLOCKED_HOSTS = 128;

interface ChallengeState {
  retryAfter: Map<string, number>;
  lastAlertAt: Map<string, number>;
}

const STATE_KEY = Symbol.for('meteor.pathfinder.upstreamChallengeState');

function getState(): ChallengeState {
  const g = globalThis as Record<symbol, ChallengeState | undefined>;
  if (!g[STATE_KEY]) {
    g[STATE_KEY] = {
      retryAfter: new Map(),
      lastAlertAt: new Map(),
    };
  }
  return g[STATE_KEY]!;
}

function rememberBounded(map: Map<string, number>, key: string, value: number) {
  map.delete(key);
  if (map.size >= MAX_BLOCKED_HOSTS) map.delete(map.keys().next().value!);
  map.set(key, value);
}

/**
 * 挂在 globalThis 上，确保 Next.js 不同路由 chunk 与同步管线共享同一个退避窗口。
 */
export function isHostChallengeBlocked(host: string): boolean {
  const { retryAfter } = getState();
  const until = retryAfter.get(host);
  if (until === undefined) return false;
  if (until > Date.now()) return true;
  retryAfter.delete(host);
  return false;
}

/**
 * 记录上游域名处于 Cloudflare/人机验证拦截状态，每 6 小时最多告警一次。
 */
export function recordHostChallenge(host: string, url: string, status: number): void {
  const now = Date.now();
  const { retryAfter, lastAlertAt } = getState();
  rememberBounded(retryAfter, host, now + HOST_BLOCKED_RETRY_MS);
  const previous = lastAlertAt.get(host);
  if (previous !== undefined && now - previous < HOST_BLOCKED_ALERT_WINDOW_MS) return;
  rememberBounded(lastAlertAt, host, now);
  console.error({
    event: 'pathfinder_digest_unavailable',
    reason: 'http-error',
    url,
    status,
    upstreamBlocked: true,
  });
}

/**
 * 仅识别上游返回的人机验证拦截页，不尝试绕过验证。
 */
export async function isUpstreamChallengeResponse(response: Response): Promise<boolean> {
  if (response.status !== 403) return false;
  if (response.headers.get('cf-mitigated')?.toLowerCase() === 'challenge') {
    await response.body?.cancel().catch(() => {});
    return true;
  }
  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  if (!contentType.includes('text/html')) return false;
  const server = response.headers.get('server')?.toLowerCase() ?? '';
  if (server.includes('cloudflare')) {
    await response.body?.cancel().catch(() => {});
    return true;
  }
  const reader = response.body?.getReader();
  if (!reader) return false;
  try {
    const { value } = await reader.read();
    const head = value ? new TextDecoder().decode(value.slice(0, 2048)) : '';
    return /Just a moment\.\.\.|_cf_chl_opt|challenge-platform/i.test(head);
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export function resetUpstreamChallengeState(): void {
  const { retryAfter, lastAlertAt } = getState();
  retryAfter.clear();
  lastAlertAt.clear();
}
