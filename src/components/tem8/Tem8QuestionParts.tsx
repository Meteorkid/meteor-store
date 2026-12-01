'use client';

import type { ReactNode } from 'react';
import type { Tem8Locale, Tem8Mcq, Tem8ScriptLine } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';

type McqProps = {
  questions: Tem8Mcq[];
  answers: Record<string, string>;
  onChange(next: Record<string, string>): void;
  graded: boolean;
  results: Record<number, boolean> | null;
  locale: Tem8Locale;
  disabled?: boolean;
};

function optionTone(state: 'idle' | 'selected' | 'correct' | 'wrong'): string {
  if (state === 'correct') return 'border-emerald-400/60 bg-emerald-400/10';
  if (state === 'wrong') return 'border-rose-400/60 bg-rose-400/10';
  if (state === 'selected') return 'border-violet-300/60 bg-violet-400/15';
  return 'border-white/15 bg-white/[0.03] hover:border-white/35';
}

/** 单选题：选项整行可点，交卷后正确项变绿、误选项变红。 */
export function Tem8McqList({ questions, answers, onChange, graded, results, locale, disabled = false }: McqProps) {
  const copy = tem8Text[locale];
  return (
    <div className="space-y-4">
      {questions.map(question => {
        const chosen = answers[String(question.number)] ?? '';
        const correct = results?.[question.number];
        return (
          <fieldset key={question.number} disabled={disabled} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
            <legend className="mb-3 text-[15px] font-medium leading-7 text-white/90">
              <span className="mr-2 inline-flex min-w-6 justify-center rounded bg-white/10 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-white/70">
                {question.number}
              </span>
              {question.stem}
            </legend>
            <div className="space-y-1.5">
              {question.options.map(option => {
                const isChosen = chosen === option.key;
                const state: 'idle' | 'selected' | 'correct' | 'wrong' = graded
                  ? option.key === question.answer
                    ? 'correct'
                    : isChosen
                      ? 'wrong'
                      : 'idle'
                  : isChosen
                    ? 'selected'
                    : 'idle';
                return (
                  <label
                    key={option.key}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-[14px] leading-6 transition-colors ${optionTone(state)}`}
                  >
                    <input
                      type="radio"
                      name={`tem8-q-${question.number}`}
                      value={option.key}
                      checked={isChosen}
                      onChange={() => onChange({ ...answers, [String(question.number)]: option.key })}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                        state === 'selected'
                          ? 'border-violet-200 text-violet-100'
                          : state === 'correct'
                            ? 'border-emerald-300 text-emerald-100'
                            : state === 'wrong'
                              ? 'border-rose-300 text-rose-100'
                              : 'border-white/30 text-white/60'
                      }`}
                    >
                      {option.key}
                    </span>
                    <span className="min-w-0">{option.text}</span>
                  </label>
                );
              })}
            </div>
            {graded && (
              <div className="mt-3 space-y-1.5">
                {!correct && (
                  <p className="text-xs text-emerald-200">
                    {copy.correctAnswer}: <span className="font-semibold">{question.answer}</span>
                  </p>
                )}
                <details className="text-xs text-white/55">
                  <summary className="cursor-pointer select-none text-white/40 hover:text-white/65">{copy.explanation}</summary>
                  <p className="mt-1.5 leading-5 text-white/60">{question.explanation[locale]}</p>
                </details>
              </div>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}

/** 交卷后展开的听力原文。 */
export function Tem8Transcript({ lines, locale }: { lines: Tem8ScriptLine[]; locale: Tem8Locale }) {
  const copy = tem8Text[locale];
  return (
    <details className="group mt-4 rounded-2xl border border-white/10 bg-black/25 p-4">
      <summary className="cursor-pointer select-none text-sm font-semibold text-white/70 hover:text-white">
        <span className="group-open:hidden">{copy.showScript}</span>
        <span className="hidden group-open:inline">{copy.hideScript}</span>
      </summary>
      <div className="mt-3 space-y-2.5">
        {lines.map((line, index) => (
          <p key={index} className="text-[14px] leading-7 text-white/75">
            {line.speaker && <span className="mr-2 font-semibold text-violet-200">{line.speaker}:</span>}
            {line.text}
          </p>
        ))}
      </div>
    </details>
  );
}

export function Tem8PartHeading({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 className="t-title-3 text-white">{children}</h2>
      {aside}
    </div>
  );
}

export function Tem8Instruction({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-[13px] leading-6 text-white/55">{children}</p>;
}
