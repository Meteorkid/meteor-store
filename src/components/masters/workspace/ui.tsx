import type { ReactNode } from 'react';
import { getMastersRoundState } from '@/lib/masters/dates';
import { mastersRegions, type MastersRound } from '@/lib/masters/types';
import { mastersDeadlineLabel, mastersStateLabel } from '@/components/masters/state';

export type BadgeTone = 'violet' | 'emerald' | 'amber' | 'red' | 'neutral';

export function Badge({ tone = 'neutral', children, className = '' }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  const tones: Record<BadgeTone, string> = {
    violet: 'border-violet-300/25 bg-violet-400/10 text-violet-100',
    emerald: 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100',
    amber: 'border-amber-300/25 bg-amber-400/10 text-amber-100',
    red: 'border-rose-300/25 bg-rose-400/10 text-rose-100',
    neutral: 'border-white/12 bg-white/[0.04] text-white/60',
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 t-footnote ${tones[tone]} ${className}`}>{children}</span>;
}

export function SectionHeading({ title, hint, actions }: { title: string; hint?: string; actions?: ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h2 className="t-title-3 text-white">{title}</h2>
      {hint && <p className="mt-1 max-w-3xl t-footnote leading-6 text-white/55">{hint}</p>}
    </div>
    {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
  </div>;
}

export function EmptyState({ title, hint, action }: { title: string; hint: string; action?: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-10 text-center">
    <h3 className="t-title-4 text-white">{title}</h3>
    <p className="mx-auto mt-2 max-w-xl t-footnote leading-6 text-white/55">{hint}</p>
    {action && <div className="mt-5 flex justify-center">{action}</div>}
  </div>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="block min-w-0">
    <span className="block t-footnote font-medium text-white/70">{label}</span>
    {hint && <span className="mt-0.5 block t-footnote text-white/35">{hint}</span>}
    <span className="mt-1.5 block">{children}</span>
  </label>;
}

export const inputClass = 'min-h-10 w-full rounded-xl border border-white/12 bg-black/30 px-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-violet-400/60';
export const buttonClass = 'inline-flex min-h-10 items-center justify-center rounded-xl border border-white/15 px-3.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40';
export const primaryButtonClass = 'inline-flex min-h-10 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/20 px-3.5 text-sm font-semibold text-violet-50 transition-colors hover:bg-violet-500/30 disabled:cursor-not-allowed disabled:opacity-40';
export const dangerButtonClass = 'inline-flex min-h-9 items-center justify-center rounded-lg border border-rose-300/20 px-2.5 t-footnote text-rose-100 hover:bg-rose-400/10 disabled:opacity-40';

export function regionName(region: MastersRound['region'], locale: 'zh' | 'en'): string {
  return mastersRegions.find(item => item.id === region)?.[locale] ?? region;
}

export function nextDeadlineLabel(round: MastersRound | null, now: Date, locale: 'zh' | 'en', hasRounds = true): string {
  if (!round) return hasRounds
    ? (locale === 'zh' ? '已收录轮次均已截止' : 'All published rounds closed')
    : (locale === 'zh' ? '暂无公开轮次' : 'No published round yet');
  const timing = getMastersRoundState(round, now);
  const deadline = mastersDeadlineLabel(round, locale);
  if (timing.state === 'closed') return `${deadline} · ${mastersStateLabel(round, now, locale)}`;
  if (timing.daysLeft === null) return `${deadline} · ${mastersStateLabel(round, now, locale)}`;
  if (timing.daysLeft === 0) return `${deadline} · ${locale === 'zh' ? '今天截止' : 'Due today'}`;
  return `${deadline} · ${timing.daysLeft}${locale === 'zh' ? ' 天' : 'd'} · ${mastersStateLabel(round, now, locale)}`;
}

export function daysUntil(date: string | null, now: Date): number | null {
  if (!date) return null;
  const deadline = Date.parse(`${date}T00:00:00+08:00`);
  const today = Date.parse(`${new Date(now).toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' })}T00:00:00+08:00`);
  return Math.ceil((deadline - today) / 86_400_000);
}

export function formatDate(date: string | null, locale: 'zh' | 'en'): string {
  if (!date) return locale === 'zh' ? '待定' : 'Not set';
  return date;
}

export function programmeName(programme: { programmeZh?: string; programme: string }): string {
  return programme.programmeZh || programme.programme;
}

export function programmeLabel(programme: { university: string; programme: string; programmeZh?: string }): string {
  return `${programme.university} · ${programmeName(programme)}`;
}

export function isOverdue(date: string | null, now: Date): boolean {
  const days = daysUntil(date, now);
  return days !== null && days < 0;
}
