'use client';

import { useEffect, useRef, useState } from 'react';
import type { ClassicStage } from '@/lib/debate-classics/types';
import type { DebateAlignmentFile } from '@/lib/debate-transcripts/alignment';
import AlignedText, { type AlignedSelection } from '@/components/debate-common/AlignedText';
import { classicCopy, type ClassicLocale } from './classic-text';

/**
 * 完整全场的双语阅读器。
 *
 * 与单篇发言的 DebateReader 不同：这里以 stage 为章节、以 turn 为回合，
 * 质询和自由辩论必须保留「谁问谁答」的交替，不能把整场压成一篇长文。
 * 经典赛制与新国辩/奇葩说全场共用这一套读法，只传入各自的 stages。
 * 双语模式下逐词对照：点中文高亮英文译词，点英文高亮中文原词。
 */

type Mode = 'bilingual' | 'zh' | 'en';

interface Props {
  locale: ClassicLocale;
  stages: ClassicStage[];
  alignment?: DebateAlignmentFile | null;
}

export default function ClassicDebateReader({ locale, stages, alignment = null }: Props) {
  const copy = classicCopy(locale);
  const [mode, setMode] = useState<Mode>('bilingual');
  const [selection, setSelection] = useState<AlignedSelection | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

  const primary: 'zh' | 'en' = locale === 'en' ? 'en' : 'zh';
  const secondary: 'zh' | 'en' = primary === 'zh' ? 'en' : 'zh';
  const contentLocale: ClassicLocale = mode === 'bilingual' ? locale : mode;
  const showPrimary = mode === 'bilingual' || mode === primary;
  const showSecondary = mode === 'bilingual' || mode === secondary;

  const stageStart: number[] = [];
  let paragraphCount = 0;
  for (const stage of stages) {
    stageStart.push(paragraphCount);
    paragraphCount += stage.turns.length;
  }

  const buttonClass = (active: boolean) =>
    `min-h-11 rounded-full border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
      active ? 'border-violet-400/60 bg-violet-400/15 text-white' : 'border-white/12 text-white/60 hover:text-white/85'
    }`;

  function changeMode(next: Mode) {
    setSelection(null);
    setMode(next);
  }

  function showNoAlignment(word: string) {
    setNotice(`“${word}”暂无可靠的逐词对应`);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2200);
  }

  const sideLabel = (side: 'aff' | 'neg' | 'host') =>
    side === 'aff' ? copy.turnAff : side === 'neg' ? copy.turnNeg : copy.turnHost;
  const sideClass = (side: 'aff' | 'neg' | 'host') =>
    side === 'aff'
      ? 'border-violet-400/30 bg-violet-400/10 text-violet-200'
      : side === 'neg'
        ? 'border-amber-400/30 bg-amber-400/10 text-amber-200'
        : 'border-white/15 bg-white/5 text-white/60';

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

      <div className="mt-6 grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="t-eyebrow text-white/45">{copy.stageNav}</p>
          <nav aria-label={copy.stageNav} className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {stages.map((stage, index) => (
              <a
                key={stage.id}
                href={`#stage-${stage.id}`}
                className="min-h-11 shrink-0 rounded-xl border border-white/10 px-3 py-2 t-footnote text-white/60 transition-colors hover:border-violet-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 lg:shrink"
              >
                <span className="mr-2 tabular-nums text-white/35">{String(index + 1).padStart(2, '0')}</span>
                {stage.label[contentLocale]}
              </a>
            ))}
          </nav>
        </aside>

        <div>
          {stages.map((stage, stageIndex) => (
            <section
              key={stage.id}
              id={`stage-${stage.id}`}
              className="scroll-mt-24 border-b border-white/10 py-8 first:pt-0 last:border-b-0"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 text-[11px] text-violet-200">
                  {String(stageIndex + 1).padStart(2, '0')}
                </span>
                <span className="t-footnote text-white/65">{stage.label[contentLocale]}</span>
                <span className="t-footnote text-white/40">·</span>
                <span className="t-footnote tabular-nums text-white/45">{stage.duration}</span>
              </div>

              <h2 className="mt-2 t-title-3 text-white">{stage.title[contentLocale]}</h2>

              <ol className="mt-5 space-y-5">
                {stage.turns.map((turn, turnIndex) => {
                  const paragraphIndex = stageStart[stageIndex] + turnIndex;
                  const paragraph = alignment?.p[paragraphIndex] ?? null;
                  return (
                    <li key={`${stage.id}-${turnIndex}`} className="grid gap-2 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-4">
                      <span className={`h-fit w-fit rounded-full border px-2.5 py-1 text-[11px] ${sideClass(turn.side)}`}>
                        {sideLabel(turn.side)}
                      </span>
                      <div className={`min-w-0 ${mode === 'bilingual' ? 'grid gap-3 lg:grid-cols-2 lg:gap-7' : ''}`}>
                        {showPrimary && (
                          <div className={`whitespace-pre-line t-body ${primary === 'zh' ? 'text-white/90' : 'text-white/85'}`} data-align-scope>
                            <AlignedText
                              side={primary}
                              text={turn[primary]}
                              paragraph={paragraph}
                              paragraphIndex={paragraphIndex}
                              selection={mode === 'bilingual' ? selection : null}
                              onSelect={setSelection}
                              onNoAlignment={showNoAlignment}
                              lang={primary === 'zh' ? 'zh-Hans' : 'en'}
                            />
                          </div>
                        )}
                        {showSecondary && (
                          <div
                            className={`whitespace-pre-line t-body text-white/65 ${
                              mode === 'bilingual' ? 'border-t border-white/10 pt-3 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0' : ''
                            }`}
                            data-align-scope
                          >
                            <AlignedText
                              side={secondary}
                              text={turn[secondary]}
                              paragraph={paragraph}
                              paragraphIndex={paragraphIndex}
                              selection={mode === 'bilingual' ? selection : null}
                              onSelect={setSelection}
                              onNoAlignment={showNoAlignment}
                              lang={secondary === 'zh' ? 'zh-Hans' : 'en'}
                            />
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>

      {notice && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-[#15151c]/95 px-4 py-2 text-xs text-white/75 shadow-lg">
          {notice}
        </div>
      )}
    </div>
  );
}
