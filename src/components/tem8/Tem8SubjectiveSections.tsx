'use client';

import type { Tem8Locale, Tem8Translation, Tem8Writing } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';
import { Tem8Instruction, Tem8PartHeading } from './Tem8QuestionParts';

type TranslationProps = {
  section: Tem8Translation;
  value: string;
  onChange(value: string): void;
  graded: boolean;
  locale: Tem8Locale;
  disabled?: boolean;
};

type WritingProps = {
  section: Tem8Writing;
  value: string;
  onChange(value: string): void;
  graded: boolean;
  locale: Tem8Locale;
  disabled?: boolean;
};

function countWords(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

export function Tem8TranslationSection({ section, value, onChange, graded, locale, disabled = false }: TranslationProps) {
  const copy = tem8Text[locale];
  const characters = Array.from(value).length;
  return (
    <section aria-labelledby="tem8-translation">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">58 · {copy.points(15)}</span>}>
        <span id="tem8-translation">{copy.partHeadings.translation}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.translationPrompt} {section.instruction[locale]}</Tem8Instruction>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
        <p className="t-eyebrow text-violet-300/80">Chinese passage</p>
        <p className="mt-2 text-[16px] leading-8 text-white/85">{section.source}</p>
      </div>

      <label className="mt-5 block">
        <span className="mb-1.5 flex items-center justify-between gap-3 text-xs text-white/45">
          <span>{copy.yourAnswer}</span>
          <span className="tabular-nums">{copy.charCount(characters)}</span>
        </span>
        <textarea
          value={value}
          disabled={disabled}
          onChange={event => onChange(event.target.value)}
          rows={9}
          spellCheck={false}
          placeholder="Write your translation here…"
          className="w-full resize-y rounded-2xl border border-white/20 bg-black/35 px-4 py-3 text-[15px] leading-7 text-white outline-none transition-colors placeholder:text-white/25 focus:border-violet-300/70"
        />
      </label>

      {graded && (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-emerald-300/25 bg-emerald-400/[0.06] p-4 sm:p-5">
            <p className="text-xs font-semibold tracking-wide text-emerald-200">{copy.referenceTranslation}</p>
            <p className="mt-2 text-[15px] leading-8 text-white/85">{section.reference}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs font-semibold tracking-wide text-white/50">{copy.translationNotes}</p>
            <ul className="mt-2 space-y-2">
              {section.notes.map((note, index) => (
                <li key={index} className="text-[13px] leading-6 text-white/65">
                  <span className="mr-2 font-semibold text-violet-200">{index + 1}.</span>
                  {note[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

export function Tem8WritingSection({ section, value, onChange, graded, locale, disabled = false }: WritingProps) {
  const copy = tem8Text[locale];
  const words = countWords(value);
  return (
    <section aria-labelledby="tem8-writing">
      <Tem8PartHeading aside={<span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">59 · {copy.points(20)}</span>}>
        <span id="tem8-writing">{copy.partHeadings.writing}</span>
      </Tem8PartHeading>
      <Tem8Instruction>{copy.writingPrompt} {section.instruction[locale]}</Tem8Instruction>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
        <p className="t-eyebrow text-violet-300/80">Topic</p>
        <p className="mt-2 whitespace-pre-line text-[15px] leading-8 text-white/85">{section.prompt}</p>
      </div>

      <label className="mt-5 block">
        <span className="mb-1.5 flex items-center justify-between gap-3 text-xs">
          <span className="text-white/45">{copy.yourAnswer}</span>
          <span className={words < section.minWords ? 'tabular-nums text-amber-200' : 'tabular-nums text-emerald-200'}>
            {copy.wordCount(words, section.minWords)}
          </span>
        </span>
        <textarea
          value={value}
          disabled={disabled}
          onChange={event => onChange(event.target.value)}
          rows={15}
          spellCheck={false}
          placeholder="Write your essay here…"
          className="w-full resize-y rounded-2xl border border-white/20 bg-black/35 px-4 py-3 text-[15px] leading-7 text-white outline-none transition-colors placeholder:text-white/25 focus:border-violet-300/70"
        />
      </label>

      {graded && (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-emerald-300/25 bg-emerald-400/[0.06] p-4 sm:p-5">
            <p className="text-xs font-semibold tracking-wide text-emerald-200">{copy.sampleEssay}</p>
            <div className="mt-2 space-y-3">
              {section.sample.split(/\n+/).map((paragraph, index) => (
                <p key={index} className="text-[15px] leading-8 text-white/85">{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold tracking-wide text-white/50">{copy.outline}</p>
              <ol className="mt-2 space-y-2">
                {section.outline.map((item, index) => (
                  <li key={index} className="text-[13px] leading-6 text-white/65">
                    <span className="mr-2 font-semibold text-violet-200">{index + 1}.</span>
                    {item[locale]}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold tracking-wide text-white/50">{copy.bandGuide}</p>
              <dl className="mt-2 space-y-2.5">
                {section.bandGuide.map(band => (
                  <div key={band.score}>
                    <dt className="text-xs font-semibold tabular-nums text-violet-200">{band.score}</dt>
                    <dd className="text-[13px] leading-6 text-white/65">{band.description[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
