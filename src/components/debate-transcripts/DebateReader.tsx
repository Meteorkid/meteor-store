'use client';

import { useEffect, useRef, useState } from 'react';
import type { DebateSegment } from '@/lib/debate-transcripts/types';
import type { DebateAlignmentFile } from '@/lib/debate-transcripts/alignment';
import { debateVideoAt } from '@/lib/debate-transcripts/time';
import { normalizeLookupWord } from '@/lib/ielts/word-lookup';
import IeltsWordLookupPanel, { type IeltsLookupTarget } from '@/components/ielts/IeltsWordLookupPanel';
import AlignedText, { type AlignedSelection } from '@/components/debate-common/AlignedText';
import { debateCopy, type DebateLocale } from './debate-text';

/**
 * 双语阅读器：中英对照 / 仅中文 / 仅英文。
 *
 * 默认对照，但中文始终是原文，英文是译文；切到单语只是减少干扰，
 * 不改变两边的对应关系。时间码只标段首，点回视频时够用。
 * 双语模式下带下划点的词可点：点中文只高亮英文译文中对应的词，
 * 点英文只高亮中文原文中对应的词。英文词双击仍可查词。
 */

type Mode = 'bilingual' | 'zh' | 'en';
type Lookup = { target: IeltsLookupTarget; word: string; anchor: HTMLElement };

interface Props {
  locale: DebateLocale;
  slug: string;
  segments: DebateSegment[];
  videoUrl: string;
  showTime?: boolean;
  alignment?: DebateAlignmentFile | null;
}

export default function DebateReader({ locale, slug, segments, videoUrl, showTime = true, alignment = null }: Props) {
  const copy = debateCopy(locale);
  const [mode, setMode] = useState<Mode>('bilingual');
  const [lookup, setLookup] = useState<Lookup | null>(null);
  const [selection, setSelection] = useState<AlignedSelection | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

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
    setSelection(null);
    setMode(next);
  }

  function showNoAlignment(word: string) {
    setNotice(`“${word}”暂无可靠的逐词对应`);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2200);
  }

  function chooseWord(anchor: HTMLElement, word: string, segmentIndex: number, wordIndex: number) {
    setLookup({
      target: { kind: 'debate', slug, segmentIndex, wordIndex },
      word: normalizeLookupWord(word),
      anchor,
    });
  }

  const sideClass = (side: 'zh' | 'en', isPrimary: boolean) => {
    if (side === 'zh') return isPrimary ? 't-body text-white/90' : 't-body text-white/85';
    return isPrimary ? 't-body text-white/85' : 't-body text-white/70';
  };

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
        {segments.map((segment, index) => {
          const paragraph = alignment?.p[index] ?? null;
          return (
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
                    <div className={`whitespace-pre-line ${sideClass(primary, true)}`} data-align-scope>
                      <AlignedText
                        side={primary}
                        text={primary === 'zh' ? segment.zh : segment.en}
                        paragraph={paragraph}
                        paragraphIndex={index}
                        selection={mode === 'bilingual' ? selection : null}
                        onSelect={setSelection}
                        onWordLookup={primary === 'en' ? (word, anchor, wordIndex) => chooseWord(anchor, word, index, wordIndex) : undefined}
                        onNoAlignment={showNoAlignment}
                        lang={primary === 'zh' ? 'zh-Hans' : 'en'}
                      />
                    </div>
                  )}
                  {showSecondary && (
                    <div
                      className={`whitespace-pre-line ${sideClass(secondary, false)} ${
                        mode === 'bilingual' ? 'border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0' : ''
                      }`}
                      data-align-scope
                    >
                      <AlignedText
                        side={secondary}
                        text={secondary === 'zh' ? segment.zh : segment.en}
                        paragraph={paragraph}
                        paragraphIndex={index}
                        selection={mode === 'bilingual' ? selection : null}
                        onSelect={setSelection}
                        onWordLookup={secondary === 'en' ? (word, anchor, wordIndex) => chooseWord(anchor, word, index, wordIndex) : undefined}
                        onNoAlignment={showNoAlignment}
                        lang={secondary === 'zh' ? 'zh-Hans' : 'en'}
                      />
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {notice && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-[#15151c]/95 px-4 py-2 text-xs text-white/75 shadow-lg">
          {notice}
        </div>
      )}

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
