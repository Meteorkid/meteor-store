import { randomInt } from 'node:crypto';
import type { SessionPayload } from '@/lib/auth';

/**
 * 电视扫码登录的短期配对码。
 *
 * 只存在进程内存里：配对码 5 分钟过期、一次性消费，重启丢失只会让电视
 * 重新显示一个码。这里刻意不落库，避免为临时凭证增加一张需要清理的表。
 */
export type TvPairing = {
  code: string;
  createdAt: number;
  expiresAt: number;
  approvedBy?: SessionPayload;
};

export const TV_PAIRING_TTL_MS = 5 * 60 * 1000;

type PairingGlobal = typeof globalThis & {
  __meteorTvPairings?: Map<string, TvPairing>;
};

const globalStore = globalThis as PairingGlobal;
const store = globalStore.__meteorTvPairings ?? new Map<string, TvPairing>();
globalStore.__meteorTvPairings = store;

function prune(now: number) {
  for (const [code, pairing] of store) {
    if (pairing.expiresAt <= now) store.delete(code);
  }
}

export function createTvPairing(now = Date.now()): TvPairing {
  prune(now);
  let code = '';
  do {
    code = String(randomInt(100000, 1_000_000));
  } while (store.has(code));

  const pairing: TvPairing = {
    code,
    createdAt: now,
    expiresAt: now + TV_PAIRING_TTL_MS,
  };
  store.set(code, pairing);
  return pairing;
}

export function getTvPairing(code: string | null | undefined, now = Date.now()): TvPairing | null {
  if (!code || !/^\d{6}$/.test(code)) return null;
  const pairing = store.get(code);
  if (!pairing || pairing.expiresAt <= now) {
    store.delete(code);
    return null;
  }
  return pairing;
}

export function approveTvPairing(
  code: string | null | undefined,
  session: SessionPayload,
  now = Date.now(),
): boolean {
  const pairing = getTvPairing(code, now);
  if (!pairing) return false;
  pairing.approvedBy = session;
  return true;
}

/** 电视端换取会话时调用；同一个码只允许成功一次。 */
export function takeApprovedTvPairing(
  code: string | null | undefined,
  now = Date.now(),
): SessionPayload | null {
  const pairing = getTvPairing(code, now);
  if (!pairing?.approvedBy) return null;
  store.delete(pairing.code);
  return pairing.approvedBy;
}

/** 仅测试/诊断用；生产代码不依赖进程内计数。 */
export function clearTvPairings() {
  store.clear();
}
