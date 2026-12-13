'use client';

import { useMemo, type ReactNode } from 'react';
import {
  listeningQuestionLocations,
  type ListeningGrade, type ListeningLesson, type ListeningQuestionResult,
  type ListeningSection,
} from '@/lib/ielts-listening/types';
import { listeningText, type ListeningLocale } from './listening-text';
import { toggleMultipleAnswer } from './listening-answers';

/**
 * 答题区。四种题型共用同一套题号与答案记录：answers[题号] = 字符串。
 * 多选题把勾选的字母按勾选顺序落到该组的连续题号上，与判分口径一致。
 */

interface Props {
  lesson: Pick<ListeningLesson, 'sections' | 'part' | 'answers'>;
  answers: Record<string, string>;
  onChange(next: Record<string, string>): void;
  /** 本次计分的题号；null 表示整篇。 */
  scope: number[] | null;
  graded: boolean;
  grade: ListeningGrade | null;
  locale: ListeningLocale;
  disabled?: boolean;
}

function resultOf(grade: ListeningGrade | null, number: number): ListeningQuestionResult | undefined {
  return grade?.results.find(item => item.number === number);
}

function fieldTone(result: ListeningQuestionResult | undefined): string {
  if (!result) return 'border-white/25 bg-black/40 focus:border-violet-300/70';
  return result.correct
    ? 'border-emerald-400/60 bg-emerald-400/10'
    : 'border-rose-400/60 bg-rose-400/10';
}

function optionTone(state: 'idle' | 'selected' | 'correct' | 'wrong'): string {
  if (state === 'correct') return 'border-emerald-300/55 bg-emerald-400/[0.12]';
  if (state === 'wrong') return 'border-rose-300/55 bg-rose-400/[0.12]';
  if (state === 'selected') return 'border-violet-300/55 bg-violet-400/[0.14]';
  return 'border-white/[0.12] bg-white/[0.025] hover:border-white/30';
}

/* 选项左侧的字母徽标：选中时整枚填成实心，和右边的小勾一起给出「已选」的
 * 双通道反馈（颜色之外还有形状），色弱用户也能分辨。 */
function optionBadge(state: 'idle' | 'selected' | 'correct' | 'wrong'): string {
  if (state === 'correct') return 'border-emerald-300 bg-emerald-400 text-[#052e21]';
  if (state === 'wrong') return 'border-rose-300 bg-rose-400 text-[#3b0716]';
  if (state === 'selected') return 'border-violet-300 bg-violet-400 text-[#1b1026]';
  return 'border-white/25 text-white/55';
}


export default function ListeningQuestions({ lesson, answers, onChange, scope, graded, grade, locale, disabled = false }: Props) {
  const copy = listeningText[locale].practice;
  const locations = useMemo(() => listeningQuestionLocations(lesson), [lesson]);
  const sectionNumbers = useMemo(() => {
    const map = new Map<number, number[]>();
    locations.forEach(location => {
      const bucket = map.get(location.sectionIndex) ?? [];
      bucket.push(location.number);
      map.set(location.sectionIndex, bucket);
    });
    return map;
  }, [locations]);
  const inScope = (number: number) => !scope || scope.includes(number);

  function setValue(number: number, value: string) {
    const next = { ...answers };
    if (value) next[String(number)] = value; else delete next[String(number)];
    onChange(next);
  }

  function selectedLetters(numbers: number[]): string[] {
    return numbers.map(number => answers[String(number)] ?? '').filter(Boolean);
  }

  function blank(number: number, inline: boolean) {
    if (!inScope(number)) {
      return <span className="inline-flex min-h-8 items-center rounded border border-dashed border-white/15 px-2 text-xs text-white/35">{number}</span>;
    }
    const value = answers[String(number)] ?? '';
    const result = graded ? resultOf(grade, number) : undefined;
    /* 手机上的填空框按「一行一个答案」来设计：卡片里给到 44px 高、至少 5.5rem 宽，
     * 手指按下去是整块可点区域，而不是 36px 的小方块；
     * 句子中间的内联空仍然跟随文字宽度，不把行高撑开。 */
    if (!inline) {
      /* 换行答案做成「题号格子 + 输入区」一整块：题号不再是浮在框外的两个数字，
       * 而是嵌在字段左侧的分隔格里，卡片里看过去只有一条干净的输入行。 */
      return <span className="block w-full scroll-mt-44" data-listening-q={number}>
        <span className={`flex w-full items-stretch overflow-hidden rounded-lg border transition-colors ${fieldTone(result)} ${graded ? '' : 'focus-within:border-violet-300/70'}`}>
          <span aria-hidden="true" className="flex w-9 shrink-0 select-none items-center justify-center border-r border-white/10 bg-white/[0.04] text-[11px] font-semibold tabular-nums text-white/45">{number}</span>
          <input
            type="text" value={value} disabled={disabled} autoComplete="off" spellCheck={false}
            aria-label={copy.wrongBadge(number)}
            onChange={event => setValue(number, event.target.value)}
            className="h-11 min-w-0 flex-1 bg-transparent px-3 text-base leading-6 text-white outline-none"
          />
        </span>
        {result && !result.correct && <span className="mt-1 block text-xs text-emerald-200">{copy.correctAnswer} · {result.accepted}</span>}
      </span>;
    }
    /* 句子中间的填空做成「纸面下划线」：线不挂在 input 的 border 上，
     * 而是画在 input 自己的背景里、离底 6px——input 的基线天然比文字低 8px，
     * 这样线正好落在文字基线下 2px，跟句子排在同一行，也不会被壳内 46px 的
     * min-height 撑回方框（行内 style 才压得住那条全局规则）。 */
    const inlineLine = result
      ? result.correct ? 'rgb(52 211 153 / 0.72)' : 'rgb(251 113 133 / 0.72)'
      : 'rgb(255 255 255 / 0.38)';
    return <span className="scroll-mt-44" data-listening-q={number}>
      <span aria-hidden="true" className="align-super text-[10px] font-semibold tabular-nums text-white/35">{number}</span>
      <input
        type="text" value={value} disabled={disabled} autoComplete="off" spellCheck={false}
        aria-label={copy.wrongBadge(number)}
        onChange={event => setValue(number, event.target.value)}
        style={{
          width: `${Math.min(22, Math.max(7, value.length + 2))}ch`,
          height: 26,
          minHeight: 26,
          backgroundImage: `linear-gradient(to top, ${inlineLine} 0 2px, transparent 2px)`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '0 calc(100% - 6px)',
        }}
        className="mx-0.5 inline-block max-w-full rounded-none border-0 bg-transparent px-1 align-baseline text-[15px] leading-6 text-white outline-none transition-colors focus:bg-white/[0.04]"
      />
      {result && !result.correct && <span className="text-xs text-emerald-200">→ {result.accepted}</span>}
    </span>;
  }

  function segments(cell: Array<{ text: string } | { blank: number }>, inline = true): ReactNode {
    return cell.map((segment, index) => 'text' in segment
      ? <span key={index} className="whitespace-pre-wrap">{segment.text}</span>
      : <span key={index}>{blank(segment.blank, inline)}</span>);
  }

  function lead(rowLead: string | { blank: number } | undefined) {
    if (rowLead === undefined) return null;
    return typeof rowLead === 'string' ? <span className="text-white/80">{rowLead}</span> : blank(rowLead.blank, false);
  }

  function sectionHeader(section: ListeningSection, index: number) {
    const numbers = sectionNumbers.get(index) ?? [];
    const wordLimit = section.kind === 'completion' ? section.wordLimit : null;
    const answered = numbers.filter(number => (answers[String(number)] ?? '').trim()).length;
    const done = numbers.length > 0 && answered >= numbers.length;
    return <div className="mb-3 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-white/70">
          {numbers[0]}–{numbers.at(-1)}
        </span>
        {wordLimit && <span className="rounded border border-white/15 px-2 py-0.5 text-[11px] tracking-wide text-white/60">{wordLimit}</span>}
        {section.kind === 'choice-multiple' && <span className="text-[11px] text-white/60">{copy.selectCount(section.select)}</span>}
        {numbers.length > 0 && <span aria-label={copy.answeredBadge(answered, numbers.length)}
          className={`ml-auto rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${done ? 'border-emerald-300/30 bg-emerald-400/10 text-emerald-100' : answered > 0 ? 'border-white/15 bg-white/[0.06] text-white/70' : 'border-white/10 text-white/40'}`}>
          {copy.answeredBadge(answered, numbers.length)}
        </span>}
      </div>
      <p className="text-[13px] leading-6 text-white/60">{section.instruction}</p>
    </div>;
  }

  return <div className="space-y-4">
    {lesson.sections.map((section, sectionIndex) => {
      const numbers = sectionNumbers.get(sectionIndex) ?? [];
      const visible = numbers.some(inScope);
      if (!visible) return null;
      const columns = section.kind === 'completion' ? section.columns : undefined;
      return <section key={sectionIndex} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
        {sectionHeader(section, sectionIndex)}
        {section.kind === 'completion' && (columns
          ? <>
            {/* 桌面：真表格，列对齐才好横向比较 */}
            <div className="hidden -mx-1 overflow-x-auto px-1 sm:block">
              <table className="w-full min-w-[34rem] border-collapse text-[15px]">
                <thead><tr>{columns.map(column => <th key={column} scope="col" className="border-b border-white/15 px-3 py-2 text-left text-xs font-semibold tracking-wide text-white/60">{column}</th>)}</tr></thead>
                <tbody>
                  {section.rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b border-white/[0.06] last:border-0">
                    <td className="px-3 py-2 align-top text-white/80" style={{ width: `${100 / columns.length}%` }}>{lead(row.lead)}</td>
                    {row.cells.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2 align-top leading-8">{segments(cell)}</td>)}
                  </tr>)}
                </tbody>
              </table>
            </div>
            {/* 手机：34rem 的表格在 390px 屏上只能横向拖，题面会被切掉半边。
             * 每行改成一张卡片，列名降到左侧当行标签（iOS 分组列表的样子），
             * 值在右栏；整块只有一个外框，行与行之间是发丝线，不再层层套框。 */}
            <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-xl border border-white/10 bg-black/20 sm:hidden">
              {section.rows.map((row, rowIndex) => <li key={rowIndex} className="px-3.5 py-3">
                <div className="flex items-start gap-3">
                  <p className="w-[4.25rem] shrink-0 pt-1 text-[11px] leading-5 tracking-[0.04em] text-white/40">{columns[0]}</p>
                  <div className="min-w-0 flex-1 text-[15px] leading-6 text-white/90">{lead(row.lead) ?? <span className="text-white/30">—</span>}</div>
                </div>
                {row.cells.map((cell, cellIndex) => <div key={cellIndex} className="mt-1.5 flex items-start gap-3">
                  <p className="w-[4.25rem] shrink-0 pt-1.5 text-[11px] leading-5 tracking-[0.04em] text-white/40">{columns[cellIndex + 1]}</p>
                  <div className="min-w-0 flex-1 text-[15px] leading-7 text-white/90">{segments(cell, false)}</div>
                </div>)}
              </li>)}
            </ul>
          </>
          : <dl className="space-y-2">
            {section.rows.map((row, rowIndex) => <div key={rowIndex} className="grid gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-baseline">
              <dt className="text-[15px] leading-7 text-white/75">{lead(row.lead)}</dt>
              <dd className="space-y-1 text-[15px] leading-8">{row.cells.map((cell, cellIndex) => <div key={cellIndex}>{segments(cell, !(cell.length === 1 && 'blank' in cell[0]))}</div>)}</dd>
            </div>)}
          </dl>)}
        {section.kind === 'choice-single' && <div className="space-y-4">
          {section.questions.map(question => {
            const result = graded ? resultOf(grade, question.number) : undefined;
            const chosen = answers[String(question.number)] ?? '';
            return <fieldset key={question.number} data-listening-q={question.number} disabled={disabled || !inScope(question.number)} className={`scroll-mt-44 ${inScope(question.number) ? '' : 'opacity-50'}`}>
              <legend className="mb-2 text-[15px] font-medium leading-7 text-white/90">
                <span className="mr-2 inline-flex min-w-6 justify-center rounded bg-white/10 px-1 text-xs font-semibold tabular-nums text-white/70">{question.number}</span>
                {question.stem}
              </legend>
              <div className="space-y-1.5">
                {question.options.map(option => {
                  const state = result ? (option.key === result.accepted ? 'correct' : option.key === chosen ? 'wrong' : 'idle') : option.key === chosen ? 'selected' : 'idle';
                  return <label key={option.key} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-[14px] leading-6 transition-colors ${optionTone(state)}`}>
                    <input type="radio" name={`listening-q-${question.number}`} value={option.key} checked={chosen === option.key}
                      onChange={() => setValue(question.number, option.key)} className="sr-only" />
                    <span className={`mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${optionBadge(state)}`}>{option.key}</span>
                    <span className="min-w-0 flex-1">{option.text}</span>
                    {state !== 'idle' && <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-1 size-4 shrink-0 ${state === 'wrong' ? 'text-rose-300' : state === 'correct' ? 'text-emerald-300' : 'text-violet-200'}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      {state === 'wrong' ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M4 10.5l4 4 8-8.5" />}
                    </svg>}
                  </label>;
                })}
              </div>
              {result && !result.correct && <p className="mt-1.5 text-xs text-emerald-200">{copy.correctAnswer}: {result.accepted}</p>}
            </fieldset>;
          })}
        </div>}
        {section.kind === 'choice-multiple' && (() => {
          const picked = selectedLetters(numbers);
          return <fieldset disabled={disabled} data-listening-q={numbers[0]} className="scroll-mt-44">
            <legend className="mb-2 text-[15px] font-medium leading-7 text-white/90">{section.stem}</legend>
            <div className="mb-2 flex items-center gap-2 text-[11px] text-white/55">
              <span>{copy.selectCount(section.select)}</span>
              <span className="tabular-nums">{copy.selectedCount(picked.length, section.select)}</span>
              <span className="flex flex-wrap gap-1">{numbers.map(number => {
                const result = graded ? resultOf(grade, number) : undefined;
                return <span key={number} className={`rounded px-1.5 py-0.5 font-semibold tabular-nums ${result ? (result.correct ? 'bg-emerald-400/20 text-emerald-100' : 'bg-rose-400/20 text-rose-100') : 'bg-white/10 text-white/60'}`}>
                  {number}{answers[String(number)] ? ` ${answers[String(number)]}` : ' —'}
                </span>;
              })}</span>
            </div>
            <div className="space-y-1.5">
              {section.options.map(option => {
                const chosen = picked.includes(option.key);
                const result = graded ? resultOf(grade, numbers[0]) : undefined;
                const expected = graded ? numbers.map(number => resultOf(grade, number)?.accepted) : [];
                const state = result ? (expected.includes(option.key) ? 'correct' : chosen ? 'wrong' : 'idle') : chosen ? 'selected' : 'idle';
                return <label key={option.key} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-[14px] leading-6 transition-colors ${optionTone(state)}`}>
                  <input type="checkbox" checked={chosen} className="sr-only"
                    onChange={() => onChange(toggleMultipleAnswer(answers, numbers, section.select, option.key))} />
                  <span className={`mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${optionBadge(state)}`}>{chosen ? '✓' : option.key}</span>
                  <span className="min-w-0 flex-1"><span className="mr-1.5 font-semibold text-white/70">{option.key}</span>{option.text}</span>
                  {state !== 'idle' && <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-1 size-4 shrink-0 ${state === 'wrong' ? 'text-rose-300' : state === 'correct' ? 'text-emerald-300' : 'text-violet-200'}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    {state === 'wrong' ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M4 10.5l4 4 8-8.5" />}
                  </svg>}
                </label>;
              })}
            </div>
            {graded && <p className="mt-1.5 text-xs text-emerald-200">{copy.correctAnswer}: {numbers.map(number => resultOf(grade, number)?.accepted).filter(Boolean).join(', ')}</p>}
          </fieldset>;
        })()}
        {section.kind === 'matching' && <div className="space-y-3">
          <ul className="grid gap-1 rounded-xl border border-white/10 bg-black/25 p-3 text-[13px] leading-6 text-white/70 sm:grid-cols-2">
            {section.options.map(option => <li key={option.key}><span className="mr-1.5 font-semibold text-white/85">{option.key}</span>{option.text}</li>)}
          </ul>
          <div className="space-y-2">
            {section.items.map(item => {
              const result = graded ? resultOf(grade, item.number) : undefined;
              return <div key={item.number} data-listening-q={item.number} className="flex scroll-mt-44 flex-col gap-1.5 rounded-lg border border-white/10 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="min-w-0 text-[14px] leading-6 text-white/85">
                  <span className="mr-2 inline-flex min-w-6 justify-center rounded bg-white/10 px-1 text-xs font-semibold tabular-nums text-white/70">{item.number}</span>
                  {item.text}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <select
                    value={answers[String(item.number)] ?? ''} disabled={disabled || !inScope(item.number)}
                    onChange={event => setValue(item.number, event.target.value)}
                    aria-label={`${copy.wrongBadge(item.number)}`}
                    className={`min-h-11 rounded-lg border px-2 text-base text-white ${fieldTone(result)}`}>
                    <option value="">—</option>
                    {section.options.map(option => <option key={option.key} value={option.key}>{option.key}</option>)}
                  </select>
                  {result && !result.correct && <span className="text-xs text-emerald-200">→ {result.accepted}</span>}
                </span>
              </div>;
            })}
          </div>
        </div>}
      </section>;
    })}
    {/* 题面末尾不再重复「原文已收起」：提交区已经有一条，这里只会让手机多滚一屏。 */}
  </div>;
}
