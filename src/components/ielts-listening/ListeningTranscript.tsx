'use client';

import { Fragment, useEffect, useMemo, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { lookupWordTokens, normalizeLookupWord } from '@/lib/ielts/word-lookup';
import type { ListeningAnswer, ListeningCast, ListeningUtterance } from '@/lib/ielts-listening/types';
import styles from './ListeningTranscript.module.css';
import { listeningText, type ListeningLocale } from './listening-text';

/**
 * 听力原文。句索引是全篇唯一锚点：滚动定位（#sentence-N）、单句重听、答案回标、生词与词组
 * 的出处都指着它。词级交互与雅思写作的原文一致——点按距离判定，键盘可 Tab 到单词。
 */

interface Props {
  transcript: ListeningUtterance[];
  cast: ListeningCast[];
  answers: ListeningAnswer[];
  locale: ListeningLocale;
  /** 本次计分的题号；错题重练外没有题号的句子不显示题号标记。 */
  scope: number[] | null;
  graded: boolean;
  wrongNumbers: number[];
  activeIndex: number | null;
  view?: 'focus' | 'lines' | 'full';
  /** 播放时把当前句滚到视野里；用户关掉后不再抢滚动。 */
  follow?: boolean;
  /** 逐句视图只看含错题答案的句子：做完题后错题散在长原文里，先缩到这几句复习。 */
  wrongOnly?: boolean;
  /** 收藏句：逐句视图只看书签标出的句子，方便反复听重点句。 */
  marked?: number[];
  markedOnly?: boolean;
  onToggleMark?(index: number): void;
  onPlaySentence(index: number): void;
  onLookup(anchor: HTMLElement, word: string, sentenceIndex: number): void;
  onDismissLookup(): void;
}

const SPEAKER_TONES = ['text-sky-200', 'text-amber-200', 'text-violet-200', 'text-emerald-200', 'text-rose-200'];
// 逐句视图里给每个说话人一条固定色条：对话来回扫一眼就能分清谁在说，
// 又不像聊天气泡那样改变原文的排版顺序。
const SPEAKER_RAILS = ['bg-sky-300/40', 'bg-amber-300/40', 'bg-violet-300/40', 'bg-emerald-300/40', 'bg-rose-300/40'];

export default function ListeningTranscript({
  transcript, cast, answers, locale, scope, graded, wrongNumbers, activeIndex, view = 'lines', follow = true, wrongOnly = false, marked = [], markedOnly = false, onToggleMark, onPlaySentence, onLookup, onDismissLookup,
}: Props) {
  const copy = listeningText[locale];
  const bodyRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number; element: HTMLElement } | null>(null);
  const speakerIndex = useMemo(() => new Map(cast.map((member, index) => [member.id, index])), [cast]);
  const speakerLabel = useMemo(() => new Map(cast.map(member => [member.id, member.label])), [cast]);
  const badgesAt = useMemo(() => {
    const map = new Map<number, ListeningAnswer[]>();
    for (const answer of answers) {
      if (scope && !scope.includes(answer.number)) continue;
      const bucket = map.get(answer.evidence) ?? [];
      bucket.push(answer);
      map.set(answer.evidence, bucket);
    }
    return map;
  }, [answers, scope]);

  /* 只看错题句：按错题号反查证据句。全文视图是一整段连续排版，切句会破坏上下文，
   * 所以只在逐句视图生效；空结果时不隐藏筛选按钮，用户能原路关掉。 */
  const wrongIndices = useMemo(() => {
    if (!wrongOnly || view !== 'lines') return null;
    const wrongSet = new Set(wrongNumbers);
    return transcript
      .map((_, index) => index)
      .filter(index => (badgesAt.get(index) ?? []).some(answer => wrongSet.has(answer.number)));
  }, [wrongOnly, view, wrongNumbers, transcript, badgesAt]);

  /* 只看标记句：和错题句筛选一样只在逐句视图展开，句序保持原文顺序。 */
  const markedIndices = useMemo(() => {
    if (!markedOnly || view !== 'lines') return null;
    const set = new Set(marked);
    return transcript.map((_, index) => index).filter(index => set.has(index));
  }, [markedOnly, view, marked, transcript]);

  /* 跟随播放：只在这一整块原文已经进入视口时才滚。
   * 用户在题目区作答、原文只是展开着时，滚动页面会把他从题目上拽走——
   * 那是最糟的一种「贴心」。block:'nearest' 让已经在视野里的句子原地不动，
   * 只有真正滑出去才补一次最小滚动。 */
  useEffect(() => {
    if (!follow || wrongIndices || markedIndices || activeIndex == null || view === 'focus') return;
    const body = bodyRef.current;
    if (!body) return;
    const box = body.getBoundingClientRect();
    if (box.bottom < 120 || box.top > window.innerHeight - 80) return;
    const line = body.querySelector<HTMLElement>(`[data-sentence="${activeIndex + 1}"]`);
    if (!line) return;
    const rect = line.getBoundingClientRect();
    /* 舒适带：上方留出吸顶搜索条，下方留出迷你播放条 + 底栏（约 170px）。
     * 只做「nearest」不够——行刚好贴在带上沿时看起来没问题，实际最后一行
     * 会压在底栏后面。所以出了舒适带就把行首送到视口 42% 处。 */
    const topGuard = 96;
    const bottomGuard = window.innerHeight - 170;
    if (rect.top >= topGuard && rect.bottom <= bottomGuard) return;
    window.scrollBy({ top: rect.top - window.innerHeight * 0.42, behavior: 'smooth' });
  }, [activeIndex, follow, view, wrongIndices, markedIndices]);

  function chooseWord(anchor: HTMLElement, word: string, sentenceIndex: number) {
    onLookup(anchor, normalizeLookupWord(word), sentenceIndex);
  }

  function wordClick(event: MouseEvent<HTMLSpanElement>, word: string, sentenceIndex: number) {
    if (event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const start = pointerStart.current;
    pointerStart.current = null;
    if (start && (start.element !== event.currentTarget || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)) return;
    if (window.getSelection()?.toString().trim()) return;
    chooseWord(event.currentTarget, word, sentenceIndex);
  }

  function wordKeyDown(event: KeyboardEvent<HTMLSpanElement>, word: string, sentenceIndex: number) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      chooseWord(event.currentTarget, word, sentenceIndex);
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const container = event.currentTarget.closest(`[data-word-sentence="${sentenceIndex}"]`);
    const words = Array.from(container?.querySelectorAll<HTMLElement>('[data-lookup-word]') ?? []);
    const current = words.indexOf(event.currentTarget);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? words.length - 1 : current + (event.key === 'ArrowLeft' ? -1 : 1);
    if (words[next]) { event.preventDefault(); words[next].focus(); }
  }

  function renderWords(utterance: ListeningUtterance, sentenceIndex: number) {
    return lookupWordTokens(utterance.displayText ?? utterance.text).map((token, tokenIndex) => {
      if (!token.word) return <Fragment key={tokenIndex}>{token.text}</Fragment>;
      return <span key={tokenIndex} role="button" tabIndex={0} data-lookup-word={normalizeLookupWord(token.text)}
        aria-label={token.text} className={styles.word}
        onPointerDown={event => { pointerStart.current = { x: event.clientX, y: event.clientY, element: event.currentTarget }; }}
        onClick={event => wordClick(event, token.text, sentenceIndex)}
        onDoubleClick={() => onDismissLookup()}
        onKeyDown={event => wordKeyDown(event, token.text, sentenceIndex)}>{token.text}</span>;
    });
  }

  if (view === 'full') return <div ref={bodyRef}><p lang="en" className="text-[15px] leading-8 text-white/85">
    {transcript.map((utterance, index) => {
      const startsTurn = index === 0 || transcript[index - 1].speaker !== utterance.speaker;
      const tone = SPEAKER_TONES[(speakerIndex.get(utterance.speaker) ?? 0) % SPEAKER_TONES.length];
      return <Fragment key={index}>
        {startsTurn && <span data-speaker-label className={`mr-2 inline-block align-baseline text-[10px] font-semibold uppercase tracking-[0.16em] ${tone}`}>
          {speakerLabel.get(utterance.speaker) ?? utterance.speaker}
        </span>}
        <span id={`sentence-${index + 1}`} data-sentence={index + 1} data-word-sentence={index}
          className={`scroll-mt-28 ${activeIndex === index ? 'rounded bg-violet-400/15' : ''}`}>
          {renderWords(utterance, index)}
        </span>{' '}
      </Fragment>;
    })}
  </p></div>;

  /* 聚焦模式：只留当前句和前后各一句。
   * 长原文（208 句）在手机上「逐句」要一直滑，聚焦把可视范围压到三行，
   * 前后各留一句是为了还能看到对话的来回，不至于丢掉上下文。 */
  const focusIndex = Math.min(Math.max(activeIndex ?? 0, 0), transcript.length - 1);
  const indices = wrongIndices ?? markedIndices ?? (view === 'focus'
    ? Array.from({ length: Math.min(3, transcript.length) }, (_, offset) => {
        const start = Math.min(Math.max(0, focusIndex - 1), Math.max(0, transcript.length - 3));
        return start + offset;
      })
    : transcript.map((_, index) => index));

  return <div ref={bodyRef} data-marked-only={markedOnly ? 'true' : 'false'}>
    {view === 'focus' ? <p className="mb-2 t-footnote tabular-nums text-white/40">{copy.practice.focusPosition(focusIndex + 1, transcript.length)}</p> : null}
    {wrongIndices && wrongIndices.length === 0 ? <p role="status" className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-[13px] leading-6 text-white/55">{copy.practice.wrongLinesEmpty}</p> : null}
    {markedIndices && markedIndices.length === 0 ? <p role="status" className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-[13px] leading-6 text-white/55">{copy.practice.markedLinesEmpty}</p> : null}
    <ol className="space-y-1">
    {indices.map(sentenceIndex => {
      const utterance = transcript[sentenceIndex];
      const badges = badgesAt.get(sentenceIndex) ?? [];
      const startsTurn = sentenceIndex === 0 || transcript[sentenceIndex - 1]?.speaker !== utterance.speaker;
      const active = activeIndex === sentenceIndex;
      const speakerIdx = speakerIndex.get(utterance.speaker) ?? 0;
      const tone = SPEAKER_TONES[speakerIdx % SPEAKER_TONES.length];
      const rail = SPEAKER_RAILS[speakerIdx % SPEAKER_RAILS.length];
      const isMarked = marked.includes(sentenceIndex);
      return <li key={sentenceIndex} id={`sentence-${sentenceIndex + 1}`} data-sentence={sentenceIndex + 1} data-marked={isMarked ? 'true' : undefined}
        aria-current={active ? 'true' : undefined}
        className={`relative scroll-mt-28 rounded-xl px-2 py-2 transition-colors sm:px-3 ${startsTurn && sentenceIndex > 0 ? 'mt-2' : ''} ${active ? 'bg-violet-400/[0.13]' : view === 'focus' && activeIndex != null ? 'opacity-55' : ''}`}>
        <span aria-hidden="true" className={`absolute inset-y-2 left-0 w-[3px] rounded-full ${active ? 'bg-violet-300/80' : rail}`} />
        <div className="flex items-start gap-2">
          <button type="button" onClick={() => onPlaySentence(sentenceIndex)} aria-label={`${copy.practice.replay} · ${copy.practice.sentenceNo(sentenceIndex + 1)}`}
            className={`mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full border text-xs transition-colors focus-visible:outline-2 focus-visible:outline-violet-300 sm:size-9 ${active ? 'border-violet-300/60 bg-violet-400/20 text-white' : 'border-white/15 text-white/70 hover:bg-white/10'}`}>
            {active ? <span aria-hidden="true" className={styles.eq}><span /><span /><span /></span> : <span aria-hidden="true">▶</span>}
          </button>
          <div className="min-w-0 flex-1">
            {(startsTurn || badges.length > 0) && <div className="mb-0.5 flex flex-wrap items-center gap-2">
              {startsTurn && <span className={`t-eyebrow ${tone}`}>{speakerLabel.get(utterance.speaker) ?? utterance.speaker}</span>}
              {badges.map(answer => <span key={answer.number}
                className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${graded ? (wrongNumbers.includes(answer.number) ? 'bg-rose-400/20 text-rose-100' : 'bg-emerald-400/20 text-emerald-100') : 'bg-white/10 text-white/60'}`}>
                {copy.practice.wrongBadge(answer.number)}
              </span>)}
            </div>}
            <p lang="en" data-word-sentence={sentenceIndex} className="text-[15px] leading-7 text-white/85">
              {renderWords(utterance, sentenceIndex)}
            </p>
          </div>
          {onToggleMark && <button type="button" data-line-mark aria-pressed={isMarked}
            aria-label={isMarked ? copy.practice.unmarkLine : copy.practice.markLine}
            onClick={() => onToggleMark(sentenceIndex)}
            className={`mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:size-9 ${isMarked ? 'border-amber-300/55 bg-amber-400/15 text-amber-100' : 'border-white/12 text-white/45 hover:bg-white/10 hover:text-white/80'}`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill={isMarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-3.8L5.5 20V5.5a1 1 0 0 1 1-1z" /></svg>
          </button>}
        </div>
      </li>;
    })}
    </ol>
  </div>;
}
