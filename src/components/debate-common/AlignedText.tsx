'use client';

import { Fragment, useRef, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import type { AlignedParagraph } from '@/lib/debate-transcripts/alignment';

export type AlignedSelection = {
  paragraph: number;
  side: 'zh' | 'en';
  index: number;
  targets: number[];
};

export type AlignedWordAction =
  | { kind: 'clear' }
  | { kind: 'lookup' }
  | { kind: 'select'; targets: number[] };

/**
 * 点一个词时该做什么：有对应词就切换高亮；英文词没有对应词时直接查词，
 * 其余情况只清空选择。抽成纯函数，便于在无 DOM 环境测试交互分支。
 */
export function resolveAlignedWordAction(targets: number[], canLookup: boolean, sameWordSelected: boolean): AlignedWordAction {
  if (!targets.length) return canLookup ? { kind: 'lookup' } : { kind: 'clear' };
  return sameWordSelected ? { kind: 'clear' } : { kind: 'select', targets };
}

interface Props {
  side: 'zh' | 'en';
  text: string;
  paragraph: AlignedParagraph | null;
  paragraphIndex: number;
  selection: AlignedSelection | null;
  onSelect: (selection: AlignedSelection | null) => void;
  onWordLookup?: (word: string, anchor: HTMLElement) => void;
  className?: string;
  lang: string;
}

/**
 * 逐词对照正文。
 *
 * 中文和英文都按预生成词序列渲染成可点词；点一个词只高亮它在另一侧
 * 真正对应的词，而不是整段。没有对齐数据的旧文章退回纯文本，不假装能点。
 */
export default function AlignedText({
  side,
  text,
  paragraph,
  paragraphIndex,
  selection,
  onSelect,
  onWordLookup,
  className = '',
  lang,
}: Props) {
  const pointerStart = useRef<{ x: number; y: number; element: HTMLElement } | null>(null);

  if (!paragraph) {
    return <span lang={lang} className={className}>{text}</span>;
  }

  const tokens = side === 'zh' ? paragraph.z : paragraph.e;
  const clickable = side === 'zh' ? paragraph.zc : paragraph.ec;
  const links = side === 'zh' ? paragraph.zl : paragraph.el;
  const activeHere = selection?.paragraph === paragraphIndex;
  const canLookup = side === 'en' && Boolean(onWordLookup);

  function toggle(index: number, token: string, anchor: HTMLElement) {
    const targets = links[index] ?? [];
    const same = activeHere && selection?.side === side && selection.index === index;
    const action = resolveAlignedWordAction(targets, canLookup, same);
    if (action.kind === 'lookup') {
      // 英文词没有已建立的词级对应时，单击直接查词，避免出现“点了没反应”。
      onWordLookup?.(token, anchor);
      onSelect(null);
      return;
    }
    onSelect(action.kind === 'select' ? { paragraph: paragraphIndex, side, index, targets: action.targets } : null);
  }

  function handleClick(event: MouseEvent<HTMLSpanElement>, index: number, token: string) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (start && (start.element !== event.currentTarget || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)) return;
    if (window.getSelection()?.toString().trim()) return;
    toggle(index, token, event.currentTarget);
  }

  function moveFocus(event: KeyboardEvent<HTMLSpanElement>, index: number) {
    const scope = event.currentTarget.closest('[data-align-scope]');
    const words = Array.from(scope?.querySelectorAll<HTMLElement>(`[data-align-side="${side}"][data-align-token]`) ?? []);
    const current = words.indexOf(event.currentTarget);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? words.length - 1 : current + (event.key === 'ArrowLeft' ? -1 : 1);
    if (words[next]) {
      event.preventDefault();
      words[next].focus();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLSpanElement>, index: number, token: string) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      toggle(index, token, event.currentTarget);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onSelect(null);
    } else if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      moveFocus(event, index);
    }
  }

  let cursor = 0;
  let first = true;
  const nodes = tokens.map((token, index) => {
    if (!token) return null;
    const at = text.indexOf(token, cursor);
    if (at < 0) return null;
    const gap = text.slice(cursor, at);
    cursor = at + token.length;
    const targets = links[index] ?? [];
    const interactive = clickable[index] && (targets.length > 0 || canLookup);
    if (!interactive) {
      return <Fragment key={`${side}-${index}`}>{gap}{token}</Fragment>;
    }
    const selected = activeHere && selection?.side === side && selection.index === index;
    const counterpart = activeHere && selection?.side !== side && selection.targets.includes(index);
    const tabIndex = first ? 0 : -1;
    first = false;
    const label = targets.length
      ? side === 'zh'
        ? `查看“${token}”在英文译文中的对应词`
        : `查看“${token}”在中文原文中的对应词`
      : `查词：${token}`;
    // 只有建立了词级对应的词才常驻虚线下划线；英文可查词但无对应的词
    // 只在悬停时提示可点，避免把“能查词”误读成“有对应”。
    const affordance = targets.length
      ? 'underline decoration-dotted decoration-white/30 decoration-1 underline-offset-[3px]'
      : 'hover:underline hover:decoration-dotted hover:decoration-white/25 hover:underline-offset-[3px]';
    return (
      <Fragment key={`${side}-${index}`}>
        {gap}
        <span
          role="button"
          tabIndex={tabIndex}
          data-align-token
          data-align-side={side}
          data-align-index={index}
          aria-pressed={targets.length ? selected : undefined}
          aria-label={label}
          title={targets.length ? '点按只高亮另一侧对应的词' : '点按查词'}
          className={`cursor-pointer rounded-[3px] box-decoration-clone ${affordance} transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
            selected
              ? 'bg-violet-400/30 text-white ring-1 ring-inset ring-violet-300/40 decoration-violet-300'
              : counterpart
                ? 'bg-amber-300/25 text-amber-50 ring-1 ring-inset ring-amber-200/35 decoration-amber-200'
                : ''
          }`}
          onPointerDown={(event: PointerEvent<HTMLSpanElement>) => {
            pointerStart.current = { x: event.clientX, y: event.clientY, element: event.currentTarget };
          }}
          onClick={event => handleClick(event, index, token)}
          onDoubleClick={event => {
            if (side !== 'en' || !onWordLookup || !targets.length) return;
            event.preventDefault();
            onWordLookup(token, event.currentTarget);
          }}
          onKeyDown={event => handleKeyDown(event, index, token)}
        >
          {token}
        </span>
      </Fragment>
    );
  });
  const tail = text.slice(cursor);
  return (
    <span lang={lang} className={className}>
      {nodes}
      {tail}
    </span>
  );
}
