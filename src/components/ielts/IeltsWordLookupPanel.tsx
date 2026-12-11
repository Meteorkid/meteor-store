'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { WordLookupResultSchema, type WordLookupResult } from '@/lib/ielts/word-lookup';
import VocabularySaveAction from '@/components/study/VocabularySaveAction';
import type { WordLookupAiConfig } from '@/lib/ielts/word-lookup-config';
import { readWordLookupConfig } from '@/lib/ielts/word-lookup-config-storage';
import WordLookupSettings from './WordLookupSettings';
import styles from './IeltsWordLookupPanel.module.css';

/** 被点词来自哪里：雅思写作对照句、听力原文，或辩论文稿的某一段。 */
export type IeltsLookupTarget =
  | { kind: 'writing'; slug: string; segmentIndex: number; side: 'low' | 'high'; wordIndex?: number }
  | { kind: 'listening'; slug: string; sentenceIndex: number }
  | { kind: 'debate'; slug: string; segmentIndex: number; wordIndex?: number };

interface Props {
  target: IeltsLookupTarget;
  word: string;
  locale: 'zh' | 'en';
  anchor: HTMLElement;
  onClose: () => void;
}

type LookupError = 'invalid' | 'not_found' | 'rate_limited' | 'unavailable' | 'timeout'
  | 'config_required' | 'auth' | 'provider_error';
type LookupState = { key: string } & ({ status: 'success'; result: WordLookupResult } | { status: 'error'; error: LookupError });
type SpeechStatus = 'speaking' | 'done' | 'unsupported' | 'no_voice' | 'error';
const REQUEST_TIMEOUT_MS = 12_500;
const copy = {
  zh: {
    title: '词语释义', close: '关闭词语释义', loading: '正在查询当前句中的意思…', retry: '重试 / Retry',
    pronunciation: '发音', uk: '英', us: '美', lemma: '原形', partOfSpeech: '词性',
    meaning: '语境义', context: '当前句语境义', basicSense: '基础词典常用义',
    definition: '英文释义', usage: '用法',
    lesson: '本文词汇', dictionary: '基础词典', dictionaryContext: '基础词典 + 本站语境',
    ai: 'AI 语境释义', speak: '朗读 / Listen', settings: '模型设置',
    openSettings: '配置自己的模型', fixSettings: '检查模型设置', completeWithKey: '配置自己的 API Key，补全音标和英文释义',
    contextWithKey: '这是基础词典的常用义；配置自己的模型，可查看这个词在当前句中的语境义。',
    contextUnavailable: '当前模型未返回结果，这是基础词典的常用义；检查模型设置后可查看当前句中的语境义。',
    contextFromAlignment: '当前句语境义来自本站逐词对齐；配置自己的模型可获得 AI 语境释义和第二层义项。',
    incomplete: '模型未返回完整信息，打开模型设置',
    errors: {
      invalid: '这个词暂时无法查询，请重新点选正文中的英文词。',
      not_found: '当前内容暂不可查词，仍可阅读已有的学习笔记。',
      rate_limited: '查询较频繁，请稍后重试。',
      unavailable: '释义暂时不可用，请稍后重试。',
      timeout: '查询超时，请重试。',
      config_required: '请先配置自己的 API Key 和模型，再查词。',
      auth: 'API Key 无效、已过期或余额不足，请检查模型设置。',
      provider_error: '模型名、接口地址或接口不兼容，请检查模型设置。',
    },
    speech: {
      speaking: '正在朗读…', done: '朗读结束', unsupported: '当前浏览器不支持朗读。',
      no_voice: '暂未找到可用的英语语音，请稍后重试或检查设备语音设置。',
      error: '朗读失败，请重试或检查设备语音设置。',
    },
  },
  en: {
    title: 'Word meaning', close: 'Close word meaning', loading: 'Looking up the meaning in this sentence…', retry: 'Retry',
    pronunciation: 'Pronunciation', uk: 'UK', us: 'US', lemma: 'Base form',
    partOfSpeech: 'Part of speech', meaning: 'Contextual meanings', context: 'Meaning in this sentence', basicSense: 'General dictionary sense',
    definition: 'English definition', usage: 'Usage',
    lesson: 'Lesson vocabulary', dictionary: 'Basic dictionary', dictionaryContext: 'Dictionary + site context',
    ai: 'AI contextual meaning', speak: 'Read aloud', settings: 'Model settings',
    openSettings: 'Set up your own model', fixSettings: 'Check model settings', completeWithKey: 'Add your own API key to complete phonetics and the English definition',
    contextWithKey: 'This is a general dictionary sense. Add your own model to see what it means in this sentence.',
    contextUnavailable: 'The model returned no result. This is a general dictionary sense; check model settings for the meaning in this sentence.',
    contextFromAlignment: 'The meaning in this sentence comes from this site’s word alignment. Add your own model for an AI contextual meaning and a second sense.',
    incomplete: 'The model returned incomplete details. Open model settings.',
    errors: {
      invalid: 'This word cannot be looked up. Select an English word in the text again.',
      not_found: 'Word lookup is unavailable for this content. Existing study notes remain readable.',
      rate_limited: 'Too many lookups. Please try again shortly.',
      unavailable: 'Word meanings are temporarily unavailable. Please try again.',
      timeout: 'The lookup timed out. Please try again.',
      config_required: 'Set up your own API key and model before looking up words.',
      auth: 'The API key is invalid, expired, or out of credit. Check the model settings.',
      provider_error: 'The model name or endpoint is incompatible. Check the model settings.',
    },
    speech: {
      speaking: 'Reading aloud…', done: 'Finished reading', unsupported: 'This browser does not support speech playback.',
      no_voice: 'No English voice is available yet. Try again shortly or check your device speech settings.',
      error: 'Speech playback failed. Try again or check your device speech settings.',
    },
  },
};

/** 模型可能省略斜杠；展示时统一成 /.../，已有方括号音标保持原样。 */
function formatPhonetic(value?: string): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (/^\/.*\/$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\/|\/$/g, '')}/`;
}

function responseError(body: unknown, status: number): LookupError {
  const code = body && typeof body === 'object' && 'error' in body ? body.error : undefined;
  if (code === 'invalid' || code === 'not_found' || code === 'rate_limited' || code === 'unavailable' || code === 'timeout'
    || code === 'config_required' || code === 'auth' || code === 'provider_error') return code;
  if (status === 400 || status === 403) return 'invalid';
  if (status === 401) return 'auth';
  if (status === 404) return 'not_found';
  if (status === 429) return 'rate_limited';
  if (status === 408 || status === 504) return 'timeout';
  return 'unavailable';
}

/** 非模态浮层：正文仍能点选其它词，不锁滚动、不截留 Tab。 */
export default function IeltsWordLookupPanel({ target, word, locale, anchor, onClose }: Props) {
  const text = copy[locale];
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closedRef = useRef(false);
  const controllerRef = useRef<AbortController | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [lookup, setLookup] = useState<LookupState | null>(null);
  const [speech, setSpeech] = useState<{ key: string; status: SpeechStatus } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aiConfig, setAiConfig] = useState<WordLookupAiConfig | null>(() => readWordLookupConfig());
  const endpoint = target.kind === 'writing'
    ? '/api/ielts/word-lookup'
    : target.kind === 'listening' ? '/api/ielts/listening/word-lookup' : '/api/debate/word-lookup';
  const body = JSON.stringify({
    ...(target.kind === 'writing'
      ? { slug: target.slug, segmentIndex: target.segmentIndex, side: target.side, ...(target.wordIndex != null ? { wordIndex: target.wordIndex } : {}), word }
      : target.kind === 'listening'
        ? { slug: target.slug, sentenceIndex: target.sentenceIndex, word }
        : { slug: target.slug, segmentIndex: target.segmentIndex, ...(target.wordIndex != null ? { wordIndex: target.wordIndex } : {}), word }),
    ...(aiConfig ? { ai: aiConfig } : {}),
  });
  const returnTo = target.kind === 'writing'
    ? `/study/ielts/${target.slug}`
    : target.kind === 'listening'
      ? `/study/ielts/listening/${target.slug}#sentence-${target.sentenceIndex + 1}`
      : `/study/debate/${target.slug}#segment-${target.segmentIndex + 1}`;
  const requestKey = target.kind === 'writing'
    ? `writing/${target.slug}/${target.segmentIndex}/${target.side}/${target.wordIndex ?? ''}/${word}`
    : target.kind === 'listening'
      ? `listening/${target.slug}/${target.sentenceIndex}/${word}`
      : `debate/${target.slug}/${target.segmentIndex}/${target.wordIndex ?? ''}/${word}`;
  const state = lookup?.key === requestKey ? lookup : null;
  const result = state?.status === 'success' ? state.result : null;

  const stopSpeech = useCallback(() => {
    const utterance = utteranceRef.current;
    if (!utterance) return;
    utterance.onend = null;
    utterance.onerror = null;
    utteranceRef.current = null;
    window.speechSynthesis.cancel();
  }, []);

  const closePanel = useCallback((restoreFocus = true) => {
    if (closedRef.current) return;
    closedRef.current = true;
    controllerRef.current?.abort();
    stopSpeech();
    onClose();
    if (restoreFocus && anchor.isConnected) anchor.focus({ preventScroll: true });
  }, [anchor, onClose, stopSpeech]);

  useEffect(() => {
    let active = true;
    let timedOut = false;
    closedRef.current = false;
    const controller = new AbortController();
    controllerRef.current = controller;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
      if (active && !closedRef.current) setLookup({ key: requestKey, status: 'error', error: 'timeout' });
    }, REQUEST_TIMEOUT_MS);

    void fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 写作接口用版本头区分新旧客户端；听力接口没有旧客户端，直接返回凭据。
        ...(target.kind === 'writing' ? { 'X-Ielts-Lookup-Version': '2' } : {}),
      },
      body,
      signal: controller.signal,
      cache: 'no-store',
    }).then(async response => {
      const answer: unknown = await response.json();
      if (!active || closedRef.current || controller.signal.aborted) return;
      if (!response.ok) {
        setLookup({ key: requestKey, status: 'error', error: responseError(answer, response.status) });
        return;
      }
      const parsed = WordLookupResultSchema.safeParse(answer);
      setLookup(parsed.success
        ? { key: requestKey, status: 'success', result: parsed.data }
        : { key: requestKey, status: 'error', error: 'unavailable' });
    }).catch(() => {
      if (active && !closedRef.current) setLookup({ key: requestKey, status: 'error', error: timedOut ? 'timeout' : 'unavailable' });
    }).finally(() => window.clearTimeout(timer));

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
      if (controllerRef.current === controller) controllerRef.current = null;
    };
  }, [endpoint, body, requestKey, attempt, target.kind]);

  const positionPanel = useCallback(() => {
    const panel = panelRef.current;
    if (!panel || window.innerWidth <= 640) return;
    const margin = 12;
    const gap = 8;
    const rect = anchor.getBoundingClientRect();
    const below = Math.max(0, window.innerHeight - rect.bottom - gap - margin);
    const above = Math.max(0, rect.top - gap - margin);
    const placeBelow = below >= panel.offsetHeight || below >= above;
    const room = Math.max(160, placeBelow ? below : above);
    const maxHeight = Math.min(480, room, window.innerHeight - margin * 2);
    panel.style.setProperty('--lookup-max-height', `${maxHeight}px`);
    const height = Math.min(panel.offsetHeight, maxHeight);
    const top = placeBelow ? rect.bottom + gap : rect.top - height - gap;
    panel.style.setProperty('--lookup-top', `${Math.max(margin, Math.min(top, window.innerHeight - height - margin))}px`);
    panel.style.setProperty('--lookup-left', `${Math.max(margin, Math.min(rect.left, window.innerWidth - panel.offsetWidth - margin))}px`);
  }, [anchor]);

  /** 手机上词在屏幕下半截时会被面板挡住：把正文往上顶一点，让被点的词留在面板上方。 */
  const keepAnchorVisible = useCallback(() => {
    const panel = panelRef.current;
    if (!panel || window.innerWidth > 640) return;
    const rect = anchor.getBoundingClientRect();
    const panelTop = panel.getBoundingClientRect().top;
    if (rect.bottom > panelTop - 12) {
      window.scrollBy({ top: Math.round(rect.bottom - panelTop + 28), behavior: 'smooth' });
    }
  }, [anchor]);

  useLayoutEffect(() => {
    positionPanel();
    keepAnchorVisible();
  }, [positionPanel, keepAnchorVisible, requestKey, state, speech]);

  // 释义回来后面板会变高，可能又把词盖住；只在变高时补一次滚动。
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || window.innerWidth > 640) return;
    let height = panel.offsetHeight;
    const observer = new ResizeObserver(() => {
      const next = panel.offsetHeight;
      if (next <= height) { height = next; return; }
      height = next;
      keepAnchorVisible();
    });
    observer.observe(panel);
    return () => observer.disconnect();
  }, [keepAnchorVisible]);

  useEffect(() => {
    // 窄屏把焦点给面板本身：点按打开时不该在关闭键上留一圈焦点环，
    // 读屏仍然会念出 dialog 的标题；桌面保持聚焦关闭键，键盘用户少按一次 Tab。
    if (window.innerWidth <= 640) panelRef.current?.focus({ preventScroll: true });
    else closeRef.current?.focus({ preventScroll: true });
    return stopSpeech;
  }, [anchor, requestKey, stopSpeech]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node) || panelRef.current?.contains(target)) return;
      // 让正文自己的 click 接管切词，不能在 pointerdown 抢回旧词焦点。
      if (target instanceof Element && target.closest('[data-lookup-word]')) return;
      closePanel();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || settingsOpen) return;
      event.preventDefault();
      closePanel();
    };
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
      // 点词前的自动定位也会延后派发 scroll；跟随锚点即可，不能误关刚打开的释义。
      positionPanel();
    };
    const onResize = () => positionPanel();
    const onSearchOpen = () => closePanel(false);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    window.addEventListener('spotlight:open', onSearchOpen, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('spotlight:open', onSearchOpen, true);
    };
  }, [closePanel, positionPanel, settingsOpen]);

  function readAloud() {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setSpeech({ key: requestKey, status: 'unsupported' });
      return;
    }
    stopSpeech();
    try {
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(item => /^en[-_]US$/i.test(item.lang)) ?? voices.find(item => /^en(?:[-_]|$)/i.test(item.lang));
      if (!voice) {
        setSpeech({ key: requestKey, status: 'no_voice' });
        return;
      }
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.voice = voice;
      utterance.onend = () => {
        if (utteranceRef.current !== utterance || closedRef.current) return;
        utteranceRef.current = null;
        setSpeech({ key: requestKey, status: 'done' });
      };
      utterance.onerror = () => {
        if (utteranceRef.current !== utterance || closedRef.current) return;
        utteranceRef.current = null;
        setSpeech({ key: requestKey, status: 'error' });
      };
      utteranceRef.current = utterance;
      setSpeech({ key: requestKey, status: 'speaking' });
      window.speechSynthesis.speak(utterance);
    } catch {
      stopSpeech();
      setSpeech({ key: requestKey, status: 'error' });
    }
  }

  const panel = <div ref={panelRef} role="dialog" aria-modal="false" aria-labelledby={titleId} className={`${styles.panel} glass-lg`} tabIndex={-1} data-word-lookup-panel>
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>{text.title}</p>
        <h3 id={titleId} className={styles.word} lang="en">{word}</h3>
      </div>
      <button ref={closeRef} type="button" onClick={() => closePanel()} aria-label={text.close} className={styles.closeButton}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
    </header>
    <div className={styles.content} aria-busy={!state}>
      {!state && <p role="status" className={styles.status}>{text.loading}</p>}
      {state?.status === 'error' && <div>
        <p role="alert" className={styles.status}>{text.errors[state.error]}</p>
        <div className={styles.footerActions}>
          {state.error !== 'config_required' && state.error !== 'auth' && state.error !== 'provider_error' &&
            <button type="button" className={styles.actionButton} onClick={() => { setLookup(null); setAttempt(value => value + 1); }}>{text.retry}</button>}
          {(state.error === 'config_required' || state.error === 'auth' || state.error === 'provider_error') &&
            <button type="button" className={styles.actionButton} onClick={() => setSettingsOpen(true)}>{state.error === 'config_required' ? text.openSettings : text.fixSettings}</button>}
        </div>
      </div>}
      {result && <>
        <span className={styles.source}>
          {result.entry.contextZh && result.source === 'dictionary' ? text.dictionaryContext : text[result.source]}
        </span>
        <dl className={styles.meaning}>
          {(result.entry.phoneticUk || result.entry.phoneticUs) && <div>
            <dt>{text.pronunciation}</dt>
            <dd className={styles.phonetics}>
              {result.entry.phoneticUk && <span><span className={styles.phoneticTag}>{text.uk}</span>{formatPhonetic(result.entry.phoneticUk)}</span>}
              {result.entry.phoneticUs && <span><span className={styles.phoneticTag}>{text.us}</span>{formatPhonetic(result.entry.phoneticUs)}</span>}
            </dd>
          </div>}
          {result.entry.lemma.toLowerCase() !== word.toLowerCase() && <div><dt>{text.lemma}</dt><dd lang="en">{result.entry.lemma}</dd></div>}
          <div><dt>{text.partOfSpeech}</dt><dd>{result.entry.partOfSpeech}</dd></div>
          {result.entry.contextZh ? <>
            <div>
              <dt>{text.context}</dt>
              <dd lang="zh">{result.entry.contextZh}</dd>
            </div>
            {result.entry.contextZh !== result.entry.meaningZh && <div>
              <dt>{text.basicSense}</dt>
              <dd lang="zh">
                <ol className={styles.senses}>
                  <li>{result.entry.meaningZh}</li>
                  {result.entry.meaningZh2 && result.entry.meaningZh2 !== result.entry.meaningZh && <li>{result.entry.meaningZh2}</li>}
                </ol>
              </dd>
            </div>}
          </> : <div>
            <dt>{text.meaning}</dt>
            <dd lang="zh">
              <ol className={styles.senses}>
                <li>{result.entry.meaningZh}</li>
                {result.entry.meaningZh2 && result.entry.meaningZh2 !== result.entry.meaningZh && <li>{result.entry.meaningZh2}</li>}
              </ol>
            </dd>
          </div>}
          {result.entry.definitionEn && <div><dt>{text.definition}</dt><dd lang="en">{result.entry.definitionEn}</dd></div>}
          {result.entry.usageZh && <div><dt>{text.usage}</dt><dd lang="zh">{result.entry.usageZh}</dd></div>}
        </dl>
        {!result.entry.phoneticUk && <button type="button" className={styles.configHint} onClick={() => setSettingsOpen(true)}>
          {aiConfig ? text.incomplete : text.completeWithKey}
        </button>}
        <VocabularySaveAction saveToken={result.saveToken} sourceKey={result.sourceKey} returnTo={returnTo} locale={locale} bilingual={locale === 'zh'} />
        {result.source === 'dictionary' && <button type="button" className={styles.configHint} onClick={() => setSettingsOpen(true)}>
          {result.entry.contextZh
            ? text.contextFromAlignment
            : aiConfig ? text.contextUnavailable : text.contextWithKey}
        </button>}
      </>}
    </div>
    <footer className={styles.footer}>
      <div className={styles.footerActions}>
        <button type="button" className={styles.actionButton} onClick={readAloud}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></svg>
          {text.speak}
        </button>
        <button type="button" className={styles.actionButton} onClick={() => setSettingsOpen(true)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.14.6.7 1 1.56 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" /></svg>
          {text.settings}
        </button>
      </div>
      <p role="status" className={styles.speechStatus}>{speech?.key === requestKey ? text.speech[speech.status] : ''}</p>
    </footer>
    {settingsOpen && <WordLookupSettings
      locale={locale}
      initial={aiConfig}
      onClose={() => setSettingsOpen(false)}
      onSaved={config => { setAiConfig(config); setLookup(null); setAttempt(value => value + 1); }}
      onCleared={() => { setAiConfig(null); setLookup(null); setAttempt(value => value + 1); }}
    />}
  </div>;

  return typeof document === 'undefined' ? panel : createPortal(panel, document.body);
}
