'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  WORD_LOOKUP_CONFIG_STORAGE_KEY,
  type WordLookupAiConfig,
} from '@/lib/ielts/word-lookup-config';
import { parseWordLookupConfig } from '@/lib/ielts/word-lookup-config-storage';

interface AiConfigSnapshot {
  config: WordLookupAiConfig | null;
  loaded: boolean;
}

/** 服务端永远拿不到 localStorage，先给一个稳定的“未加载”快照。 */
const SERVER_SNAPSHOT: AiConfigSnapshot = { config: null, loaded: false };
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedSnapshot: AiConfigSnapshot = SERVER_SNAPSHOT;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(WORD_LOOKUP_CONFIG_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** useSyncExternalStore 要求同一份快照返回同一个引用，否则会无限重渲染。 */
function getSnapshot(): AiConfigSnapshot {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = { config: parseWordLookupConfig(raw), loaded: true };
  }
  return cachedSnapshot;
}

function getServerSnapshot(): AiConfigSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === WORD_LOOKUP_CONFIG_STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function notify(): void {
  cachedRaw = undefined;
  for (const listener of listeners) listener();
}

/**
 * 读取当前浏览器保存的 BYOK 配置。
 *
 * 用 useSyncExternalStore 而不是 useEffect + setState：服务端快照固定为
 * “未加载”，水合后再切到真实快照，既不会水合不一致，也不会触发级联渲染。
 */
export function useAiConfig() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // 设置对话框已经把配置写进 localStorage；这里只需要让同一标签页立即重读。
  const setConfig = useCallback(() => {
    notify();
  }, []);

  return { config: snapshot.config, loaded: snapshot.loaded, setConfig };
}
