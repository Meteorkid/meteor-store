'use client';

import { dailyChannels } from '@/lib/daily/channels';
import type { DailyEditionEntry } from './state';
import type { DailyCopy } from './text';

type NavItem = {
  id: string;
  index: number;
  label: string;
  status: DailyEditionEntry['status'] | 'calendar';
  isRead: boolean;
};

/** 桌面端常驻的左侧栏目栏：滚到正文深处也一直吸附在页头下方。 */
export default function DailyChannelNav({ entries, showMasters, activeId, onNavigate, locale, copy, overviewLabel }: {
  entries: DailyEditionEntry[];
  showMasters: boolean;
  activeId: string;
  onNavigate: (id: string) => void;
  locale: 'zh' | 'en';
  copy: DailyCopy;
  overviewLabel: string;
}) {
  const masters = dailyChannels.find(channel => channel.id === 'masters')!;
  const items: NavItem[] = [
    ...entries.map((entry, index) => ({
      id: entry.channel.id,
      index,
      label: entry.channel[locale],
      status: entry.status,
      isRead: entry.isRead,
    })),
    ...(showMasters ? [{ id: 'masters', index: entries.length, label: masters[locale], status: 'calendar' as const, isRead: false }] : []),
  ];
  if (items.length === 0) return null;

  return <aside className="hidden min-w-0 lg:block">
    <nav aria-label={copy.channelNav} className="sticky top-24">
      <div className="mb-2 flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
        <p className="t-eyebrow text-white/45">{copy.channelNav}</p>
        <span className="t-footnote tabular-nums text-white/35">{items.length}</span>
      </div>
      <a href="#daily-overview" onClick={() => onNavigate('daily-overview')} aria-current={activeId === 'daily-overview' ? 'true' : undefined}
        className={`mb-1 flex min-h-10 items-center gap-2 rounded-lg border-l-2 py-2 pl-3 pr-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 daily-accent-focus ${activeId === 'daily-overview' ? 'daily-accent-border-strong daily-accent-surface text-white' : 'border-transparent text-white/60 hover:bg-white/5 hover:text-white/85'}`}>
        <span aria-hidden="true" className="daily-accent-muted">↑</span>{overviewLabel}
      </a>
      <ul className="space-y-0.5">
        {items.map(item => {
          const active = activeId === item.id;
          return <li key={item.id}>
            <a href={`#${item.id}`} onClick={() => onNavigate(item.id)} aria-current={active ? 'true' : undefined}
              className={`flex items-center gap-2.5 rounded-lg border-l-2 py-2 pl-3 pr-2 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 daily-accent-focus ${active ? 'daily-accent-border-strong daily-accent-surface text-white' : 'border-transparent text-white/65 hover:bg-white/5 hover:text-white/85'}`}>
              <span className={`w-5 shrink-0 font-mono text-[11px] ${active ? 'daily-accent-soft' : 'daily-accent-muted'}`}>{String(item.index + 1).padStart(2, '0')}</span>
              <span className="min-w-0 flex-1">{item.label}</span>
              {item.isRead && <span aria-hidden="true" className="text-emerald-200">✓</span>}
              <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDot(item.status)}`} />
              <span className="sr-only">{statusText(item, copy)}</span>
            </a>
          </li>;
        })}
      </ul>
    </nav>
  </aside>;
}

function statusDot(status: NavItem['status']) {
  if (status === 'failed') return 'bg-amber-300';
  if (status === 'published') return 'bg-emerald-300/80';
  if (status === 'calendar') return 'daily-accent-calendar-dot';
  return 'bg-white/25';
}

function statusText(item: NavItem, copy: DailyCopy) {
  if (item.status === 'calendar') return copy.overviewYearRound;
  if (item.status === 'published') return item.isRead ? copy.read : copy.statusPublished;
  if (item.status === 'empty') return copy.statusEmpty;
  if (item.status === 'failed') return copy.statusFailed;
  return copy.statusUnpublished;
}
