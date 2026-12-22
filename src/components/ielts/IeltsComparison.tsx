'use client';

import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { IELTS_FOCUS_LABELS, type IeltsFocus, type IeltsSegment } from '@/lib/ielts/types';
import type { IeltsAlignment } from '@/lib/ielts/alignment';
import { ieltsCopy, type IeltsLocale } from './ielts-text';
import { diffIeltsSentence, type IeltsDiffPart } from '@/lib/ielts/diff';
import styles from './IeltsComparison.module.css';
import { lookupWordTokens, normalizeLookupWord } from '@/lib/ielts/word-lookup';
import IeltsWordLookupPanel, { type IeltsLookupTarget } from './IeltsWordLookupPanel';
import { expressionEditsForParagraph } from '@/lib/ielts/expression-edits';
import IeltsExpressionBlocks from './IeltsExpressionBlocks';
import { saveIeltsLastRead } from './last-read';
import { markKey, parseIeltsMarked, saveIeltsMarked } from './marks';

const FOCUS_ORDER: IeltsFocus[] = ['task', 'cohesion', 'lexis', 'grammar', 'accuracy'];
const PALETTES = ['amber-mint', 'rose-sky', 'violet-gold', 'yellow-cyan'] as const;
type HighlightPalette = typeof PALETTES[number];
const PALETTE_KEY = 'ielts:highlight-palette';
const PALETTE_EVENT = 'ielts:highlight-palette-changed';
const ONLY_HIGH_KEY = 'ielts:only-high';
const ONLY_HIGH_EVENT = 'ielts:only-high-changed';
/** 遮住 8 分版自测：先看 5 分原句自己改，再点开对照（思路取自 Echo Loop 的复述遮罩）。 */
const SELF_TEST_KEY = 'ielts:self-test';
const SELF_TEST_EVENT = 'ielts:self-test-changed';
/** 正文字号四档：0.94 略小、1 现状、1.08 / 1.18 逐级放大。倍数作用在两版英文与译文上。 */
const FONT_SCALES = [0.94, 1, 1.08, 1.18] as const;
const FONT_KEY = 'ielts:font-scale';
const FONT_EVENT = 'ielts:font-scale-changed';
const defaultPalette = () => PALETTES[0];

function isPalette(value: string | null): value is HighlightPalette {
  return PALETTES.some(palette => palette === value);
}

function readPalette(): HighlightPalette {
  try {
    const value = window.localStorage.getItem(PALETTE_KEY);
    return isPalette(value) ? value : defaultPalette();
  } catch { return defaultPalette(); }
}

function subscribePalette(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(PALETTE_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(PALETTE_EVENT, listener);
  };
}

function readOnlyHigh() {
  try { return window.localStorage.getItem(ONLY_HIGH_KEY) === '1'; } catch { return false; }
}

function subscribeOnlyHigh(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(ONLY_HIGH_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(ONLY_HIGH_EVENT, listener);
  };
}

function readSelfTest() {
  try { return window.localStorage.getItem(SELF_TEST_KEY) === '1'; } catch { return false; }
}

function subscribeSelfTest(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(SELF_TEST_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(SELF_TEST_EVENT, listener);
  };
}

/** 字号档位记在本机，和配色/只看 8 分版同一套约定；越界值夹回默认档。 */
function readFontScale(): number {
  try {
    const value = Number(window.localStorage.getItem(FONT_KEY));
    return Number.isInteger(value) && value >= 0 && value < FONT_SCALES.length ? value : 1;
  } catch { return 1; }
}

function subscribeFontScale(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(FONT_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(FONT_EVENT, listener);
  };
}

interface Props { slug: string; locale: IeltsLocale; segments: IeltsSegment[]; alignment?: IeltsAlignment | null }
type ActiveAlign = { segmentIndex: number; side: 'low' | 'high'; kind: 'zh' | 'en'; index: number };

/** 阅读设置相互独立；译文随句子存储，开关只改变呈现，不请求外部翻译服务。 */
export default function IeltsComparison({ slug, locale, segments, alignment }: Props) {
  const copy = ieltsCopy(locale);
  const [view, setView] = useState<'segments' | 'full'>('segments');
  const [focus, setFocus] = useState<'all' | IeltsFocus>('all');
  const [showChanges, setShowChanges] = useState(true);
  const savedPalette = useSyncExternalStore(subscribePalette, readPalette, defaultPalette);
  const [temporaryPalette, setTemporaryPalette] = useState<HighlightPalette | null>(null);
  const palette = temporaryPalette ?? savedPalette;
  const savedOnlyHigh = useSyncExternalStore(subscribeOnlyHigh, readOnlyHigh, () => false);
  const [temporaryOnlyHigh, setTemporaryOnlyHigh] = useState<boolean | null>(null);
  const onlyHigh = temporaryOnlyHigh ?? savedOnlyHigh;
  const savedSelfTest = useSyncExternalStore(subscribeSelfTest, readSelfTest, () => false);
  const [temporarySelfTest, setTemporarySelfTest] = useState<boolean | null>(null);
  const selfTestActive = (temporarySelfTest ?? savedSelfTest) && !onlyHigh;
  const [revealedPairs, setRevealedPairs] = useState<number[]>([]);
  const [marked, setMarked] = useState<number[]>([]);
  const [markedOnly, setMarkedOnly] = useState(false);
  const savedFontScale = useSyncExternalStore(subscribeFontScale, readFontScale, () => 1);
  const [temporaryFontScale, setTemporaryFontScale] = useState<number | null>(null);
  const fontScale = temporaryFontScale ?? savedFontScale;
  const readerRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const noteButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const settingsCloseRef = useRef<HTMLButtonElement>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [wordLookupEnabled, setWordLookupEnabled] = useState(true);
  const [lookup, setLookup] = useState<{ target: IeltsLookupTarget; word: string; anchor: HTMLElement } | null>(null);
  const [activeAlign, setActiveAlign] = useState<ActiveAlign | null>(null);
  const pointerStart = useRef<{ x: number; y: number; element: HTMLElement } | null>(null);
  const [showTranslations, setShowTranslations] = useState(false);
  const [openRows, setOpenRows] = useState<number[]>([]);
  const [currentPair, setCurrentPair] = useState(0);
  const [flashPair, setFlashPair] = useState<number | null>(null);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [outlineDrag, setOutlineDrag] = useState(0);
  const outlineButtonRef = useRef<HTMLButtonElement>(null);
  const outlineCloseRef = useRef<HTMLButtonElement>(null);
  const outlineListRef = useRef<HTMLOListElement>(null);
  const outlineDragStart = useRef<number | null>(null);
  const lastSavedRef = useRef('');
  const allNotesOpen = segments.length > 0 && segments.every((_, index) => openRows.includes(index));
  const hasTranslations = segments.some(segment => Boolean(segment.translationZh));
  const differences = useMemo(() => segments.map(segment => diffIeltsSentence(segment.low, segment.high)), [segments]);
  const currentParagraph = segments[currentPair]?.paragraph ?? 1;
  /* 只看标记时，步进器与段落目录也收窄到标记句对：否则 ‹ › 跳到未渲染的卡片上会没反应。 */
  const stepperPairs = markedOnly ? marked.filter(index => index < segments.length) : segments.map((_, index) => index);
  const stepperPos = Math.max(0, stepperPairs.indexOf(currentPair));
  const paragraphs = useMemo(() => {
    const grouped: number[][] = [];
    segments.forEach((segment, index) => { (grouped[segment.paragraph - 1] ??= []).push(index); });
    return grouped;
  }, [segments]);
  const outlineParagraphCount = markedOnly
    ? paragraphs.filter(indices => indices.some(index => marked.includes(index))).length
    : paragraphs.length;

  /** 标记句对（书签 / Anki 旗标的读法）：按篇存在本机，写作库的「只看标记句对」靠它筛。 */
  useEffect(() => {
    try {
      setMarked(parseIeltsMarked(window.localStorage.getItem(markKey(slug))).filter(value => value < segments.length));
    } catch { setMarked([]); }
    setMarkedOnly(false);
  }, [slug, segments.length]);

  function locateExpression(index: number) {
    setLookup(null);
    setOpenRows(current => current.includes(index) ? current : [...current, index]);
    requestAnimationFrame(() => {
      const button = noteButtons.current[index];
      button?.focus({ preventScroll: true });
      button?.closest('[data-sentence-index]')?.scrollIntoView({
        block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    });
  }

  function changePalette(value: string) {
    if (!isPalette(value)) return;
    try {
      window.localStorage.setItem(PALETTE_KEY, value);
      setTemporaryPalette(null);
      window.dispatchEvent(new Event(PALETTE_EVENT));
    } catch {
      // 浏览器禁止写入偏好时，当前阅读页仍可即时换色。
      setTemporaryPalette(value);
    }
  }

  /** 复习模式：只留 8 分版。和配色一样记在本机，跨篇一致；隐私模式下本次阅读仍生效。 */
  function toggleOnlyHigh() {
    const next = !onlyHigh;
    try {
      window.localStorage.setItem(ONLY_HIGH_KEY, next ? '1' : '0');
      setTemporaryOnlyHigh(null);
      window.dispatchEvent(new Event(ONLY_HIGH_EVENT));
    } catch {
      setTemporaryOnlyHigh(next);
    }
    if (next) writeSelfTest(false);
  }

  function writeSelfTest(value: boolean) {
    try {
      window.localStorage.setItem(SELF_TEST_KEY, value ? '1' : '0');
      setTemporarySelfTest(null);
      window.dispatchEvent(new Event(SELF_TEST_EVENT));
    } catch {
      setTemporarySelfTest(value);
    }
  }

  /** 自测遮罩与「只看 8 分版」互斥：遮住的对象就是 8 分版，两个同时开没有意义。 */
  function toggleSelfTest() {
    const next = !selfTestActive;
    writeSelfTest(next);
    setRevealedPairs([]);
    if (next) {
      try {
        window.localStorage.setItem(ONLY_HIGH_KEY, '0');
        setTemporaryOnlyHigh(null);
        window.dispatchEvent(new Event(ONLY_HIGH_EVENT));
      } catch {
        setTemporaryOnlyHigh(false);
      }
    }
  }

  const toggleReveal = (index: number, reveal: boolean) => {
    setRevealedPairs(current => reveal
      ? (current.includes(index) ? current : [...current, index])
      : current.filter(item => item !== index));
  };

  /* 打开只看标记时如果当前滚动位置落在未标记句对上，把步进器基点挪到第一个标记句对，
   * 这样 ‹ › 从它开始数，不会跳过第一处标记。 */
  useEffect(() => {
    if (markedOnly && marked.length > 0 && !marked.includes(currentPair)) setCurrentPair(marked[0]);
  }, [markedOnly, marked, currentPair]);

  function toggleMark(index: number) {
    const next = marked.includes(index) ? marked.filter(item => item !== index) : [...marked, index].sort((a, b) => a - b);
    setMarked(next);
    saveIeltsMarked(slug, next);
  }

  function changeFontScale(next: number) {
    try {
      window.localStorage.setItem(FONT_KEY, String(next));
      setTemporaryFontScale(null);
      window.dispatchEvent(new Event(FONT_EVENT));
    } catch {
      setTemporaryFontScale(next);
    }
  }

  /**
   * 段落标题在壳里吸顶（Wikipedia / 阅读器 App 的分节抬头），要贴在工具条下沿。
   * 工具条高度随字号自适应变化，所以量一次写进 --ielts-toolbar-h，别写死像素。
   */
  useEffect(() => {
    const toolbar = toolbarRef.current;
    const root = readerRef.current;
    if (!toolbar || !root) return;
    const sync = () => root.style.setProperty('--ielts-toolbar-h', `${toolbar.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, []);

  /**
   * 手机上的句对步进器（底部 ‹ 3/13 ›）：13 对正文将近一万像素，
   * 想回上一对要么盲滑，要么滚回顶部。用滚动位置算当前句对，点一下跳到相邻一对。
   * 只在逐句模式出现——全文模式本来就没有「句对」的边界。
   */
  useEffect(() => {
    if (view !== 'segments') return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const root = readerRef.current;
      if (!root) return;
      const toolbarHeight = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ielts-toolbar-h')) || 64;
      const line = toolbarHeight + 96;
      let found = 0;
      root.querySelectorAll<HTMLElement>('[data-sentence-index]').forEach(card => {
        if (card.getBoundingClientRect().top <= line) found = Number(card.dataset.sentenceIndex ?? 0);
      });
      setCurrentPair(found);
      // 记下读到哪一对，写作库的「继续上次阅读」卡片靠它把人送回原地
      if (found > 0 && found < segments.length) {
        const marker = `${slug}:${found}`;
        if (lastSavedRef.current !== marker) {
          lastSavedRef.current = marker;
          saveIeltsLastRead(slug, found, segments.length);
        }
      }
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [view, slug, segments.length]);

  /**
   * 从写作库的「继续上次阅读」或分享链接进来时带 ?pair=N：
   * 直接落到那一对并闪一下，落稳后再把 pair 从地址栏抹掉（shell=app 等其它参数保留）。
   * 参数删除要放在滚动之后：开发环境 StrictMode 会重跑一次 effect，提前删掉会让第二次读不到。
   */
  useEffect(() => {
    const raw = Number(new URLSearchParams(window.location.search).get('pair'));
    if (!Number.isInteger(raw) || raw <= 0 || raw >= segments.length) return;
    let cancelled = false;
    const targetTop = () => {
      const root = readerRef.current;
      const card = root?.querySelector<HTMLElement>(`[data-sentence-index="${raw}"]`);
      if (!root || !card) return null;
      const toolbarHeight = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ielts-toolbar-h')) || 64;
      return card.getBoundingClientRect().top + window.scrollY - (toolbarHeight + 56);
    };
    // 壳的首屏布局（吸顶工具条、段落抬头）量完再滚；客户端路由切换在导航完成时
    // 会把滚动位置重置回顶部，所以晚一点再核对一次落点，被重置了就补滚。
    const retry = () => {
      if (cancelled) return;
      const top = targetTop();
      if (top === null) return;
      if (Math.abs(window.scrollY - top) > 16) {
        window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    };
    const stripPair = () => {
      const url = new URL(window.location.href);
      if (!url.searchParams.has('pair')) return;
      url.searchParams.delete('pair');
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    };
    const timers = [
      window.setTimeout(() => { if (!cancelled) jumpToPair(raw); }, 420),
      window.setTimeout(retry, 1300),
      window.setTimeout(() => { if (!cancelled) stripPair(); }, 1900),
    ];
    return () => { cancelled = true; timers.forEach(timer => window.clearTimeout(timer)); };
  }, [slug, segments.length]);

  function jumpToPair(index: number) {
    const root = readerRef.current;
    const card = root?.querySelector<HTMLElement>(`[data-sentence-index="${index}"]`);
    if (!root || !card) return;
    setLookup(null);
    const toolbarHeight = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ielts-toolbar-h')) || 64;
    const top = card.getBoundingClientRect().top + window.scrollY - (toolbarHeight + 56);
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    setFlashPair(index);
    window.setTimeout(() => setFlashPair(current => current === index ? null : current), 1200);
  }

  /**
   * 段落目录（Books / 微信读书的「目录」抽屉）：13 对正文换成 5 段，
   * 想跳到结尾段或回头核对第一段，按段比按对快得多。段落抬头在壳里吸顶，
   * 所以落点只留工具条的高度，抬头会自己贴上去。
   */
  function jumpToParagraph(paragraphIndex: number) {
    const root = readerRef.current;
    const item = root?.querySelector<HTMLElement>(`[data-paragraph-index="${paragraphIndex}"]`);
    setOutlineOpen(false);
    setOutlineDrag(0);
    if (!root || !item) return;
    setLookup(null);
    const toolbarHeight = Number.parseFloat(getComputedStyle(root).getPropertyValue('--ielts-toolbar-h')) || 64;
    const top = item.getBoundingClientRect().top + window.scrollY - (toolbarHeight + 4);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    window.requestAnimationFrame(() => window.scrollTo({ top, behavior }));
    const first = paragraphs[paragraphIndex]?.[0];
    if (first !== undefined) {
      setFlashPair(first);
      window.setTimeout(() => setFlashPair(current => current === first ? null : current), 1200);
    }
  }

  function chooseWord(anchor: HTMLElement, word: string, segmentIndex: number, side: 'low' | 'high', wordIndex: number | null) {
    setLookup({ target: {
      kind: 'writing', slug, segmentIndex, side,
      ...(wordIndex !== null ? { wordIndex } : {}),
    }, word: normalizeLookupWord(word), anchor });
  }

  function wordClick(event: MouseEvent<HTMLSpanElement>, word: string, segmentIndex: number, side: 'low' | 'high', alignmentIndex: number | null) {
    if (event.detail > 1 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const start = pointerStart.current;
    pointerStart.current = null;
    if (start && (start.element !== event.currentTarget || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6)) return;
    if (window.getSelection()?.toString().trim()) return;
    setActiveAlign(alignmentIndex === null ? null : { segmentIndex, side, kind: 'en', index: alignmentIndex });
    chooseWord(event.currentTarget, word, segmentIndex, side, alignmentIndex);
  }

  function wordKeyDown(event: KeyboardEvent<HTMLSpanElement>, word: string, segmentIndex: number, side: 'low' | 'high', alignmentIndex: number | null) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveAlign(alignmentIndex === null ? null : { segmentIndex, side, kind: 'en', index: alignmentIndex });
      chooseWord(event.currentTarget, word, segmentIndex, side, alignmentIndex);
    } else if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      const words = Array.from(event.currentTarget.closest('[data-word-sentence]')?.querySelectorAll<HTMLElement>('[data-lookup-word]') ?? []);
      const current = words.indexOf(event.currentTarget);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? words.length - 1 : current + (event.key === 'ArrowLeft' ? -1 : 1);
      if (words[next]) { event.preventDefault(); words[next].focus(); }
    }
  }

  function renderSentence(parts: IeltsDiffPart[], side: 'low' | 'high', segmentIndex: number) {
    const align = alignment?.segments[segmentIndex]?.[side];
    const enContentIndices = align ? align.e.map((_, index) => index).filter(index => align.ec[index]) : [];
    let ordinal = 0;
    let enCursor = 0;
    const nextEnglishIndex = (word: string): number | null => {
      if (!align) return null;
      const normalized = normalizeLookupWord(word);
      for (let cursor = enCursor; cursor < enContentIndices.length; cursor += 1) {
        const index = enContentIndices[cursor];
        if (normalizeLookupWord(align.e[index]) === normalized) {
          enCursor = cursor + 1;
          return index;
        }
      }
      return null;
    };
    return <span data-word-sentence={`${side}-${segmentIndex}`}>{parts.map((part, index) => {
      const text = wordLookupEnabled ? lookupWordTokens(part.text).map((token, tokenIndex) => {
        if (!token.word) return <Fragment key={tokenIndex}>{token.text}</Fragment>;
        const wordOrdinal = ordinal;
        const first = ordinal++ === 0;
        const fallbackIndex = enContentIndices[wordOrdinal];
        const alignmentIndex = nextEnglishIndex(token.text)
          ?? (fallbackIndex !== undefined && normalizeLookupWord(align?.e[fallbackIndex] ?? '') === normalizeLookupWord(token.text) ? fallbackIndex : null);
        const active = Boolean(align && alignmentIndex !== null && activeAlign
          && activeAlign.segmentIndex === segmentIndex && activeAlign.side === side
          && activeAlign.kind === 'en' && activeAlign.index === alignmentIndex);
        const matched = Boolean(align && alignmentIndex !== null && activeAlign
          && activeAlign.segmentIndex === segmentIndex && activeAlign.side === side
          && activeAlign.kind === 'zh' && align.zl[activeAlign.index]?.includes(alignmentIndex));
        return <span key={tokenIndex} role="button" tabIndex={first ? 0 : -1}
          data-lookup-word={normalizeLookupWord(token.text)} data-align-en={alignmentIndex ?? undefined}
          className={`${styles.lookupWord} ${styles.alignEnglish}${active ? ` ${styles.alignActive}` : ''}${matched ? ` ${styles.alignMatch}` : ''}`}
          aria-label={`${copy.lookupWordLabel} ${token.text}`}
          onPointerDown={event => { pointerStart.current = { x: event.clientX, y: event.clientY, element: event.currentTarget }; }}
          onClick={event => wordClick(event, token.text, segmentIndex, side, alignmentIndex)}
          onDoubleClick={() => setLookup(null)}
          onKeyDown={event => wordKeyDown(event, token.text, segmentIndex, side, alignmentIndex)}>{token.text}</span>;
      }) : part.text;
      return part.changed && showChanges
        ? <mark key={index} data-change={side === 'low' ? 'removed' : 'added'} className={side === 'low' ? styles.removed : styles.added}>{text}</mark>
        : <Fragment key={index}>{text}</Fragment>;
    })}</span>;
  }

  function alignChinese(event: MouseEvent<HTMLSpanElement> | KeyboardEvent<HTMLSpanElement>, segmentIndex: number, side: 'low' | 'high', tokenIndex: number) {
    if ('detail' in event && event.detail > 1) return;
    if (window.getSelection()?.toString().trim()) return;
    event.preventDefault();
    setLookup(null);
    setActiveAlign({ segmentIndex, side, kind: 'zh', index: tokenIndex });
  }

  function translation(index: number, side: 'low' | 'high') {
    const text = segments[index].translationZh?.[side] ?? copy.translationMissing;
    const align = alignment?.segments[index]?.[side];
    if (!align || align.z.join('') !== text) {
      return <p lang="zh" data-translation-side={side} data-translation-index={index} className={styles.translation}>
        <span className="sr-only">{copy.chineseTranslation}：</span>{text}
      </p>;
    }
    return <p lang="zh" data-translation-side={side} data-translation-index={index} className={styles.translation}>
      <span className="sr-only">{copy.chineseTranslation}：</span>
      {align.z.map((token, tokenIndex) => {
        if (!align.zc[tokenIndex]) return <Fragment key={tokenIndex}>{token}</Fragment>;
        const active = Boolean(activeAlign && activeAlign.segmentIndex === index && activeAlign.side === side
          && activeAlign.kind === 'zh' && activeAlign.index === tokenIndex);
        const matched = Boolean(activeAlign && activeAlign.segmentIndex === index && activeAlign.side === side
          && activeAlign.kind === 'en' && align.el[activeAlign.index]?.includes(tokenIndex));
        return <span key={tokenIndex} role="button" tabIndex={0} data-align-zh={tokenIndex}
          className={`${styles.alignChinese}${active ? ` ${styles.alignActive}` : ''}${matched ? ` ${styles.alignMatch}` : ''}`}
          onClick={event => alignChinese(event, index, side, tokenIndex)}
          onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') alignChinese(event, index, side, tokenIndex); }}>{token}</span>;
      })}
    </p>;
  }

  /**
   * 手机上的阅读设置收进底部弹层：配色、关注重点、改动标记这些不是每次都要调，
   * 摊在正文上面会把人推到第二屏才看到第一句（Safari 阅读器 / Chrome 阅读模式的 Aa 菜单）。
   */
  useEffect(() => {
    if (!settingsOpen) return;
    const body = document.body;
    const triggerEl = settingsButtonRef.current;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => settingsCloseRef.current?.focus({ preventScroll: true }));
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setSettingsOpen(false);
    };
    const onAppBack = () => setSettingsOpen(false);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('app:back', onAppBack);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('app:back', onAppBack);
      triggerEl?.focus({ preventScroll: true });
    };
  }, [settingsOpen]);

  /** 目录抽屉沿用设置弹层那套：锁滚动、Escape / 安卓返回关闭、关掉后焦点回到触发按钮。 */
  useEffect(() => {
    if (!outlineOpen) return;
    const body = document.body;
    const triggerEl = outlineButtonRef.current;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => outlineCloseRef.current?.focus({ preventScroll: true }));
    // 段落多的篇目（20 段也有人写）把「当前」那一行滚到抽屉中间，打开就是自己在的位置
    const list = outlineListRef.current;
    const currentRow = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && currentRow) list.scrollTop = Math.max(0, currentRow.offsetTop - list.clientHeight / 2);
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOutlineOpen(false);
    };
    const onAppBack = () => setOutlineOpen(false);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('app:back', onAppBack);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('app:back', onAppBack);
      triggerEl?.focus({ preventScroll: true });
    };
  }, [outlineOpen]);

  /** 从把手往下拖 72px 就关闭，跟着手指走（Vaul 抽屉的手势），松手不到阈值弹回去。 */
  function outlinePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    outlineDragStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function outlinePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (outlineDragStart.current === null) return;
    setOutlineDrag(Math.max(0, event.clientY - outlineDragStart.current));
  }

  function outlinePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (outlineDragStart.current === null) return;
    const moved = event.clientY - outlineDragStart.current;
    outlineDragStart.current = null;
    if (moved > 72) setOutlineOpen(false);
    setOutlineDrag(0);
  }

  const secondaryFields = (
    <>
      <button type="button" role="switch" aria-checked={onlyHigh}
        onClick={() => { setLookup(null); toggleOnlyHigh(); }} className={styles.translationSwitch}>
        <span aria-hidden="true" className={styles.switchTrack}><span /></span>{copy.onlyHigh}
      </button>
      {/* 字号四档，取自 Books/Safari 的 Aa 菜单：只放大正文，不改 UI 字号 */}
      <div className={styles.fontRow}>
        <span className={styles.fontRowLabel}>{copy.fontSize}</span>
        <div role="group" aria-label={copy.fontSize} className={styles.fontGroup}>
          {FONT_SCALES.map((_, index) => <button key={index} type="button" aria-pressed={fontScale === index}
            aria-label={copy.fontSizes[index]} onClick={() => changeFontScale(index)}
            className={styles.fontButton} style={{ fontSize: `${0.6875 + index * 0.0625}rem` }}>A</button>)}
        </div>
      </div>
      <button type="button" role="switch" aria-checked={wordLookupEnabled}
        onClick={() => { setLookup(null); setWordLookupEnabled(value => !value); }} className={styles.translationSwitch}>
        <span aria-hidden="true" className={styles.switchTrack}><span /></span>{copy.wordLookup}
      </button>
      <button type="button" aria-pressed={showChanges} onClick={() => { setLookup(null); setShowChanges(value => !value); }} className={styles.controlButton}>
        {showChanges ? copy.hideChanges : copy.showChanges}
      </button>
      <label className={styles.focusLabel}>
        <span aria-hidden="true" className={styles.palettePreview}><span /><span /></span>
        {copy.highlightPalette}
        <select value={palette} onChange={event => changePalette(event.target.value)} className={styles.focusSelect}>
          {PALETTES.map(id => <option key={id} value={id}>{copy.highlightPalettes[id]}</option>)}
        </select>
      </label>
      {view === 'segments' && <>
        <button type="button" role="switch" aria-checked={selfTestActive}
          onClick={() => { setLookup(null); toggleSelfTest(); }} className={styles.translationSwitch}>
          <span aria-hidden="true" className={styles.switchTrack}><span /></span>{copy.selfTest}
        </button>
        <button type="button" role="switch" aria-checked={markedOnly} disabled={marked.length === 0 && !markedOnly}
          onClick={() => { setLookup(null); setMarkedOnly(value => !value); }} className={styles.translationSwitch}>
          <span aria-hidden="true" className={styles.switchTrack}><span /></span>{copy.markedOnly} ({marked.length})
        </button>
        <label className={styles.focusLabel}>{copy.focusLabel}
          <select value={focus} onChange={event => setFocus(event.target.value as 'all' | IeltsFocus)} className={styles.focusSelect}>
            <option value="all">{copy.focusAll}</option>
            {FOCUS_ORDER.map(item => <option key={item} value={item}>{IELTS_FOCUS_LABELS[item][locale]}</option>)}
          </select>
        </label>
        <button type="button" aria-pressed={allNotesOpen} className={styles.controlButton} onClick={() => setOpenRows(allNotesOpen ? [] : segments.map((_, index) => index))}>
          {allNotesOpen ? copy.hideNotes : copy.showNotes}
        </button>
      </>}
    </>
  );

  return (
    <div ref={readerRef} className={styles.reader} data-highlight-palette={palette} data-only-high={onlyHigh ? 'true' : 'false'} data-self-test={selfTestActive ? 'true' : 'false'} data-marked-only={markedOnly ? 'true' : 'false'}
      style={{ '--reader-scale': String(FONT_SCALES[fontScale] ?? 1) } as CSSProperties}>
      <div ref={toolbarRef} className={styles.toolbar} data-ielts-toolbar>
        <div className={styles.primaryControls}>
          <div role="group" aria-label={copy.readingMode} className={styles.modeGroup}>
            {(['segments', 'full'] as const).map(mode => <button key={mode} type="button" onClick={() => { setLookup(null); setView(mode); }} aria-pressed={view === mode} className={styles.modeButton}>
              {mode === 'segments' ? copy.viewSegments : copy.viewFull}
            </button>)}
          </div>
          <div className={styles.primaryActions}>
            <button type="button" role="switch" aria-checked={showTranslations} onClick={() => { setLookup(null); setShowTranslations(value => !value); }} className={styles.translationSwitch}>
              <span aria-hidden="true" className={styles.switchTrack}><span /></span>
              {copy.chineseTranslation}
            </button>
            {/* 手机上这些细项收进底部弹层，桌面上仍平铺在工具条里 */}
            <button ref={settingsButtonRef} type="button" className={styles.settingsButton} aria-haspopup="dialog" onClick={() => setSettingsOpen(true)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
                <circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" />
              </svg>
              <span className={styles.settingsLabel}>{copy.readingSettings}</span>
            </button>
          </div>
        </div>
        <div className={styles.secondaryControls}>{secondaryFields}</div>
        {/* 阅读进度线：壳里吸顶时贴在工具条下沿，13k 的长文知道自己读到哪了 */}
        <span aria-hidden="true" className={styles.progress} />
      </div>
      <div className={styles.legend}>
        {showChanges && <>
          {!onlyHigh && <span><span aria-hidden="true" className={styles.removed}>Aa</span> {copy.removedLegend}</span>}
          <span><span aria-hidden="true" className={styles.added}>Aa</span> {copy.addedLegend}</span>
        </>}
        <span className={styles.hintLong}>{wordLookupEnabled ? copy.wordLookupHint : copy.translationHint}</span>
        <span className={styles.hintCompact}>{copy.hintCompact}</span>
      </div>
      {showTranslations && !hasTranslations && <p role="status" className={styles.unavailable}>{copy.translationsUnavailable}</p>}

      {view === 'full' ? (
        <div className={styles.fullEssays}>
          {(onlyHigh ? (['high'] as const) : (['low', 'high'] as const)).map(side => <section key={side} aria-label={side === 'low' ? copy.bandLowFull : copy.bandHighFull} className={styles.fullColumn}>
            <h3 className={styles.columnTitle} data-side={side}>{side === 'low' ? copy.bandLowFull : copy.bandHighFull}</h3>
            {paragraphs.map((indices, paragraphIndex) => <div key={paragraphIndex} className={styles.fullParagraph}>
              {showTranslations && hasTranslations ? indices.map(index => <div key={index} className={styles.bilingualSentence}>
                <p lang="en" className={side === 'low' ? styles.original : styles.revised} data-essay-side={side} data-sentence-index={index}>
                  {renderSentence(differences[index][side], side, index)}
                </p>
                {translation(index, side)}
              </div>) : <p lang="en" className={side === 'low' ? styles.original : styles.revised} data-essay-side={side}>
                {indices.map((index, position) => <Fragment key={index}>{position > 0 ? ' ' : ''}{renderSentence(differences[index][side], side, index)}</Fragment>)}
              </p>}
            </div>)}
          </section>)}
        </div>
      ) : (
        <>
          {markedOnly && marked.length === 0 && <p role="status" className={styles.markedEmpty}>
            <span>{copy.markedEmpty}</span>
            <button type="button" className={styles.controlButton} onClick={() => setMarkedOnly(false)}>{copy.showAllPairs}</button>
          </p>}
          {(!markedOnly || marked.length > 0) && <ol className={styles.paragraphList}>
            {paragraphs.map((indices, paragraphIndex) => {
              const visibleIndices = markedOnly ? indices.filter(index => marked.includes(index)) : indices;
              if (!visibleIndices.length) return null;
              return <li key={paragraphIndex} className={styles.paragraph} data-paragraph-index={paragraphIndex}>
                <header className={styles.paragraphHeader}>
                  <h3>{copy.paragraphLabel(paragraphIndex + 1)}</h3>
                  <span>{copy.sentenceCount(visibleIndices.length)}</span>
                </header>
                {/* 自测模式下收起「本段改写重点」：升级表达本身就是 8 分版的内容，先藏着才考得出来 */}
                {!selfTestActive && !markedOnly && <IeltsExpressionBlocks edits={expressionEditsForParagraph(segments, paragraphIndex + 1)}
                  paragraph={paragraphIndex + 1} locale={locale} focus={focus} onLocate={locateExpression} />}
                <div className={styles.columnHeadings} aria-hidden="true">
                  {!onlyHigh && <span data-side="low">{copy.bandLowFull}</span>}<span data-side="high">{copy.bandHighFull}</span>
                </div>
                {visibleIndices.map(index => {
                  const segment = segments[index];
                  const open = openRows.includes(index);
                  const focused = focus !== 'all' && segment.focus.includes(focus);
                  const noteId = `ielts-note-${index}`;
                  const selfTestHidden = selfTestActive && !revealedPairs.includes(index);
                  const isMarked = marked.includes(index);
                  return <div key={index} id={`ielts-sentence-${index}`} className={styles.sentenceCard} data-focused={focused} data-note-open={open} data-sentence-index={index}
                    data-flash={flashPair === index ? 'true' : undefined} data-marked={isMarked ? 'true' : undefined}
                    data-self-test={selfTestActive ? (selfTestHidden ? 'hidden' : 'revealed') : undefined}>
                    <div className={styles.pairHeader}>
                      <span>{copy.sentenceLabel(index + 1)}</span>
                      <div className={styles.pairActions}>
                        <button type="button" className={styles.markButton} aria-pressed={isMarked}
                          aria-label={`${copy.sentenceLabel(index + 1)} · ${isMarked ? copy.unmarkPair : copy.markPair}`}
                          onClick={() => toggleMark(index)}>
                          <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill={isMarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                            <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4-6.5 4V5.5a1 1 0 0 1 1-1Z" />
                          </svg>
                          {isMarked ? copy.markedLabel : copy.markLabel}
                        </button>
                        <button type="button" ref={element => { noteButtons.current[index] = element; }} className={styles.noteButton} aria-expanded={open} aria-controls={noteId}
                          aria-label={`${copy.sentenceLabel(index + 1)} · ${copy.noteLabel}`}
                          onClick={() => setOpenRows(current => current.includes(index) ? current.filter(item => item !== index) : [...current, index])}>
                          {copy.noteLabel}<span aria-hidden="true">{open ? '−' : '+'}</span>
                        </button>
                      </div>
                    </div>
                    <div className={styles.sentencePair}>
                      {!onlyHigh && <div className={`${styles.englishCell} ${styles.lowCell}`}>
                        <p className={styles.mobileLabel}>{copy.lowLabel}</p>
                        <p lang="en" className={styles.original} data-essay-side="low">{renderSentence(differences[index].low, 'low', index)}</p>
                      </div>}
                      {!onlyHigh && showTranslations && hasTranslations && <div className={`${styles.translationCell} ${styles.lowTranslation}`}>{translation(index, 'low')}</div>}
                      <div className={`${styles.englishCell} ${styles.highCell}`}>
                        <p className={styles.mobileLabel} data-side="high">{copy.highLabel}</p>
                        {selfTestHidden ? (
                          <button type="button" className={styles.selfTestCover} onClick={() => toggleReveal(index, true)}
                            aria-label={`${copy.sentenceLabel(index + 1)} · ${copy.selfTestReveal}`}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" />
                            </svg>
                            <span className={styles.selfTestCoverTitle}>{copy.selfTestReveal}</span>
                            <span className={styles.selfTestCoverHint}>{copy.selfTestCoverHint}</span>
                          </button>
                        ) : <>
                          <p lang="en" className={styles.revised} data-essay-side="high">{renderSentence(differences[index].high, 'high', index)}</p>
                          {selfTestActive && <button type="button" className={styles.selfTestHide} onClick={() => toggleReveal(index, false)}>
                            <span aria-hidden="true">↺</span> {copy.selfTestHide}
                          </button>}
                        </>}
                      </div>
                      {showTranslations && hasTranslations && !selfTestHidden && <div className={`${styles.translationCell} ${styles.highTranslation}`}>{translation(index, 'high')}</div>}
                    </div>
                    <div id={noteId} hidden={!open} className={styles.note}>
                      <div className={styles.focusTags}>{segment.focus.map(item => <span key={item}>{IELTS_FOCUS_LABELS[item][locale]}</span>)}</div>
                      <p>{segment.note[locale]}</p>
                    </div>
                  </div>;
                })}
              </li>;
            })}
          </ol>}
        </>
      )}
      {/* 句对步进器：手机上翻一对不用盲滑，桌面本来就能并排看，不显示 */}
      {view === 'segments' && stepperPairs.length > 0 && (markedOnly || segments.length > 3) && (
        <div className={styles.pairStepper} data-pair-stepper data-stepper-scope={markedOnly ? 'marked' : 'all'}>
          <button type="button" className={styles.pairStepperButton} aria-label={copy.prevSentencePair}
            disabled={stepperPos <= 0} onClick={() => { const target = stepperPairs[stepperPos - 1]; if (target !== undefined) jumpToPair(target); }}>‹</button>
          <span className={styles.pairStepperIndex} aria-label={copy.sentencePairPosition(stepperPos + 1, stepperPairs.length)}>
            {markedOnly && <span className={styles.pairStepperScope}>{copy.filterMarked} · </span>}
            {stepperPos + 1}<span aria-hidden="true"> / </span>{stepperPairs.length}
          </span>
          <button type="button" className={styles.pairStepperButton} aria-label={copy.nextSentencePair}
            disabled={stepperPos >= stepperPairs.length - 1} onClick={() => { const target = stepperPairs[stepperPos + 1]; if (target !== undefined) jumpToPair(target); }}>›</button>
          <span aria-hidden="true" className={styles.pairStepperDivider} />
          <button ref={outlineButtonRef} type="button" className={styles.pairStepperButton} aria-label={copy.outline}
            aria-haspopup="dialog" aria-expanded={outlineOpen} onClick={() => setOutlineOpen(true)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M5 7h14M5 12h14M5 17h9" />
            </svg>
          </button>
        </div>
      )}
      {lookup && <IeltsWordLookupPanel
        key={`${lookup.target.kind}/${lookup.target.slug}/${lookup.target.kind === 'writing' ? `${lookup.target.segmentIndex}/${lookup.target.side}/${lookup.target.wordIndex ?? ''}` : lookup.target.kind === 'listening' ? lookup.target.sentenceIndex : lookup.target.segmentIndex}/${lookup.word}`}
        target={lookup.target} word={lookup.word} locale={locale} anchor={lookup.anchor} onClose={() => setLookup(null)} />}
      {settingsOpen && typeof document !== 'undefined' && createPortal(
        <div className={styles.settingsRoot}>
          <button type="button" className={styles.settingsBackdrop} aria-label={copy.closeSettings} onClick={() => setSettingsOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label={copy.readingSettings} className={styles.settingsSheet}>
            <span aria-hidden="true" className={styles.settingsHandle} />
            <div className={styles.settingsHeader}>
              <h2 className={styles.settingsTitle}>{copy.readingSettings}</h2>
              <button ref={settingsCloseRef} type="button" className={styles.settingsClose} onClick={() => setSettingsOpen(false)} aria-label={copy.closeSettings}>×</button>
            </div>
            <div className={styles.settingsFields}>{secondaryFields}</div>
          </div>
        </div>,
        document.body,
      )}
      {outlineOpen && typeof document !== 'undefined' && createPortal(
        <div className={styles.outlineRoot} data-pair-outline>
          <button type="button" className={styles.outlineBackdrop} aria-label={copy.closeOutline} onClick={() => setOutlineOpen(false)} />
          <div role="dialog" aria-modal="true" aria-label={copy.outline} className={styles.outlineSheet}
            style={outlineDrag ? { transform: `translateY(${outlineDrag}px)`, transition: 'none' } : undefined}>
            <div className={styles.outlineGrip} onPointerDown={outlinePointerDown} onPointerMove={outlinePointerMove}
              onPointerUp={outlinePointerEnd} onPointerCancel={outlinePointerEnd}>
              <span aria-hidden="true" className={styles.outlineHandle} />
              <div className={styles.outlineHeader}>
                <div>
                  <h2 className={styles.outlineTitle}>{copy.outline}</h2>
                  <p className={styles.outlineSummary}>{copy.outlineSummary(outlineParagraphCount, markedOnly ? marked.length : segments.length)}</p>
                </div>
                <button ref={outlineCloseRef} type="button" className={styles.settingsClose} onClick={() => setOutlineOpen(false)} aria-label={copy.closeOutline}>×</button>
              </div>
            </div>
            <ol ref={outlineListRef} className={styles.outlineList}>
              {paragraphs.map((indices, paragraphIndex) => {
                if (markedOnly && !indices.some(index => marked.includes(index))) return null;
                const current = paragraphIndex + 1 === currentParagraph;
                const first = indices[0] ?? 0;
                const last = indices[indices.length - 1] ?? first;
                return <li key={paragraphIndex}>
                  <button type="button" className={styles.outlineRow} aria-current={current ? 'true' : undefined}
                    onClick={() => jumpToParagraph(paragraphIndex)}>
                    <span aria-hidden="true" className={styles.outlineNumber}>{paragraphIndex + 1}</span>
                    <span className={styles.outlineText}>
                      <span className={styles.outlineName}>{copy.paragraphLabel(paragraphIndex + 1)}</span>
                      <span className={styles.outlineMeta}>{copy.pairRange(first + 1, last + 1)}</span>
                    </span>
                    {current && <span className={styles.outlineNow}>{copy.outlineCurrent}</span>}
                  </button>
                </li>;
              })}
            </ol>
            <p className={styles.outlineHint}>{copy.outlineHint}</p>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
