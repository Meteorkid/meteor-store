import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { DebateAlignmentFile } from '@/lib/debate-transcripts/alignment';

/**
 * 读取逐词对齐数据。
 *
 * 数据由 scripts/build-debate-alignments.py 预生成，按 slug 一页一个文件，
 * 服务端在构建或请求时读取。文件缺失时返回 null，阅读器退回纯文本，
 * 不把“没有对齐”渲染成“整段高亮”。
 */
const cache = new Map<string, Promise<DebateAlignmentFile | null>>();
const SLUG = /^[a-z0-9-]{3,80}$/;

function alignmentPath(kind: 'transcripts' | 'classics', slug: string): string {
  return path.join(process.cwd(), 'src', 'data', 'debate-alignments', kind, `${slug}.json`);
}

async function load(kind: 'transcripts' | 'classics', slug: string): Promise<DebateAlignmentFile | null> {
  if (!SLUG.test(slug)) return null;
  const key = `${kind}/${slug}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const pending = readFile(alignmentPath(kind, slug), 'utf8')
    .then((text) => {
      const parsed = JSON.parse(text) as DebateAlignmentFile;
      if (parsed?.v !== 1 || !Array.isArray(parsed.p)) return null;
      return parsed;
    })
    .catch(() => null);
  cache.set(key, pending);
  return pending;
}

export function loadDebateAlignment(slug: string): Promise<DebateAlignmentFile | null> {
  return load('transcripts', slug);
}

export function loadClassicAlignment(slug: string): Promise<DebateAlignmentFile | null> {
  return load('classics', slug);
}
