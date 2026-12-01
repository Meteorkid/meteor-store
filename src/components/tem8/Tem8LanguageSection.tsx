'use client';

import type { Tem8AnswerMap, Tem8LanguageUsage, Tem8Locale } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';
import { Tem8Instruction, Tem8PartHeading } from './Tem8QuestionParts';

type Props = {
  section: Tem8LanguageUsage;
  answers: Tem8AnswerMap;
  onChange(next: Tem8AnswerMap): void;
  graded: boolean;
  results: Record<number, boolean> | null;
  locale: Tem8Locale;
  disabled?: boolean;
};

const FIX_LABEL = {
  replace: { zh: '替换', en: 'Change' },
  insert: { zh: '增加', en: 'Add' },
  delete: { zh: '删去', en: 'Delete' },
} as const;

export default function Tem8LanguageSection({ section, answers, onChange, graded, results, locale, disabled = false }: Props) {
  const copy = tem8Text[locale];
  return (
    <section aria-labelledby="tem8-language">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">48–57 · {copy.points(10)}</span>}>
        <span id="tem8-language">{copy.partHeadings.languageUsage}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.languagePrompt} {section.instruction[locale]}</Tem8Instruction>

      <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
        <h3 className="t-title-3 text-white">{section.title}</h3>
        <p className="mt-3 text-[15px] leading-8 text-white/75">{section.intro}</p>

        <ol className="mt-4 divide-y divide-white/[0.07]">
          {section.lines.map(line => {
            const value = answers[String(line.number)] ?? '';
            const correct = results?.[line.number];
            return (
              <li key={line.number} className="grid gap-2 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_13rem] sm:items-start sm:gap-3">
                <span className="pt-1.5 text-xs font-semibold tabular-nums text-violet-200/80">{line.number}</span>
                <p className="text-[15px] leading-8 text-white/85">{line.text}</p>
                <div>
                  <label className="block">
                    <span className="sr-only">{copy.blankLabel(line.number)}</span>
                    <input
                      type="text"
                      value={value}
                      disabled={disabled}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={event => onChange({ ...answers, [String(line.number)]: event.target.value })}
                      placeholder={FIX_LABEL[line.fix][locale]}
                      className={`min-h-10 w-full rounded-lg border px-3 py-1.5 text-[14px] text-white outline-none transition-colors placeholder:text-white/25 ${
                        graded
                          ? correct
                            ? 'border-emerald-400/60 bg-emerald-400/10'
                            : 'border-rose-400/60 bg-rose-400/10'
                          : 'border-white/20 bg-black/35 focus:border-violet-300/70'
                      }`}
                    />
                  </label>
                  {graded && (
                    <div className="mt-1 text-[11px] leading-5">
                      {!correct && <p className="text-emerald-200">{copy.correctAnswer}: {line.answers[0]}</p>}
                      <details className="text-white/50">
                        <summary className="cursor-pointer select-none hover:text-white/75">{copy.explanation}</summary>
                        <p className="mt-1 text-white/60">{line.explanation[locale]}</p>
                      </details>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {section.closing && <p className="mt-4 border-t border-white/10 pt-4 text-[15px] leading-8 text-white/75">{section.closing}</p>}
      </article>
    </section>
  );
}
