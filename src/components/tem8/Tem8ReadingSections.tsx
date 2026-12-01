'use client';

import type { Tem8AnswerMap, Tem8Locale, Tem8ReadingB, Tem8ReadingPassage, Tem8ShortAnswer } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';
import { Tem8Instruction, Tem8McqList, Tem8PartHeading } from './Tem8QuestionParts';

type CommonProps = {
  answers: Tem8AnswerMap;
  onChange(next: Tem8AnswerMap): void;
  graded: boolean;
  results: Record<number, boolean> | null;
  locale: Tem8Locale;
  disabled?: boolean;
};

function wordCount(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function ShortAnswerField({ question, value, onChange, graded, correct, disabled, locale }: {
  question: Tem8ShortAnswer;
  value: string;
  onChange(value: string): void;
  graded: boolean;
  correct?: boolean;
  disabled: boolean;
  locale: Tem8Locale;
}) {
  const copy = tem8Text[locale];
  const count = wordCount(value);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <label className="block">
        <span className="text-[14px] font-medium leading-6 text-white/85">
          <span className="mr-2 inline-flex min-w-6 justify-center rounded bg-white/10 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-white/70">
            {question.number}
          </span>
          {question.question}
        </span>
        <input
          type="text"
          value={value}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          onChange={event => onChange(event.target.value)}
          aria-label={`Question ${question.number}`}
          className={`mt-2 min-h-11 w-full rounded-lg border px-3 py-2 text-[14px] leading-6 text-white outline-none transition-colors ${
            graded
              ? correct
                ? 'border-emerald-400/60 bg-emerald-400/10'
                : 'border-rose-400/60 bg-rose-400/10'
              : 'border-white/20 bg-black/35 focus:border-violet-300/70'
          }`}
        />
      </label>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="text-white/35">≤ {question.maxWords} words</span>
        <span className={count > question.maxWords ? 'text-amber-200' : 'text-white/35'}>{count} words</span>
      </div>
      {graded && (
        <div className="mt-2 space-y-1.5">
          <p className="text-xs text-emerald-200">
            {copy.correctAnswer}: {question.answers[0]}
          </p>
          <details className="text-xs text-white/55">
            <summary className="cursor-pointer select-none text-white/40 hover:text-white/65">{copy.explanation}</summary>
            <p className="mt-1.5 leading-5 text-white/60">{question.explanation[locale]}</p>
          </details>
        </div>
      )}
    </div>
  );
}

/** 阅读 Section A：三篇文章 + 14 道单选。 */
export function Tem8ReadingAView({ passages, answers, onChange, graded, results, locale, disabled = false }: CommonProps & { passages: Tem8ReadingPassage[] }) {
  const copy = tem8Text[locale];
  return (
    <section aria-labelledby="tem8-reading-a">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">26–39 · {copy.points(14)}</span>}>
        <span id="tem8-reading-a">{copy.partHeadings.readingA}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.readingAPrompt}</Tem8Instruction>

      <div className="space-y-8">
        {passages.map((passage, index) => (
          <article key={passage.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
            <header className="border-b border-white/10 pb-3">
              <p className="t-eyebrow text-violet-300/80">Passage {index + 1}</p>
              <h3 className="mt-1 t-title-3 text-white">{passage.title}</h3>
              <p className="mt-1 text-xs text-white/40">{passage.genre[locale]}</p>
            </header>
            <div className="mt-4 space-y-4">
              {passage.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="text-[15px] leading-8 text-white/80">{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 border-t border-white/10 pt-5">
              <Tem8McqList
                questions={passage.questions}
                answers={answers}
                onChange={onChange}
                graded={graded}
                results={results}
                locale={locale}
                disabled={disabled}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 阅读 Section B：一篇文章 + 8 道简答。 */
export function Tem8ReadingBView({ section, answers, onChange, graded, results, locale, disabled = false }: CommonProps & { section: Tem8ReadingB }) {
  const copy = tem8Text[locale];
  return (
    <section aria-labelledby="tem8-reading-b">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">40–47 · {copy.points(16)}</span>}>
        <span id="tem8-reading-b">{copy.partHeadings.readingB}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.readingBPrompt} {section.instruction[locale]}</Tem8Instruction>

      <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
        <h3 className="t-title-3 text-white">{section.title}</h3>
        <div className="mt-4 space-y-4">
          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-[15px] leading-8 text-white/80">{paragraph}</p>
          ))}
        </div>
      </article>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {section.questions.map(question => (
          <ShortAnswerField
            key={question.number}
            question={question}
            value={answers[String(question.number)] ?? ''}
            onChange={value => onChange({ ...answers, [String(question.number)]: value })}
            graded={graded}
            correct={results?.[question.number]}
            disabled={disabled}
            locale={locale}
          />
        ))}
      </div>
    </section>
  );
}
