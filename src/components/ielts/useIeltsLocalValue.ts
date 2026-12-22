'use client';

import { useState, useSyncExternalStore } from 'react';
import { parseIeltsMarked } from './marks';

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

function read(key: string) {
  try { return window.localStorage.getItem(key); }
  catch { return null; }
}

/** 服务端和水合首帧使用默认值。只订阅原始字符串，编辑后以本次练习为准，禁用存储仍可操作。 */
export function useIeltsLocalValue<T>(key: string, parse: (raw: string | null) => T) {
  const [edit, setEdit] = useState<{ key: string; value: T }>();
  const local = edit?.key === key ? edit : undefined;
  const raw = useSyncExternalStore(subscribe, () => local ? null : read(key), () => null);
  return [local ? local.value : parse(raw), (value: T) => setEdit({ key, value })] as const;
}

/** 写作句对和听力原文共用标记格式；内容变短后也不能出现越界下标。 */
export function useIeltsMarks(key: string, count: number) {
  const [indices, setIndices] = useIeltsLocalValue(key, parseIeltsMarked);
  return [indices.filter(index => index < count), setIndices] as const;
}
