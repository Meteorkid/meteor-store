import { classicDebates } from '@/data/debate-classics';
import { ClassicDebateSchema, compareClassicDebates, type ClassicDebate } from './types';

/**
 * 经典辩题完整全场：纯静态内容，随代码上线。
 *
 * 和 194 篇单篇发言分开维护。一场写坏只跳过那一场，不让整个专题空白。
 */

let cached: ClassicDebate[] | undefined;

export function validClassicDebates(): ClassicDebate[] {
  if (cached) return cached;
  const valid: ClassicDebate[] = [];
  for (const entry of classicDebates) {
    const parsed = ClassicDebateSchema.safeParse(entry);
    if (parsed.success) valid.push(parsed.data);
    else console.error('经典辩论内容不合法，已跳过', entry?.slug, parsed.error.issues[0]?.message);
  }
  cached = valid.sort(compareClassicDebates);
  return cached;
}

export function listClassicDebates(): ClassicDebate[] {
  return [...validClassicDebates()];
}

export function getClassicDebate(slug: string): ClassicDebate | null {
  return validClassicDebates().find(entry => entry.slug === slug) ?? null;
}

export function classicNeighbors(slug: string): { previous: ClassicDebate | null; next: ClassicDebate | null } {
  const entries = validClassicDebates();
  const index = entries.findIndex(entry => entry.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: index > 0 ? entries[index - 1] : null,
    next: index < entries.length - 1 ? entries[index + 1] : null,
  };
}
