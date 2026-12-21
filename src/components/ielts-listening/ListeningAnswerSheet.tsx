'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSheetDrag } from '@/components/app/use-sheet-drag';
import type { ListeningGrade } from '@/lib/ielts-listening/types';
import { listeningText, type ListeningLocale } from './listening-text';
import styles from './ListeningAnswerSheet.module.css';

/**
 * 手机上的答题卡。
 *
 * 听力一个 Part 有 10 题，题面在手机上是纵向长列表，做完第 8 题想回头改第 2 题
 * 得先滑回去找。这里把题号按顺序排成格子，已答/正确/错误各有一种颜色，
 * 点一下直接跳到那道题。格子 44px，和全站手机触控尺寸一致。
 *
 * 只在小屏出现：桌面上整页题面一屏能看完，再加一个悬浮按钮反而碍事。
 */
export default function ListeningAnswerSheet({ numbers, answers, grade, locale, onSubmit, onClear }: {
  numbers: number[];
  answers: Record<string, string>;
  grade: ListeningGrade | null;
  locale: ListeningLocale;
  onSubmit(): void;
  /** 长按已答题号时清掉该题答案（未提交前）；用 Anki / Quizlet 的「长按清除」手感。 */
  onClear?(number: number): void;
}) {
  const [open, setOpen] = useState(false);
  const [onlyUnanswered, setOnlyUnanswered] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setOpen(false); setOnlyUnanswered(false); }, []);
  useSheetDrag(sheetRef, handleRef, close, open);
  const longPressTimer = useRef<number | null>(null);
  const longPressFired = useRef(false);
  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current !== null) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);
  useEffect(() => cancelLongPress, [cancelLongPress]);
  function startLongPress(number: number, answered: boolean) {
    if (grade || !answered || !onClear) return;
    longPressFired.current = false;
    cancelLongPress();
    longPressTimer.current = window.setTimeout(() => {
      longPressTimer.current = null;
      longPressFired.current = true;
      navigator.vibrate?.(12);
      onClear(number);
    }, 550);
  }

  const copy = listeningText[locale].practice;
  const labels = locale === 'zh'
    ? {
      answered: '已答', unanswered: '未答', correct: '答对', wrong: '答错',
      filterAll: '全部', filterUnanswered: (n: number) => `未答 ${n}`,
      continueAt: (n: number) => `继续答第 ${n} 题`, allAnswered: '这 10 题都答完了，可以直接提交', collapse: '暂时收起',
      longPressClear: '长按已答题号可清除答案', cleared: '已清除',
    }
    : {
      answered: 'Answered', unanswered: 'Not answered', correct: 'Correct', wrong: 'Wrong',
      filterAll: 'All', filterUnanswered: (n: number) => `${n} left`,
      continueAt: (n: number) => `Continue with Q${n}`, allAnswered: 'All 10 answered — ready to submit', collapse: 'Not now',
      longPressClear: 'Long-press an answered number to clear it', cleared: 'Cleared',
    };
  const stateLabel = (number: number, state: string) => locale === 'zh' ? `第 ${number} 题，${state}` : `Question ${number}, ${state}`;

  const results = useMemo(() => {
    const map = new Map<number, boolean>();
    grade?.results.forEach(item => map.set(item.number, item.correct));
    return map;
  }, [grade]);
  const answeredCount = numbers.filter(number => (answers[String(number)] ?? '').trim()).length;
  const firstUnanswered = numbers.find(number => !(answers[String(number)] ?? '').trim());
  const visibleNumbers = onlyUnanswered
    ? numbers.filter(number => !(answers[String(number)] ?? '').trim())
    : numbers;

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => closeRef.current?.focus());
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !sheetRef.current) return;
      const focusable = [...sheetRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleAppBack = () => setOpen(false);
    window.addEventListener('app:back', handleAppBack);
    window.addEventListener('keydown', handleKeys);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('app:back', handleAppBack);
      window.removeEventListener('keydown', handleKeys);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  function jump(number: number) {
    setOpen(false);
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 等弹层卸载、body 解除滚动锁之后再滚，否则这次 scrollIntoView 会被锁吃掉。
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      // 同一道题在桌面表格和手机卡片里各渲染一份，隐藏的那份也有锚点：
      // 取第一个真正占位的元素，别滚到 display:none 的表格里。
      const candidates = [...document.querySelectorAll<HTMLElement>(`[data-listening-q="${number}"]`)];
      const target = candidates.find(element => element.getClientRects().length > 0) ?? candidates[0];
      target?.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'instant' });
    }));
  }

  if (!numbers.length) return null;

  return <>
    <button ref={triggerRef} type="button" onClick={() => setOpen(true)}
      aria-label={copy.answerSheetOpen} aria-haspopup="dialog" aria-expanded={open}
      className={styles.fab}>
      <span aria-hidden="true" className="grid grid-cols-3 gap-[3px]">
        {Array.from({ length: 9 }, (_, index) => <span key={index} className="size-[3px] rounded-full bg-white/70" />)}
      </span>
      <span className="font-semibold text-white">{copy.answerSheet}</span>
      <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${answeredCount ? 'bg-violet-400/25 text-violet-100' : 'bg-white/10 text-white/60'}`}>
        {answeredCount}/{numbers.length}
      </span>
    </button>

    {open && createPortal(
      <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label={copy.answerSheet}>
        <button type="button" aria-label={copy.answerSheetDone} onClick={close} data-app-sheet-backdrop className="absolute inset-0 bg-black/75" />
        <div ref={sheetRef} data-app-sheet className="glass-lg absolute inset-x-0 bottom-0 flex max-h-[80vh] flex-col rounded-t-3xl">
          <div ref={handleRef} data-app-sheet-handle aria-hidden="true" className="flex shrink-0 touch-none cursor-grab items-center justify-center pb-3 pt-4">
            <span className="h-1 w-9 rounded-full bg-white/30" />
          </div>
          <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-3 pt-1">
            <div>
              <h2 className="t-title-3 text-white">{copy.answerSheet}</h2>
              <p className="mt-1 text-[13px] tabular-nums text-white/55">{answeredCount} / {numbers.length} · {grade ? labels.correct : labels.answered}</p>
              <p className="mt-2 max-w-[17rem] text-[11px] leading-5 text-white/40">{copy.answerSheetHint}</p>
            </div>
            <button ref={closeRef} type="button" onClick={close} aria-label={copy.answerSheetDone}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-lg text-white">×</button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
            {!grade && numbers.length > 1 && <div role="group" aria-label={copy.answerSheet}
              className="mb-3 flex gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
              <button type="button" onClick={() => setOnlyUnanswered(false)} aria-pressed={!onlyUnanswered}
                className={`min-h-11 flex-1 rounded-lg text-[13px] font-semibold transition-colors ${!onlyUnanswered ? 'bg-white/15 text-white' : 'text-white/55'}`}>
                {labels.filterAll} <span className="tabular-nums text-white/45">{numbers.length}</span>
              </button>
              <button type="button" onClick={() => setOnlyUnanswered(true)} aria-pressed={onlyUnanswered}
                className={`min-h-11 flex-1 rounded-lg text-[13px] font-semibold transition-colors ${onlyUnanswered ? 'bg-white/15 text-white' : 'text-white/55'}`}>
                {labels.filterUnanswered(numbers.length - answeredCount)}
              </button>
            </div>}
            {visibleNumbers.length === 0
              ? <p className="rounded-xl border border-emerald-300/25 bg-emerald-400/[0.08] px-4 py-5 text-center text-[13px] leading-6 text-emerald-100">{labels.allAnswered}</p>
              : <div className="grid grid-cols-6 gap-2">
              {visibleNumbers.map(number => {
                const answered = Boolean((answers[String(number)] ?? '').trim());
                const result = results.get(number);
                const state = result === true ? labels.correct : result === false ? labels.wrong : answered ? labels.answered : labels.unanswered;
                const value = (answers[String(number)] ?? '').trim();
                const clearable = !grade && answered && Boolean(onClear);
                return <button key={number} type="button"
                  onClick={() => { if (longPressFired.current) { longPressFired.current = false; return; } jump(number); }}
                  onPointerDown={() => startLongPress(number, answered)}
                  onPointerUp={cancelLongPress} onPointerLeave={cancelLongPress} onPointerCancel={cancelLongPress}
                  onContextMenu={event => { if (clearable) event.preventDefault(); }}
                  onKeyDown={event => {
                    if (!clearable || !onClear) return;
                    if (event.key === 'Backspace' || event.key === 'Delete') { event.preventDefault(); onClear(number); }
                  }}
                  aria-label={clearable ? `${stateLabel(number, state)}。${labels.longPressClear}` : stateLabel(number, state)}
                  className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-lg border px-1 transition-colors ${
                    result === true
                      ? 'border-emerald-300/45 bg-emerald-400/20 text-emerald-100'
                      : result === false
                        ? 'border-rose-300/45 bg-rose-400/20 text-rose-100'
                        : answered
                          ? 'border-violet-300/45 bg-violet-500/25 text-white'
                          : 'border-white/12 bg-white/[0.06] text-white/60'
                  }`}>
                  <span className="text-sm font-semibold tabular-nums leading-none">{number}</span>
                  {/* 真实答题卡会把写下的答案印在题号下面；手机上 6 列放得下 4–5 个字符，
                   * 长答案截断，回到题面还能看全。 */}
                  <span className={`max-w-full truncate text-[9px] leading-3 tabular-nums ${value ? 'opacity-80' : 'opacity-0'}`}>
                    {value || '·'}
                  </span>
                </button>;
              })}
            </div>}
            {!grade && answeredCount > 0 && onClear && (
              <p className="mt-3 text-[11px] text-white/40">{labels.longPressClear}</p>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-white/50">
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-violet-500/60" />{labels.answered}</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm border border-white/25" />{labels.unanswered}</span>
              {grade && <>
                <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-emerald-400/60" />{labels.correct}</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-rose-400/60" />{labels.wrong}</span>
              </>}
            </div>
          </div>
          <div data-app-sheet-footer className="shrink-0 border-t border-white/10 px-5 pb-[calc(env(safe-area-inset-bottom)_+_1rem)] pt-3">
            {/* 十题填满时，主按钮换成「提交」——不用再滑回页面底部找提交；
             * 没答完仍回题面，避免用户以为答题卡里能空着交。 */}
            {!grade && answeredCount === numbers.length
              ? <button type="button" onClick={() => { setOpen(false); onSubmit(); }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#052e21]">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-8.5" /></svg>
                  {copy.submitAction}
                </button>
              : grade ? <button type="button" onClick={close} className="min-h-12 w-full rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white">
                  {copy.answerSheetDone}
                </button>
              : <>
                {firstUnanswered !== undefined && <button type="button" onClick={() => jump(firstUnanswered)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white">
                  {labels.continueAt(firstUnanswered)}
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h11M11 5.5l4.5 4.5L11 14.5" /></svg>
                </button>}
                <button type="button" onClick={close} className="mt-1 min-h-11 w-full rounded-xl text-[13px] font-medium text-white/55">
                  {labels.collapse}
                </button>
              </>}
          </div>
        </div>
      </div>,
      document.body,
    )}
  </>;
}
