'use client';

import SourceLanguageNote from '@/components/SourceLanguageNote';
import SegmentedControl from '@/components/app/SegmentedControl';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { useAuth } from '@/components/AuthProvider';
import { admissionsConfig, type AdmissionsKind } from '@/lib/admissions/config';
import { buildLoginHref } from '@/lib/login-return';
import { mastersRegions, type MastersRound, type MastersWatch, type MastersWatchInput } from '@/lib/masters/types';
import RoundCard, { type MastersRoundDraft } from './RoundCard';
import MastersCalendar from './MastersCalendar';
import MastersSchools from './MastersSchools';
import MastersDirectory from './MastersDirectory';
import PhdOverview from './PhdOverview';
import type { CatalogueProgramme } from '@/lib/masters/catalogue';
import MastersTimeline from './MastersTimeline';
import MastersRoundDrawer from './MastersRoundDrawer';
import { assertMastersOwner, canExportMastersRound, filterMastersRounds, organizeMastersRounds, parseMastersWatch, parseMastersWatches, unavailableWatches, type MastersFilters } from './state';
import { mastersText, phdText } from './text';

export interface MastersHubProps {
  kind?: AdmissionsKind;
  year: number;
  nowIso: string;
  rounds: MastersRound[];
  userId: string | null;
  initialWatches: MastersWatch[];
  watchedRounds: MastersRound[];
  loadFailed?: boolean;
  watchesFailed?: boolean;
  /** 上方图表初始显示方式；申请列表始终保留。 */
  initialCalendarMode?: 'calendar' | 'timeline';
  /** 默认展示「按学校」还是「按时间」；我的申请默认按时间。 */
  initialView?: 'schools' | 'time';
  /** 左侧竖栏已经提供硕士/博士切换时，隐藏页面内的同名 Tab。 */
  hideKindSwitch?: boolean;
  /** 左侧第三级「全部项目 / 我的申请」带来的初始作用域。 */
  initialScope?: 'all' | 'mine';
  /** 已加入项目级选校的项目键；用于学校目录即时显示状态。 */
  initialShortlistKeys?: string[];
  /** 目录页由服务端预先合并好的精简项目表，避免把完整轮次正文序列化到客户端。 */
  initialProgrammes?: CatalogueProgramme[];
  /** 搜索直达时预填目录筛选词。 */
  initialQuery?: string;
}

function subscribeClock(listener: () => void) {
  const timer = window.setInterval(listener, 60_000);
  window.addEventListener('focus', listener);
  return () => { window.clearInterval(timer); window.removeEventListener('focus', listener); };
}
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

async function fetchWatches(userId: string, kind: AdmissionsKind) {
  const response = await fetch(`${admissionsConfig[kind].apiBase}/watches`, { cache: 'no-store' });
  if (!response.ok) throw new Error('Watches unavailable');
  return parseMastersWatches(await response.json(), userId);
}

export default function MastersHub(props: MastersHubProps) {
  const { user, loading } = useAuth();
  const identity = loading ? props.userId : user?.id ?? null;
  return <MastersHubForIdentity key={`${props.kind ?? 'masters'}:${identity === null ? 'guest' : `user:${identity}`}:${props.year}:${props.initialScope ?? 'all'}:${props.initialView ?? ''}:${props.initialQuery ?? ''}`} {...props} activeUserId={identity} />;
}

function MastersHubForIdentity({ kind = 'masters', year, nowIso, rounds: initialRounds, userId, activeUserId, initialWatches, watchedRounds, loadFailed = false, watchesFailed = false, initialCalendarMode = 'calendar', initialView, hideKindSwitch = false, initialScope = 'all', initialShortlistKeys = [], initialProgrammes = [], initialQuery = '' }: MastersHubProps & { activeUserId: string | null }) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const config = admissionsConfig[kind];
  const copy = (kind === 'phd' ? phdText : mastersText)[locale];
  const returnTo = `${config.href}?year=${year}${initialScope === 'mine' ? '&scope=mine' : ''}`;
  const router = useRouter();
  const sameIdentity = activeUserId !== null && activeUserId === userId;
  const needsFetch = activeUserId !== null && !sameIdentity;
  const [rounds, setRounds] = useState<MastersRound[]>(initialRounds);
  const [roundsLoading, setRoundsLoading] = useState(initialRounds.length === 0 && initialView === 'time' && initialScope !== 'mine');
  const roundsLoaded = useRef(initialRounds.length > 0);
  const [watches, setWatches] = useState(sameIdentity ? initialWatches : []);
  const [ownRounds, setOwnRounds] = useState(sameIdentity ? watchedRounds : []);
  const [watchStatus, setWatchStatus] = useState<'ready' | 'loading' | 'failed'>(needsFetch ? 'loading' : sameIdentity && watchesFailed ? 'failed' : 'ready');
  // 项目范围现在是左侧第三级导航，视图完全由 URL 的 scope 决定，不再保留第二套按钮状态。
  const view = initialScope;
  const [calendarMode, setCalendarMode] = useState<'calendar' | 'timeline'>(initialCalendarMode);
  const [viewMode, setViewMode] = useState<'schools' | 'time'>(initialView ?? (initialScope === 'mine' ? 'time' : 'schools'));
  const [detailSelection, setDetailSelection] = useState<{ roundId: string; trigger?: HTMLElement } | null>(null);
  const [drafts, setDrafts] = useState<Record<string, MastersRoundDraft>>({});
  const [yearInput, setYearInput] = useState(String(year));
  const [filters, setFilters] = useState<MastersFilters>({ year, region: '', school: '', subject: '', studyType: '', intake: '' });
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState<string[]>([]);
  const [shortlistKeys, setShortlistKeys] = useState<string[]>(initialShortlistKeys);
  const [shortlistBusy, setShortlistBusy] = useState<string[]>([]);
  const [shortlistError, setShortlistError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const clock = useSyncExternalStore(subscribeClock, minuteNow, useCallback(() => Date.parse(nowIso), [nowIso]));
  const now = new Date(clock);

  useEffect(() => {
    // 同一账号退出后再次登录时，旧 RSC 初始值也不能覆盖最新申请进度。
    if (!activeUserId) return;
    let cancelled = false;
    fetchWatches(activeUserId, kind).then(value => {
      if (cancelled) return;
      if (!mounted.current) return;
      setWatches(value.watches);
      setOwnRounds(value.rounds);
      setWatchStatus('ready');
    }).catch(() => { if (!cancelled) setWatchStatus('failed'); });
    return () => { cancelled = true; };
  }, [activeUserId, kind]);

  const reloadWatches = async () => {
    if (!activeUserId) return;
    setWatchStatus('loading');
    try {
      const value = await fetchWatches(activeUserId, kind);
      if (!mounted.current) return;
      setWatches(value.watches);
      setOwnRounds(value.rounds);
      setWatchStatus('ready');
    } catch { if (mounted.current) setWatchStatus('failed'); }
  };

  const loadFullRounds = useCallback(async (): Promise<MastersRound[]> => {
    if (roundsLoaded.current) return rounds;
    setRoundsLoading(true);
    try {
      const response = await fetch(`/api/masters?year=${year}&locale=${locale}`, { cache: 'no-store' });
      if (!response.ok) throw new Error('Rounds unavailable');
      const data = await response.json() as { rounds?: MastersRound[] };
      if (!Array.isArray(data.rounds)) throw new Error('Rounds malformed');
      roundsLoaded.current = true;
      setRounds(data.rounds);
      return data.rounds;
    } catch {
      return [];
    } finally {
      if (mounted.current) setRoundsLoading(false);
    }
  }, [locale, rounds, year]);

  const updateWatch = async (roundId: string, input?: MastersWatchInput) => {
    if (!activeUserId || watchStatus !== 'ready' || pending.includes(roundId)) return;
    setPending(previous => [...previous, roundId]);
    setErrors(previous => ({ ...previous, [roundId]: '' }));
    try {
      const response = await fetch(`${config.apiBase}/watches`, {
        method: input ? 'PUT' : 'DELETE',
        headers: { 'Content-Type': 'application/json', [config.ownerHeader]: activeUserId },
        body: JSON.stringify(input ?? { roundId }),
      });
      if (!response.ok) throw new Error('Watch save failed');
      const data: unknown = await response.json();
      if (!mounted.current) return;
      assertMastersOwner(data, activeUserId);
      if (input) {
        const watch = parseMastersWatch(data, activeUserId);
        if (watch.roundId !== roundId) throw new Error('Round changed');
        setWatches(previous => [...previous.filter(item => item.roundId !== roundId), watch]);
        const published = rounds.find(round => round.id === roundId);
        if (published) setOwnRounds(previous => [...previous.filter(round => round.id !== roundId), published]);
      } else {
        if (data.success !== true) throw new Error('Watch not removed');
        setWatches(previous => previous.filter(watch => watch.roundId !== roundId));
        setOwnRounds(previous => previous.filter(round => round.id !== roundId));
      }
      // 仅显式保存/取消关注成功后清除此轮草稿，两处表单随后共用新的服务端状态。
      setDrafts(previous => { const next = { ...previous }; delete next[roundId]; return next; });
      window.dispatchEvent(new Event(config.changedEvent));
    } catch {
      if (!mounted.current) return;
      setErrors(previous => ({ ...previous, [roundId]: copy.saveFailed }));
    } finally { if (mounted.current) setPending(previous => previous.filter(id => id !== roundId)); }
  };

  const toggleShortlist = async (key: string) => {
    if (!activeUserId) { router.push(buildLoginHref(returnTo)); return; }
    if (shortlistBusy.includes(key)) return;
    const already = shortlistKeys.includes(key);
    setShortlistBusy(previous => [...previous, key]);
    setShortlistError('');
    try {
      const response = await fetch(`/api/admissions/${kind}/workspace`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admissions-User': activeUserId },
        body: JSON.stringify(already ? { action: 'shortlist.remove', programmeKey: key } : { action: 'shortlist.add', programmeKey: key }),
      });
      if (!response.ok) throw new Error('Shortlist failed');
      const data = await response.json() as { userId?: string; workspace?: { shortlist?: Array<{ programmeKey: string }> } };
      if (data.userId !== activeUserId || !data.workspace?.shortlist) throw new Error('Account changed');
      setShortlistKeys(data.workspace.shortlist.map(item => item.programmeKey));
    } catch {
      if (mounted.current) setShortlistError(copy.saveFailed);
    } finally {
      if (mounted.current) setShortlistBusy(previous => previous.filter(id => id !== key));
    }
  };

  const byId = new Map([...ownRounds, ...rounds].map(round => [round.id, round]));
  const directoryProgrammes = kind === 'masters' ? initialProgrammes.filter(entry => entry.intakeYear === year) : [];
  const isDirectory = kind === 'masters' && viewMode === 'schools' && view === 'all' && directoryProgrammes.length > 0;
  const directoryRoundCount = directoryProgrammes.reduce((total, programme) => total + programme.rounds.length, 0);
  const myPublicRounds = ownRounds.filter(round => watches.some(watch => watch.roundId === round.id));
  const source = view === 'mine' ? myPublicRounds : rounds;
  const filtered = filterMastersRounds(source, filters, now);
  const detailRound = detailSelection ? byId.get(detailSelection.roundId) : undefined;
  // 筛选移除、取消关注或记录下架后，不能在之后恢复筛选时意外重开旧详情。
  if (detailSelection && !detailRound) setDetailSelection(null);
  const organized = organizeMastersRounds(filtered, now);
  const yearRounds = source.filter(round => round.intakeYear === year);
  const publicYearRounds = rounds.filter(round => round.intakeYear === year);
  const coveredSchools = directoryProgrammes.length
    ? new Set(directoryProgrammes.map(entry => `${entry.region}:${entry.universityEn.trim().toLowerCase()}`))
    : new Set(publicYearRounds.map(round => `${round.region}:${round.details.university.trim().toLowerCase()}`));
  const coveredProgrammes = directoryProgrammes.length
    ? new Set(directoryProgrammes.map(entry => entry.key))
    : new Set(publicYearRounds.map(round => `${round.region}:${round.details.university.trim().toLowerCase()}:${round.details.programme.trim().toLowerCase()}`));
  const coveredRegions = directoryProgrammes.length
    ? mastersRegions.filter(region => directoryProgrammes.some(entry => entry.region === region.id))
    : mastersRegions.filter(region => publicYearRounds.some(round => round.region === region.id));
  const options = (field: 'university' | 'subject' | 'intakeLabel') => [...new Set(yearRounds.map(round => round.details[field]))].sort();
  const unknown = unavailableWatches(watches, ownRounds);
  const exportIds = selected.filter(id => {
    const round = byId.get(id);
    return round && canExportMastersRound(round, now);
  });
  const toggleSelected = (id: string) => setSelected(previous => previous.includes(id) ? previous.filter(value => value !== id) : previous.length < 50 ? [...previous, id] : previous);

  const openRound = (roundId: string, trigger?: HTMLElement) => {
    if (byId.has(roundId)) {
      setDetailSelection({ roundId, trigger });
      return;
    }
    void loadFullRounds().then(list => {
      if (list.some(round => round.id === roundId)) setDetailSelection({ roundId, trigger });
    });
  };
  useEffect(() => {
    if (viewMode === 'time' && !roundsLoaded.current) void loadFullRounds();
  }, [viewMode, loadFullRounds]);

  const buttonClass = 'inline-flex min-h-11 items-center justify-center rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white disabled:opacity-40';
  const selectClass = 'min-h-10 w-full rounded-xl border border-white/12 bg-background px-2.5 text-sm text-white';
  const saveWatch = (input: MastersWatchInput) => { void updateWatch(input.roundId, input); };
  const renderRound = (round: MastersRound, idPrefix = 'round') => {
    const watch = watches.find(item => item.roundId === round.id);
    const draft = drafts[round.id] ?? { status: watch?.status ?? 'preparing', reminders: watch?.reminders ?? false };
    return <RoundCard key={`${idPrefix}:${round.id}`} idPrefix={idPrefix} returnTo={returnTo} round={round} watch={watch} now={now} locale={locale} copy={copy} signedIn={!!activeUserId} watchesReady={watchStatus === 'ready'} busy={pending.includes(round.id)} error={errors[round.id]} selected={exportIds.includes(round.id)} selectionFull={selected.length >= 50} draft={draft} onDraftChange={value => setDrafts(previous => ({ ...previous, [round.id]: value }))} onSelect={toggleSelected} onSave={saveWatch} onRemove={updateWatch} />;
  };
  const renderGroups = (groups: typeof organized.active) => groups.map(group => <section key={group.key} className="space-y-4">
    {group.rounds.length > 1 && <h2 className="px-1 t-title-4 text-violet-200">{group.rounds[0].details.university} · {group.rounds[0].details.programme} <span className="t-footnote text-white/60">({group.rounds.length} {copy.rounds})</span></h2>}
    {renderRound(group.rounds[0])}
    {group.rounds.length > 1 && <details open={view === 'mine'} className="rounded-xl border border-white/10 p-4">
      <summary className="min-h-10 cursor-pointer py-2 t-footnote text-white/70">{copy.otherRounds.replace('{count}', String(group.rounds.length - 1))}</summary>
      <div className="mt-4 space-y-4">{group.rounds.slice(1).map(round => renderRound(round))}</div>
    </details>}
  </section>);

  return (
    <div className="mx-auto max-w-5xl">
      <header className={`border-b border-white/10 ${isDirectory ? 'pb-2' : 'pb-3'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/daily" className="inline-flex min-h-8 items-center t-footnote text-violet-200">← {locale === 'zh' ? '每日一新' : 'Daily Fresh'}</Link>
          {!hideKindSwitch && (
            <nav aria-label={locale === 'zh' ? '申请学位' : 'Application degree'} className="flex items-center gap-1">
              {(['masters', 'phd'] as const).map(value => <Link key={value} href={`${admissionsConfig[value].href}?year=${year}`} aria-current={kind === value ? 'page' : undefined} className={`inline-flex min-h-8 items-center rounded-lg border px-2.5 text-xs font-semibold ${kind === value ? 'border-violet-300/40 bg-violet-500/15 text-violet-100' : 'border-white/10 bg-white/[0.03] text-white/55 hover:text-white'}`}>{admissionsConfig[value].label[locale]}</Link>)}
            </nav>
          )}
        </div>
        <div className="mt-2">
          <p className="t-eyebrow text-violet-300">{config.eyebrow}</p>
          <h1 className="mt-1 t-title-2 text-white">{isDirectory ? copy.titleDirectory : copy.title}</h1>
          <p className={`mt-1 t-footnote max-w-3xl text-pretty text-white/60 ${isDirectory ? 'hidden sm:block' : ''}`}>{isDirectory ? copy.directoryDescription : copy.description}</p>
        </div>
        <SourceLanguageNote locale={locale} />
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <form className="flex items-center gap-1.5" onSubmit={event => { event.preventDefault(); const value = Number(yearInput); if (Number.isInteger(value) && value >= 2020 && value <= 2100) router.push(`${config.href}?year=${value}${view === 'mine' ? '&scope=mine' : ''}`); }}>
            <label className="flex items-center gap-1.5 t-footnote text-white/50" htmlFor={`${kind}-year`}>
              {copy.year}
              <input id={`${kind}-year`} type="number" min={2020} max={2100} required value={yearInput} onChange={event => setYearInput(event.target.value)} className="h-8 w-[4.5rem] rounded-lg border border-white/12 bg-background px-2 text-xs tabular-nums text-white outline-none focus:border-violet-400/60" />
            </label>
            <button type="submit" className="inline-flex h-8 items-center rounded-lg border border-white/15 px-2.5 text-xs text-white/80 hover:bg-white/[0.06]">{copy.applyYear}</button>
          </form>
          <span aria-hidden className="h-3 w-px bg-white/10" />
          <nav aria-label={locale === 'zh' ? '申请范围' : 'Application scope'} className="flex flex-wrap items-center gap-1">
            {([
              { key: 'all' as const, href: `${config.href}?year=${year}`, label: copy.all },
              { key: 'mine' as const, href: activeUserId ? `${config.href}?year=${year}&scope=mine` : buildLoginHref(`${config.href}?year=${year}&scope=mine`), label: copy.mine },
            ]).map(item => <Link key={item.key} href={item.href} aria-current={view === item.key ? 'page' : undefined} className={`inline-flex min-h-8 items-center rounded-lg px-2.5 text-xs ${view === item.key ? 'bg-white/[0.08] font-semibold text-white' : 'text-white/50 hover:text-white/80'}`}>{item.label}</Link>)}
          </nav>
          <Link href={`${config.href}/workspace?year=${year}`} className="inline-flex min-h-8 items-center rounded-lg border border-violet-300/25 bg-violet-400/10 px-2.5 text-xs font-medium text-violet-100 hover:bg-violet-400/15">
            {locale === 'zh' ? '我的选校' : 'My shortlist'}{shortlistKeys.length > 0 ? ` · ${shortlistKeys.length}` : ''}
          </Link>
        </div>
        {shortlistError && <p role="alert" className="mt-2 t-footnote text-rose-200">{shortlistError}</p>}
        {!isDirectory && <details className="group mt-2 rounded-lg border border-white/10 bg-white/[0.02]">
          <summary className="flex min-h-9 cursor-pointer list-none items-center gap-2 px-3 t-footnote text-white/50 [&::-webkit-details-marker]:hidden">
            <span>
              {locale === 'zh'
                ? `覆盖 ${coveredSchools.size} 校 · ${coveredProgrammes.size} 项目 · ${isDirectory ? directoryRoundCount : publicYearRounds.length} 轮次`
                : `${coveredSchools.size} schools · ${coveredProgrammes.size} programmes · ${isDirectory ? directoryRoundCount : publicYearRounds.length} rounds`}
            </span>
            <span aria-hidden className="ml-auto shrink-0 text-base leading-none text-white/30 transition-transform duration-200 group-open:rotate-90">›</span>
          </summary>
          <div className="space-y-1.5 border-t border-white/10 px-3 py-2.5 t-footnote leading-6 text-white/55">
            {!loadFailed && <p>{copy.coverage.replace('{schools}', String(coveredSchools.size)).replace('{programmes}', String(coveredProgrammes.size)).replace('{rounds}', String(isDirectory ? directoryRoundCount : publicYearRounds.length))}</p>}
            {!loadFailed && <p>{copy.coveredRegions}: {coveredRegions.length ? coveredRegions.map(region => region[locale]).join(locale === 'zh' ? '、' : ', ') : copy.noCoverage}</p>}
            {!loadFailed && <p>{copy.coverageHint}</p>}
            <p>{copy.yearHint}</p>
            <p>{copy.scope}</p>
          </div>
        </details>}
      </header>

      {kind === 'phd' && view === 'all' && !loadFailed && <PhdOverview
        locale={locale}
        year={year}
        workspaceHref={`${config.href}/workspace?year=${year}`}
        catalogueHref={config.href}
        roundCount={publicYearRounds.length}
        schoolCount={coveredSchools.size}
      />}

      {!isDirectory && kind === 'masters' && <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="min-w-0 flex-1 sm:w-40 sm:flex-none"><span className="sr-only">{copy.region}</span><select className={selectClass} value={filters.region} onChange={event => setFilters(previous => ({ ...previous, region: event.target.value }))}><option value="">{copy.allOption}</option>{mastersRegions.map(region => <option key={region.id} value={region.id}>{region[locale]}</option>)}</select></label>
        <label className="min-w-0 flex-1 sm:w-44 sm:flex-none"><span className="sr-only">{copy.deadlineWindow}</span><select className={selectClass} value={filters.deadlineWindow ?? ''} onChange={event => setFilters(previous => ({ ...previous, deadlineWindow: event.target.value ? Number(event.target.value) as 30 | 60 | 90 : undefined }))}><option value="">{copy.allDates}</option>{([30, 60, 90] as const).map(days => <option key={days} value={days}>{copy.nextDays.replace('{days}', String(days))}</option>)}</select></label>
        <details className="relative w-auto shrink-0">
          <summary className="inline-flex min-h-10 cursor-pointer list-none items-center justify-center gap-1.5 rounded-xl border border-white/12 px-2.5 text-[11px] text-white/65 [&::-webkit-details-marker]:hidden sm:px-3 sm:text-xs">
            {copy.moreFilters}{[filters.school, filters.subject, filters.intake, filters.studyType].some(Boolean) ? ` · ${copy.filtersActive}` : ''}
            <span aria-hidden className="text-white/35">›</span>
          </summary>
          <div className="mt-2 grid gap-2 rounded-xl border border-white/12 bg-background p-3 sm:absolute sm:right-0 sm:z-20 sm:mt-1 sm:w-80 sm:bg-zinc-950/95 sm:backdrop-blur">
            {([['school', 'university'], ['subject', 'subject'], ['intake', 'intakeLabel']] as const).map(([field, detail]) => <label key={field} className="t-footnote text-white/60">{copy[field]}<select className={`${selectClass} mt-1`} value={filters[field]} onChange={event => setFilters(previous => ({ ...previous, [field]: event.target.value }))}><option value="">{copy.allOption}</option>{options(detail).map(value => <option key={value} value={value}>{value}</option>)}</select></label>)}
            {kind === 'masters' && <label className="t-footnote text-white/60">{copy.studyType}<select className={`${selectClass} mt-1`} value={filters.studyType} onChange={event => setFilters(previous => ({ ...previous, studyType: event.target.value }))}><option value="">{copy.allOption}</option><option value="taught">{copy.taught}</option><option value="research">{copy.research}</option></select></label>}
            <button type="button" className="inline-flex min-h-9 items-center justify-center rounded-lg border border-white/12 px-3 text-xs text-white/70" onClick={() => setFilters({ year, region: '', school: '', subject: '', studyType: '', intake: '' })}>{copy.resetFilters}</button>
          </div>
        </details>
      </div>}

      {activeUserId && watchStatus !== 'ready' && <div role="status" className="mb-6 rounded-xl border border-amber-300/20 p-5"><p className="t-footnote text-amber-200">{watchStatus === 'loading' ? copy.loading : copy.watchesFailed}</p>{watchStatus === 'failed' && <button type="button" onClick={reloadWatches} className={`${buttonClass} mt-3`}>{copy.retry}</button>}</div>}
      {view === 'all' && loadFailed && kind === 'phd' ? <div role="alert" className="rounded-xl border border-amber-300/20 p-7"><h2 className="t-title-3 text-white">{copy.contentFailed}</h2><button type="button" onClick={() => router.refresh()} className={`${buttonClass} mt-4`}>{copy.retry}</button></div>
        : view === 'mine' && (!activeUserId || watchStatus !== 'ready') ? null
          : <>
            <div className="mb-4 mt-3 flex flex-wrap items-center justify-between gap-2">
              <SegmentedControl
                label={copy.viewGroupAll}
                value={viewMode}
                onChange={setViewMode}
                className="w-full sm:w-auto"
                options={[
                  { value: 'schools', label: copy.schoolView },
                  { value: 'time', label: copy.timeView },
                ]}
              />
              {viewMode === 'time' && <SegmentedControl
                label={copy.viewGroup}
                value={calendarMode}
                onChange={setCalendarMode}
                className="w-full sm:w-auto"
                options={[
                  { value: 'calendar', label: copy.viewCalendar, buttonProps: { 'data-masters-detail-fallback': calendarMode === 'calendar' ? 'true' : undefined } },
                  { value: 'timeline', label: copy.viewTimeline },
                ]}
              />}
            </div>
            {viewMode === 'schools'
              ? (isDirectory
                ? <MastersDirectory programmes={directoryProgrammes} year={year} now={now} locale={locale} copy={copy} watches={watches} signedIn={!!activeUserId} watchesReady={watchStatus === 'ready'} pending={pending} shortlistKeys={shortlistKeys} shortlistBusy={shortlistBusy} onToggleShortlist={toggleShortlist} onOpenRound={openRound} onFollow={saveWatch} workspaceHref={`${config.href}/workspace?year=${year}`} initialQuery={initialQuery} />
                : <MastersSchools rounds={filtered} now={now} locale={locale} copy={copy} watches={watches} signedIn={!!activeUserId} watchesReady={watchStatus === 'ready'} pending={pending} shortlistKeys={shortlistKeys} shortlistBusy={shortlistBusy} onToggleShortlist={toggleShortlist} onOpenRound={openRound} onFollow={saveWatch} workspaceHref={`${config.href}/workspace?year=${year}`} />)
              : roundsLoading
                ? <div className="mt-4 h-72 animate-pulse rounded-2xl border border-white/[0.07] bg-white/[0.02]" role="status" aria-label={locale === 'zh' ? '正在加载轮次' : 'Loading rounds'} />
                : <>
                {calendarMode === 'calendar'
                  ? <MastersCalendar year={year} rounds={filtered} now={now} locale={locale} copy={copy} onSelectRound={openRound} />
                  : <MastersTimeline rounds={filtered} now={now} locale={locale} copy={copy} onSelectRound={openRound} />}

                <section id="masters-round-list" aria-labelledby="masters-round-list-title" className="mt-10 border-t border-white/15 pt-7 sm:mt-12">
                  <h2 id="masters-round-list-title" className="t-title-3 text-white">{copy.listTitle}</h2>
                  <div className="mb-5 mt-4 border-y border-white/10 py-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {exportIds.length > 0 ? <a href={`${config.apiBase}/calendar?ids=${encodeURIComponent(exportIds.join(','))}`} download className={buttonClass}>{copy.export} ({exportIds.length})</a> : <button type="button" disabled className={buttonClass}>{copy.export}</button>}
                      <span className="t-footnote text-white/60">{copy.selected} {exportIds.length}/50</span>
                      {selected.length > 0 && <button type="button" onClick={() => setSelected([])} className="min-h-11 px-2 t-footnote text-white/70 underline underline-offset-4">{copy.clearSelection}</button>}
                    </div>
                    <details className="mt-2 t-footnote text-white/60"><summary className="min-h-10 cursor-pointer py-2">{copy.exportEligible}</summary><p>{copy.maxSelection} · {copy.exportHint}</p></details>
                  </div>
                  {filtered.length === 0 ? <div className="rounded-xl border border-white/10 px-6 py-10 text-center"><h3 className="t-title-3 text-white">{view === 'mine' && watches.length === 0 ? copy.noWatches : copy.noResults}</h3><p className="mt-3 t-footnote text-white/60">{view === 'mine' && watches.length === 0 ? copy.noWatchesHint : copy.noResultsHint}</p></div>
                    : <div className="space-y-6">
                      <p className="t-footnote text-white/60">{copy.deadlineOrder} · {organized.activeCount} {copy.rounds}</p>
                      {renderGroups(organized.active)}
                      {organized.closedCount > 0 && <details className="rounded-2xl border border-white/10 p-4 sm:p-5"><summary className="min-h-11 cursor-pointer py-2 t-title-4 text-white/70">{copy.closedRounds} ({organized.closedCount})</summary><div className="mt-4 space-y-6">{renderGroups(organized.closed)}</div></details>}
                    </div>}
                </section>
              </>}
          </>}

      {view === 'mine' && activeUserId && watchStatus === 'ready' && unknown.length > 0 && <section className="mt-8 rounded-2xl border border-white/10 p-5 sm:p-7">
        <h2 className="t-title-3 text-white">{copy.unavailable}</h2><p className="mt-2 t-footnote text-white/60">{copy.unavailableHint}</p>
        <ul className="mt-4 divide-y divide-white/10">{unknown.map((watch, index) => <li key={watch.roundId} className="flex flex-wrap items-center justify-between gap-3 py-3"><span className="text-sm text-white/70">{copy.unavailable} {index + 1} · {copy[watch.status]}</span><button type="button" disabled={pending.includes(watch.roundId)} onClick={() => { void updateWatch(watch.roundId); }} className={buttonClass}>{copy.remove}</button>{errors[watch.roundId] && <p role="alert" className="w-full t-footnote text-amber-200">{errors[watch.roundId]}</p>}</li>)}</ul>
      </section>}
      <MastersRoundDrawer open={!!detailRound} title={copy.drawerTitle} closeLabel={copy.drawerClose} trigger={detailSelection?.trigger} onClose={() => setDetailSelection(null)}>
        {detailRound && renderRound(detailRound, 'drawer-round')}
      </MastersRoundDrawer>
    </div>
  );
}
