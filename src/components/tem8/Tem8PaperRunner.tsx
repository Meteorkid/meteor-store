'use client';

import { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from '@/i18n/navigation';
import type { Tem8AnswerMap, Tem8Locale, Tem8Paper } from '@/lib/tem8/types';
import { countAnsweredTem8, formatTem8Clock, gradeTem8Paper, TEM8_PART_META } from '@/lib/tem8/scoring';
import { tem8PaperStats } from '@/lib/tem8/stats';
import { createTem8ExamStore, type Tem8SelfScores } from '@/lib/tem8/exam-store';
import { tem8Text } from './tem8-text';
import { Tem8ListeningAView, Tem8ListeningBView } from './Tem8ListeningSections';
import { Tem8ReadingAView, Tem8ReadingBView } from './Tem8ReadingSections';
import Tem8LanguageSection from './Tem8LanguageSection';
import { Tem8TranslationSection, Tem8WritingSection } from './Tem8SubjectiveSections';

type PartTab = 'listeningA' | 'listeningB' | 'readingA' | 'readingB' | 'languageUsage' | 'translation' | 'writing';

const PART_ORDER: PartTab[] = ['listeningA', 'listeningB', 'readingA', 'readingB', 'languageUsage', 'translation', 'writing'];

export default function Tem8PaperRunner({ paper, locale }: { paper: Tem8Paper; locale: Tem8Locale }) {
  const copy = tem8Text[locale];
  const stats = tem8PaperStats(paper);
  const storageKey = `tem8:${paper.slug}:v1`;

  const [store] = useState(() => createTem8ExamStore(storageKey, paper.durationMinutes));
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const { answers, translation, writing, submitted, running, remaining, selfScores } = state;

  const [activePart, setActivePart] = useState<PartTab>('listeningA');
  const summaryRef = useRef<HTMLDivElement | null>(null);

  const grade = useMemo(() => (submitted ? gradeTem8Paper(paper, answers) : null), [submitted, answers, paper]);
  const progress = useMemo(() => countAnsweredTem8(paper, answers), [paper, answers]);
  const hasSelfScore = selfScores.translation !== null && selfScores.writing !== null;
  const total = grade ? grade.objectiveScore + (selfScores.translation ?? 0) + (selfScores.writing ?? 0) : 0;
  const timeUp = submitted && remaining === 0;

  function updateAnswers(next: Tem8AnswerMap) {
    store.patch({ answers: next });
  }

  function updateSelfScores(next: Tem8SelfScores) {
    store.patch({ selfScores: next });
  }

  function submit() {
    if (submitted) return;
    if (!window.confirm(copy.submitConfirm)) return;
    store.submit();
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  function reset() {
    if (!window.confirm(copy.resetConfirm)) return;
    store.reset();
    setActivePart('listeningA');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goPart(part: PartTab) {
    setActivePart(part);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const timeTone = remaining <= 300 ? 'text-rose-200' : remaining <= 600 ? 'text-amber-200' : 'text-white';
  const activeIndex = PART_ORDER.indexOf(activePart);

  function bandLabel(value: number): string {
    if (locale === 'zh') {
      if (value >= 80) return '优秀';
      if (value >= 70) return '良好';
      if (value >= 60) return '合格';
      return '未达合格线';
    }
    if (value >= 80) return 'Distinction';
    if (value >= 70) return 'Merit';
    if (value >= 60) return 'Pass';
    return 'Below pass';
  }

  return (
    <article className="mx-auto max-w-6xl">
      <Link href="/study/tem8" className="t-footnote text-white/55 transition-colors hover:text-white">{copy.backToLibrary}</Link>

      <header className="mt-5 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-violet-300/30 bg-violet-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-100">{copy.paperBadge}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/60">{copy.objectiveBadge}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/60">{copy.paperMeta(paper.year, paper.code)}</span>
        </div>
        <h1 className="mt-3 t-title-1 text-white">{paper.title[locale]}</h1>
        {locale === 'zh' && <p lang="en" className="mt-1.5 text-base font-medium text-white/50">{paper.title.en}</p>}
        <p className="mt-2 max-w-3xl t-body text-white/60">{paper.description[locale]}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/45">
          <span>{copy.minutes(paper.durationMinutes)}</span>
          <span>{copy.questions(stats.questions)}</span>
          <span>{copy.words(stats.totalWords)}</span>
          <span>{copy.savedLocally}</span>
        </div>
      </header>

      {timeUp && (
        <p role="status" className="mt-4 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2.5 text-sm text-amber-100">
          {copy.timeUp}
        </p>
      )}

      <div ref={summaryRef} className="mt-4 scroll-mt-24">
        {submitted && grade ? (
          <section aria-labelledby="tem8-score" className="rounded-2xl border border-violet-300/25 bg-violet-400/[0.07] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="tem8-score" className="t-title-3 text-white">{copy.objectiveScore}</h2>
              <p className="text-3xl font-semibold tabular-nums text-white">
                {grade.objectiveScore}<span className="ml-1 text-base font-normal text-white/45">/ {grade.objectiveMax}</span>
              </p>
            </div>
            <p className="mt-1 text-xs text-white/45">{copy.objectiveHint}</p>

            <dl className="mt-4 grid gap-2 sm:grid-cols-2">
              {TEM8_PART_META.map(meta => {
                const part = grade.parts.find(item => item.key === meta.key)!;
                return (
                  <div key={meta.key} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-xs text-white/60">{meta.label[locale]} <span className="text-white/30">{meta.range}</span></dt>
                      <dd className="shrink-0 text-sm font-semibold tabular-nums text-white">{part.score} / {part.maxScore}</dd>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-violet-300" style={{ width: `${(part.score / part.maxScore) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
              <label className="text-xs text-white/55">
                {copy.translationScore}
                <select
                  value={selfScores.translation ?? ''}
                  onChange={event => updateSelfScores({
                    ...selfScores,
                    translation: event.target.value === '' ? null : Number(event.target.value),
                  })}
                  className="mt-1 block min-h-10 w-full rounded-lg border border-white/20 bg-black/40 px-3 text-sm text-white"
                >
                  <option value="">{copy.notScored}</option>
                  {Array.from({ length: 16 }, (_, index) => (
                    <option key={index} value={index}>{index}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-white/55">
                {copy.writingScore}
                <select
                  value={selfScores.writing ?? ''}
                  onChange={event => updateSelfScores({
                    ...selfScores,
                    writing: event.target.value === '' ? null : Number(event.target.value),
                  })}
                  className="mt-1 block min-h-10 w-full rounded-lg border border-white/20 bg-black/40 px-3 text-sm text-white"
                >
                  <option value="">{copy.notScored}</option>
                  {Array.from({ length: 21 }, (_, index) => (
                    <option key={index} value={index}>{index}</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-white/40">{copy.selfHint}</p>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="text-xs text-white/50">{copy.total}</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums text-white">
                  {hasSelfScore ? total : '—'}
                  <span className="ml-1 text-base font-normal text-white/45">/ 100</span>
                  {hasSelfScore && <span className="ml-2 text-sm font-semibold text-violet-200">{bandLabel(total)}</span>}
                </p>
                <p className="mt-1 text-[11px] text-white/40">{copy.scaleNote}</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-10 items-center rounded-xl border border-white/20 px-4 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10"
              >
                {copy.reset}
              </button>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-white/40">{copy.gradingNote}</p>
          </section>
        ) : null}
      </div>

      <div className="sticky top-16 z-30 mt-4 rounded-2xl border border-white/10 bg-[#0b0a10]/95 px-3 py-2.5 shadow-lg shadow-black/30 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="min-w-[7.5rem]">
            <p className="text-[10px] uppercase tracking-wide text-white/40">{copy.timer}</p>
            <p className={`text-2xl font-semibold tabular-nums leading-tight ${submitted ? 'text-white/40' : timeTone}`}>
              {submitted ? '—' : formatTem8Clock(remaining)}
            </p>
          </div>
          <div className="hidden h-9 w-px bg-white/10 sm:block" />
          <div className="min-w-[6rem]">
            <p className="text-[10px] uppercase tracking-wide text-white/40">{copy.answered}</p>
            <p className="text-sm font-semibold tabular-nums text-white/85">{progress.answered} / {progress.total}</p>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {!submitted && (
              running ? (
                <button type="button" onClick={() => store.pause()} className="inline-flex min-h-10 items-center rounded-xl border border-white/20 px-3 text-xs font-semibold text-white/80 transition-colors hover:bg-white/10">
                  {copy.pause}
                </button>
              ) : (
                <button type="button" onClick={() => store.resume()} className="inline-flex min-h-10 items-center rounded-xl border border-white/20 px-3 text-xs font-semibold text-white/80 transition-colors hover:bg-white/10">
                  {copy.resume}
                </button>
              )
            )}
            {!submitted ? (
              <button type="button" onClick={submit} className="inline-flex min-h-10 items-center rounded-xl border border-violet-300/50 bg-violet-400/20 px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-400/30">
                {copy.submit}
              </button>
            ) : (
              <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">
                {copy.submittedLabel} · {copy.answeredCount(progress.answered, progress.total)}
              </span>
            )}
          </div>
        </div>
      </div>

      <nav aria-label="Paper parts" className="mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PART_ORDER.map(part => (
          <button
            key={part}
            type="button"
            onClick={() => goPart(part)}
            aria-current={activePart === part ? 'true' : undefined}
            className={`inline-flex min-h-10 shrink-0 items-center rounded-xl border px-3 text-xs font-semibold transition-colors ${
              activePart === part
                ? 'border-violet-300/50 bg-violet-400/20 text-white'
                : 'border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07] hover:text-white/85'
            }`}
          >
            {copy.partTabs[part]}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {activePart === 'listeningA' && (
          <Tem8ListeningAView
            sectionA={paper.listening.sectionA}
            answers={answers}
            onChange={updateAnswers}
            graded={Boolean(submitted)}
            results={grade?.results ?? null}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'listeningB' && (
          <Tem8ListeningBView
            sectionB={paper.listening.sectionB}
            answers={answers}
            onChange={updateAnswers}
            graded={Boolean(submitted)}
            results={grade?.results ?? null}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'readingA' && (
          <Tem8ReadingAView
            passages={paper.reading.sectionA}
            answers={answers}
            onChange={updateAnswers}
            graded={Boolean(submitted)}
            results={grade?.results ?? null}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'readingB' && (
          <Tem8ReadingBView
            section={paper.reading.sectionB}
            answers={answers}
            onChange={updateAnswers}
            graded={Boolean(submitted)}
            results={grade?.results ?? null}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'languageUsage' && (
          <Tem8LanguageSection
            section={paper.languageUsage}
            answers={answers}
            onChange={updateAnswers}
            graded={Boolean(submitted)}
            results={grade?.results ?? null}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'translation' && (
          <Tem8TranslationSection
            section={paper.translation}
            value={translation}
            onChange={value => store.patch({ translation: value })}
            graded={Boolean(submitted)}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
        {activePart === 'writing' && (
          <Tem8WritingSection
            section={paper.writing}
            value={writing}
            onChange={value => store.patch({ writing: value })}
            graded={Boolean(submitted)}
            locale={locale}
            disabled={Boolean(submitted)}
          />
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          disabled={activeIndex <= 0}
          onClick={() => goPart(PART_ORDER[activeIndex - 1])}
          className="inline-flex min-h-10 items-center rounded-xl border border-white/15 px-4 text-sm text-white/70 transition-colors enabled:hover:bg-white/10 disabled:opacity-30"
        >
          ← {copy.partTabs[PART_ORDER[Math.max(0, activeIndex - 1)]]}
        </button>
        <button
          type="button"
          disabled={activeIndex >= PART_ORDER.length - 1}
          onClick={() => goPart(PART_ORDER[activeIndex + 1])}
          className="inline-flex min-h-10 items-center rounded-xl border border-white/15 px-4 text-sm text-white/70 transition-colors enabled:hover:bg-white/10 disabled:opacity-30"
        >
          {copy.partTabs[PART_ORDER[Math.min(PART_ORDER.length - 1, activeIndex + 1)]]} →
        </button>
      </div>

      <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <h2 className="text-xs font-semibold tracking-wide text-white/45">{copy.provenanceTitle}</h2>
        <p className="mt-2 text-[13px] leading-6 text-white/55">{paper.provenance[locale]}</p>
      </section>
    </article>
  );
}
