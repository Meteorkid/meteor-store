'use client';

import type { Tem8AnswerMap, Tem8Blank, Tem8ListeningA, Tem8ListeningB, Tem8Locale } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';
import { Tem8Instruction, Tem8McqList, Tem8PartHeading, Tem8Transcript } from './Tem8QuestionParts';
import Tem8SpeechPlayer from './Tem8SpeechPlayer';

type Props = {
  sectionA: Tem8ListeningA;
  sectionB: Tem8ListeningB;
  answers: Tem8AnswerMap;
  onChange(next: Tem8AnswerMap): void;
  graded: boolean;
  results: Record<number, boolean> | null;
  locale: Tem8Locale;
  disabled?: boolean;
  active: 'listeningA' | 'listeningB';
};

function blankTone(graded: boolean, correct: boolean | undefined): string {
  if (!graded) return 'border-white/25 bg-black/40 focus:border-violet-300/70';
  return correct ? 'border-emerald-400/60 bg-emerald-400/10' : 'border-rose-400/60 bg-rose-400/10';
}

function BlankField({ blank, value, onChange, graded, correct, disabled, locale }: {
  blank: Tem8Blank;
  value: string;
  onChange(value: string): void;
  graded: boolean;
  correct?: boolean;
  disabled: boolean;
  locale: Tem8Locale;
}) {
  const copy = tem8Text[locale];
  const width = Math.min(26, Math.max(9, Math.max(value.length, blank.answers[0].length) + 2));
  return (
    <span className="inline-flex items-baseline gap-1 align-baseline">
      <span aria-hidden="true" className="text-[11px] font-semibold tabular-nums text-violet-200/70">{blank.number}</span>
      <input
        type="text"
        value={value}
        disabled={disabled}
        autoComplete="off"
        spellCheck={false}
        aria-label={copy.blankLabel(blank.number)}
        onChange={event => onChange(event.target.value)}
        style={{ width: `${width}ch` }}
        className={`min-h-9 max-w-full rounded-md border px-2 py-1 text-base leading-6 text-white outline-none transition-colors ${blankTone(graded, correct)}`}
      />
      {graded && !correct && <span className="text-[11px] font-semibold text-emerald-200">→ {blank.answers[0]}</span>}
    </span>
  );
}

/** 听力 Section A：讲座填空。 */
export function Tem8ListeningAView({ sectionA, answers, onChange, graded, results, locale, disabled = false }: Omit<Props, 'sectionB' | 'active'>) {
  const copy = tem8Text[locale];
  const blankByNumber = new Map(sectionA.blanks.map(blank => [blank.number, blank] as const));

  return (
    <section aria-labelledby="tem8-listening-a">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">1–15 · {copy.points(15)}</span>}>
        <span id="tem8-listening-a">{copy.partHeadings.listeningA}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.listeningAPrompt} {sectionA.instruction[locale]}</Tem8Instruction>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-violet-400/15 px-3 py-1 text-xs font-semibold text-violet-100">{sectionA.title}</span>
        <span className="text-xs text-white/40">{copy.words(sectionA.wordCount)}</span>
      </div>

      <Tem8SpeechPlayer lines={sectionA.script} locale={locale} audioUrl={sectionA.audioUrl} />

      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
        <p className="mb-4 border-b border-white/10 pb-2 text-center text-sm font-semibold tracking-wide text-white/80">
          {sectionA.noteTitle}
        </p>
        <div className="space-y-1">
          {sectionA.rows.map((row, rowIndex) => {
            const heading = row.cells.length === 0;
            const padding = row.depth ? 'pl-4 sm:pl-7' : '';
            if (heading) {
              return (
                <p key={rowIndex} className={`pt-3 text-[13px] font-semibold uppercase tracking-wide text-violet-200/80 ${padding}`}>
                  {row.lead}
                </p>
              );
            }
            return (
              <div key={rowIndex} className={`grid gap-x-4 gap-y-1 py-0.5 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:items-baseline ${padding}`}>
                <span className="text-[14px] leading-7 text-white/70">{row.lead}</span>
                <p className="text-[15px] leading-8 text-white/85">
                  {row.cells.map((cell, cellIndex) => {
                    if (typeof cell === 'string') return <span key={cellIndex}>{cell}</span>;
                    const blank = blankByNumber.get(cell.blank);
                    if (!blank) return null;
                    const value = answers[String(blank.number)] ?? '';
                    return (
                      <BlankField
                        key={cellIndex}
                        blank={blank}
                        value={value}
                        graded={graded}
                        correct={results?.[blank.number]}
                        disabled={disabled}
                        locale={locale}
                        onChange={next => onChange({ ...answers, [String(blank.number)]: next })}
                      />
                    );
                  })}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {graded && (
        <details className="mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
          <summary className="cursor-pointer select-none text-sm font-semibold text-white/70 hover:text-white">
            {copy.explanation} · 1–15
          </summary>
          <ol className="mt-3 space-y-2">
            {sectionA.blanks.map(blank => (
              <li key={blank.number} className="text-[13px] leading-6 text-white/65">
                <span className="mr-2 font-semibold tabular-nums text-violet-200">{blank.number}.</span>
                <span className="font-semibold text-emerald-200">{blank.answers[0]}</span>
                <span className="mx-1.5 text-white/30">·</span>
                {blank.explanation[locale]}
              </li>
            ))}
          </ol>
        </details>
      )}

      {graded && <Tem8Transcript lines={sectionA.script} locale={locale} />}
      {!graded && <p className="mt-4 text-xs text-white/35">{copy.scriptLocked}</p>}
    </section>
  );
}

/** 听力 Section B：会话选择。 */
export function Tem8ListeningBView({ sectionB, answers, onChange, graded, results, locale, disabled = false }: Omit<Props, 'sectionA' | 'active'>) {
  const copy = tem8Text[locale];
  return (
    <section aria-labelledby="tem8-listening-b">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">16–25 · {copy.points(10)}</span>}>
        <span id="tem8-listening-b">{copy.partHeadings.listeningB}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.listeningBPrompt} {sectionB.instruction[locale]}</Tem8Instruction>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-violet-400/15 px-3 py-1 text-xs font-semibold text-violet-100">{sectionB.title}</span>
        <span className="text-xs text-white/40">{copy.words(sectionB.wordCount)}</span>
      </div>

      <Tem8SpeechPlayer lines={sectionB.script} locale={locale} audioUrl={sectionB.audioUrl} />

      <div className="mt-5">
        <Tem8McqList
          questions={sectionB.questions}
          answers={answers}
          onChange={onChange}
          graded={graded}
          results={results}
          locale={locale}
          disabled={disabled}
        />
      </div>

      {graded && <Tem8Transcript lines={sectionB.script} locale={locale} />}
      {!graded && <p className="mt-4 text-xs text-white/35">{copy.scriptLocked}</p>}
    </section>
  );
}
