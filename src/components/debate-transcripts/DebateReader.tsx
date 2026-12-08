'use client';

import { Fragment, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import type { DebateSegment } from '@/lib/debate-transcripts/types';
import { debateVideoAt } from '@/lib/debate-transcripts/time';
import { lookupWordTokens, normalizeLookupWord } from '@/lib/ielts/word-lookup';
import IeltsWordLookupPanel, { type IeltsLookupTarget } from '@/components/ielts/IeltsWordLookupPanel';
import { isBilingualCounterpart, toggleBilingualPair, type BilingualPair, type BilingualSide } from '@/lib/bilingual-pair';
import { debateCopy, type DebateLocale } from './debate-text';

/**
 * 双语阅读器：中英对照 / 仅中文 / 仅英文。
 *
 * 默认对照，但中文始终是原文，英文是译文；切到单语只是减少干扰，
 * 不改变两边的对应关系。时间码只标段首，点回视频时够用。
 * 英文段落里的每个词都可点选查词，并把当前句与释义一起收进生词本。
 */

type Mode = 'bilingual' | 'zh' | 'en';
type Lookup = { target: IeltsLookupTarget; word: string; anchor: HTMLElement };

interface Props {
  locale: DebateLocale;
  slug: string;
  segments: DebateSegment[];
  videoUrl: string;
  showTime?: boolean;
}

export default function DebateReader({ locale, slug, segments, videoUrl, showTime = true }: Props) {
  const copy = debateCopy(locale);
  const [mode, setMode] = useState<Mode>('bilingual');
  const [lookup, setLookup] = useState<Lookup | null>(null);
  const [pair, setPair] = useState<BilingualPair | null>(null);
  const pointerStart = useRef<{ x: number; y: number; element: HTMLElement } | null>(null);

  const primary: 'zh' | 'en' = locale === 'en' ? 'en' : 'zh';
  const secondary: 'zh' | 'en' = primary === 'zh' ? 'en' : 'zh';
  const showPrimary = mode === 'bilingual' || mode === primary;
  const showSecondary = mode === 'bilingual' || mode === secondary;
  const englishVisible = (showPrimary && primary === 'en') || (showSecondary && secondary === 'en');

  const buttonClass = (active: boolean) =>
    `min-h-11 rounded-full border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
      active ? 'border-violet-400/60 bg-violet-400/15 text-white' : 'border-white/12 text-white/60 hover:text-white/85'
    }`;

  function changeMode(next: Mode) {
    setLookup(null);
    setPair(null);
    setMode(next);
  }

  function pairKey(index: number) {
    return `segment-${index}`;
  }

  function pairClass(index: number, side: BilingualSide) {
    return isBilingualCounterpart(pair, pairKey(index), side)
      ? 'rounded-sm bg-violet-400/15 ring-1 ring-inset ring-violet-300/30 transition-colors'
      : 'transition-colors';
  }

  function handlePairClick(event: MouseEvent<HTMLElement>, index: number, side: BilingualSide) {
    if (mode !== 'bilingual' || event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (window.getSelection()?.toString().trim()) return;
    const key = pairKey(index);
    // 英文单词的点击首先是一次查词；同一侧已经高亮时，继续点别的词不来回开关。
    if ((event.target as HTMLElement).closest('[data-lookup-word]') && pair?.key === key && pair.side === side) return;
    setPair(current => toggleBilingualPair(current, key, side));
  }

  function handlePairKeyDown(event: KeyboardEvent<HTMLElement>, index: number, side: BilingualSide) {
    if (mode !== 'bilingual' || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    setPair(current => toggleBilingualPair(current, pairKey(index), side));
  }

  function chooseWord(anchor: HTMLElement, word: string, segmentIndex: number) {
    setLookup({ target: { kind: 'debate', slug, segmentIndex }, word: normalizeLookupWord(word), anchor });
  }

  function wordClick(event: MouseEvent<HTMLSpanElement>, word: string, segmentIndex: number) {
    if (event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const start = pointerStart.current;
    pointerStart.current = null;
    if (start && (start.element !== event.currentTarget || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)) return;
    if (window.getSelection()?.toString().trim()) return;
    chooseWord(event.currentTarget, word, segmentIndex);
  }

  function wordKeyDown(event: KeyboardEvent<HTMLSpanElement>, word: string, segmentIndex: number) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      chooseWord(event.currentTarget, word, segmentIndex);
    } else if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      const words = Array.from(event.currentTarget.closest('[data-word-sentence]')?.querySelectorAll<HTMLElement>('[data-lookup-word]') ?? []);
      const current = words.indexOf(event.currentTarget);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? words.length - 1 : current + (event.key === 'ArrowLeft' ? -1 : 1);
      if (words[next]) { event.preventDefault(); words[next].focus(); }
    }
  }

  function renderEnglish(text: string, segmentIndex: number) {
    let ordinal = 0;
    return lookupWordTokens(text).map((token, tokenIndex) => {
      if (!token.word) return <Fragment key={tokenIndex}>{token.text}</Fragment>;
      const first = ordinal++ === 0;
      return (
        <span
          key={tokenIndex}
          role="button"
          tabIndex={first ? 0 : -1}
          data-lookup-word={normalizeLookupWord(token.text)}
          className="cursor-help rounded-sm transition-colors hover:bg-violet-400/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          aria-label={`${copy.lookupWordLabel} ${token.text}`}
          onPointerDown={event => { pointerStart.current = { x: event.clientX, y: event.clientY, element: event.currentTarget }; }}
          onClick={event => wordClick(event, token.text, segmentIndex)}
          onDoubleClick={() => setLookup(null)}
          onKeyDown={event => wordKeyDown(event, token.text, segmentIndex)}
        >
          {token.text}
        </span>
      );
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
        <span className="t-footnote text-white/60">{copy.readingMode}</span>
        <button type="button" onClick={() => changeMode('bilingual')} aria-pressed={mode === 'bilingual'} className={buttonClass(mode === 'bilingual')}>
          {copy.modeBilingual}
        </button>
        <button type="button" onClick={() => changeMode('zh')} aria-pressed={mode === 'zh'} className={buttonClass(mode === 'zh')}>
          {copy.modeZh}
        </button>
        <button type="button" onClick={() => changeMode('en')} aria-pressed={mode === 'en'} className={buttonClass(mode === 'en')}>
          {copy.modeEn}
        </button>
      </div>
      {mode === 'bilingual' && <p className="mt-3 t-footnote leading-6 text-white/50">{copy.pairHint}</p>}
      {englishVisible && <p className="mt-3 t-footnote leading-6 text-white/50">{copy.lookupHint}</p>}

      <ol className="mt-2">
        {segments.map((segment, index) => (
          <li key={`${segment.time}-${index}`} id={`segment-${index + 1}`} className="scroll-mt-24 border-b border-white/10 py-6 last:border-b-0">
            <div className="flex items-start gap-3 sm:gap-5">
              {showTime ? (
                <a
                  href={debateVideoAt(videoUrl, segment.time)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={copy.jumpToVideo}
                  className="mt-1 shrink-0 t-footnote tabular-nums text-white/40 underline-offset-4 transition-colors hover:text-violet-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                >
                  <time dateTime={`PT${segment.time.replace(':', 'M')}S`}>{segment.time}</time>
                </a>
              ) : (
                <span aria-hidden className="mt-1 shrink-0 t-footnote tabular-nums text-white/35">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}
              <div className={`min-w-0 flex-1 ${mode === 'bilingual' ? 'grid gap-4 lg:grid-cols-2 lg:gap-8' : ''}`}>
                {showPrimary && (
                  <div
                    lang={primary === 'zh' ? 'zh-Hans' : 'en'}
                    data-word-sentence={primary === 'en' ? `segment-${index}` : undefined}
                    data-pair-key={pairKey(index)}
                    data-pair-lang={primary}
                    role={mode === 'bilingual' ? 'group' : undefined}
                    tabIndex={mode === 'bilingual' ? 0 : undefined}
                    aria-label={mode === 'bilingual' ? copy.pairHint : undefined}
                    title={mode === 'bilingual' ? copy.pairHint : undefined}
                    onClick={event => handlePairClick(event, index, primary)}
                    onKeyDown={event => handlePairKeyDown(event, index, primary)}
                    className={`${primary === 'zh' ? 't-body whitespace-pre-line text-white/90' : 't-body whitespace-pre-line text-white/85'} ${
                      mode === 'bilingual' ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300' : ''
                    } ${pairClass(index, primary)}`}
                  >
                    {primary === 'zh' ? segment.zh : renderEnglish(segment.en, index)}
                  </div>
                )}
                {showSecondary && (
                  <div
                    lang={secondary === 'zh' ? 'zh-Hans' : 'en'}
                    data-word-sentence={secondary === 'en' ? `segment-${index}` : undefined}
                    data-pair-key={pairKey(index)}
                    data-pair-lang={secondary}
                    role={mode === 'bilingual' ? 'group' : undefined}
                    tabIndex={mode === 'bilingual' ? 0 : undefined}
                    aria-label={mode === 'bilingual' ? copy.pairHint : undefined}
                    title={mode === 'bilingual' ? copy.pairHint : undefined}
                    onClick={event => handlePairClick(event, index, secondary)}
                    onKeyDown={event => handlePairKeyDown(event, index, secondary)}
                    className={`whitespace-pre-line ${
                      secondary === 'zh' ? 't-body text-white/85' : 't-body text-white/70'
                    } ${
                      mode === 'bilingual' ? 'border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300' : ''
                    } ${pairClass(index, secondary)}`}
                  >
                    {secondary === 'zh' ? segment.zh : renderEnglish(segment.en, index)}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>

      {lookup && (
        <IeltsWordLookupPanel
          key={`${lookup.target.kind}/${'segmentIndex' in lookup.target ? lookup.target.segmentIndex : ''}/${lookup.word}`}
          target={lookup.target}
          word={lookup.word}
          locale={locale}
          anchor={lookup.anchor}
          onClose={() => setLookup(null)}
        />
      )}
    </div>
  );
}
