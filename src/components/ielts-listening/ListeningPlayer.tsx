'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIeltsLocalValue } from '../ielts/useIeltsLocalValue';
import { listeningText, type ListeningLocale } from './listening-text';
import styles from './ListeningPlayer.module.css';

/**
 * 听力练习的播放器。
 *
 * 有合成录音时用音频文件（可拖进度、可按句定位）；没有录音时退回浏览器语音逐句朗读，
 * 按每个说话人的目标音色就近匹配系统语音（先按 en-GB / en-AU 这类地区，再退到任意英语）。
 * 两种模式对上层是同一个接口：playFrom(句索引) / stop()。
 */

export interface ListeningPlayerApi {
  playFrom(index: number): void;
  stop(): void;
}

export interface ListeningAudioTrack {
  url: string;
  cues: [number, number][];
  durationSec: number;
}

interface Props {
  audio: ListeningAudioTrack | null;
  /** 每句原文与它应该匹配的音色（edge-tts 音色名，例如 en-GB-SoniaNeural）。 */
  sentences: { text: string; voice: string | null }[];
  locale: ListeningLocale;
  /** 错题重练时从某一句开始，播放键默认按这条起点。 */
  startIndex: number;
  speed: ReturnType<typeof useListeningSpeed>;
  onReady(api: ListeningPlayerApi): void;
  onActive(index: number | null): void;
  /** 开考后已用时（秒），有值时在迷你条上显示，便于边答题边看节奏。 */
  elapsedSec?: number | null;
}

/* 听力语速档位：0.75 给精听逐词跟读，1.25 给考前提速；和播客 App 一样记住上次选择。 */
const RATES = [0.75, 0.9, 1, 1.1, 1.25] as const;
const RATE_KEY = 'ielts:listening-rate';

/** 由练习页持有，重新练习错题时播放器可重建，倍速选择不丢失。 */
export function useListeningSpeed() {
  const [rate, setRate] = useIeltsLocalValue<number>(RATE_KEY,
    raw => RATES.find(value => value === Number(raw)) ?? 1);
  const changeRate = (value: number) => {
    setRate(value);
    try { window.localStorage.setItem(RATE_KEY, String(value)); } catch { /* 存储不可用时保留本页选择 */ }
  };
  return { rate, changeRate };
}

type Notice = 'noSpeech' | 'noVoice' | null;

function voiceRegion(voice: string | null): string | null {
  const match = voice?.match(/^en-(GB|US|AU|CA|IN|IE|NZ|ZA)/i);
  return match ? `en-${match[1].toLowerCase()}` : null;
}

function pickVoice(voices: SpeechSynthesisVoice[], preferred: string | null): SpeechSynthesisVoice | null {
  const region = voiceRegion(preferred);
  const normalized = (lang: string) => lang.replace('_', '-').toLowerCase();
  if (region) {
    const exact = voices.find(item => normalized(item.lang) === region);
    if (exact) return exact;
    const loose = voices.find(item => normalized(item.lang).startsWith(`${region.slice(0, 5)}`));
    if (loose) return loose;
  }
  return voices.find(item => /^en/i.test(item.lang)) ?? null;
}

function formatSeconds(value: number): string {
  const seconds = Math.max(0, Math.round(value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function ListeningPlayer({ audio, sentences, locale, startIndex, speed, onReady, onActive, elapsedSec }: Props) {
  const { rate, changeRate } = speed;
  const copy = listeningText[locale].practice;
  const playerLabel = listeningText[locale].practice.playerLabel;
  const audioRef = useRef<HTMLAudioElement>(null);
  const generation = useRef(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const rateRef = useRef(rate);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [position, setPosition] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [started, setStarted] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [scrubbing, setScrubbing] = useState(false);
  // 迷你条只在用户点过播放（started）后才出现，那时一定在浏览器里，
  // 不需要用 effect 把 document.body 同步进 state。
  const portalHost = typeof document === 'undefined' ? null : document.body;

  /** 当前句既给上层（原文高亮、生词出处），也给迷你条自己用；
   *  两处必须是同一个索引，否则会出现「原文高亮第 3 句、迷你条写第 5 句」。 */
  const reportActive = useCallback((index: number | null) => {
    setActive(index);
    onActive(index);
  }, [onActive]);

  /* 迷你条只在「卡片整块滑出视口」时出现。阈值取 0.55 而不是 0：
   * 卡片还剩一半在屏幕上时冒出一条重复的控件，比没有更碍事。 */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      if (entry) setInView(entry.intersectionRatio >= 0.55);
    }, { threshold: [0, 0.55, 1] });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => { voicesRef.current = voices; }, [voices]);
  useEffect(() => { rateRef.current = rate; const el = audioRef.current; if (el) el.playbackRate = rate; }, [rate]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  const stop = useCallback(() => {
    generation.current += 1;
    setSpeaking(false);
    setBuffering(false);
    setStarted(false);
    reportActive(null);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
      setPosition(0);
    }
  }, [reportActive]);

  const speakFrom = useCallback((start: number) => {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setNotice('noSpeech');
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const run = ++generation.current;
    let cursor = Math.max(0, Math.min(start, sentences.length - 1));
    setNotice(null);
    setSpeaking(true);
    setStarted(true);

    const finish = () => {
      if (run !== generation.current) return;
      setSpeaking(false);
      reportActive(null);
    };
    const speakOne = () => {
      if (run !== generation.current) return;
      if (cursor >= sentences.length) { finish(); return; }
      const sentence = sentences[cursor];
      const utterance = new SpeechSynthesisUtterance(sentence.text);
      const voice = pickVoice(voicesRef.current, sentence.voice);
      if (voicesRef.current.length > 0 && !voice) {
        setNotice('noVoice');
        finish();
        return;
      }
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang ?? 'en-GB';
      utterance.rate = rateRef.current;
      const index = cursor;
      utterance.onend = () => { cursor = index + 1; speakOne(); };
      utterance.onerror = event => {
        if (run !== generation.current) return;
        if (event.error !== 'interrupted' && event.error !== 'canceled') setNotice('noVoice');
        finish();
      };
      reportActive(index);
      synth.speak(utterance);
    };
    speakOne();
  }, [reportActive, sentences]);

  const playFrom = useCallback((index: number) => {
    setNotice(null);
    if (!audio) { speakFrom(index); return; }
    const el = audioRef.current;
    if (!el) return;
    setStarted(true);
    el.currentTime = Math.max(0, (audio.cues[index]?.[0] ?? 0) - 0.2);
    el.playbackRate = rateRef.current;
    void el.play().catch(() => undefined);
  }, [audio, speakFrom]);

  const api = useMemo<ListeningPlayerApi>(() => ({ playFrom, stop }), [playFrom, stop]);
  useEffect(() => { onReady(api); }, [api, onReady]);
  useEffect(() => () => {
    generation.current += 1;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    audioRef.current?.pause();
  }, []);

  const toggle = () => {
    if (!audio) {
      if (speaking) stop(); else playFrom(startIndex);
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      if (el.currentTime === 0 || el.ended) { playFrom(startIndex); return; }
      setStarted(true);
      if (el.readyState < 3) setBuffering(true);
      void el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  };

  const total = audio?.durationSec ?? 0;
  const percent = total > 0 ? Math.min(100, Math.max(0, (position / total) * 100)) : 0;
  const mini = started && !inView && Boolean(portalHost);
  const timeText = audio ? `${formatSeconds(position)} / ${formatSeconds(total)}` : '';
  const currentLine = active != null ? sentences[active]?.text ?? '' : '';
  /* 左右滑切句：和视频/音乐 App 一个手势方向——左滑下一句、右滑上一句。
   * 滑完 400ms 内屏蔽点击，否则抬手那一下顺带触发「回到播放器」。 */
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swipedAt = useRef(0);
  const scrubRef = useRef<HTMLDivElement>(null);
  const tapTimer = useRef<number | null>(null);
  const lastTap = useRef(0);

  /* 进度条拖动：只在顶部那条 14px 的触控带上生效，
   * 这样「左右滑切句」和「拖进度」不会抢同一个手势。 */
  const seekTo = (clientX: number) => {
    const el = scrubRef.current;
    const track = audioRef.current;
    const duration = audio?.durationSec ?? 0;
    if (!el || !track || duration <= 0) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    track.currentTime = ratio * duration;
    setPosition(ratio * duration);
  };

  const rewind = () => {
    const track = audioRef.current;
    if (!track) return;
    track.currentTime = Math.max(0, track.currentTime - 5);
    setPosition(track.currentTime);
    setAnnounce(copy.rewind5);
  };

  /* 单击回播放器、双击后退 5 秒：单击要等 280ms 再执行，
   * 否则第二次点按时页面已经滚走了，双击永远收不到。 */
  const handleTextTap = (event: React.MouseEvent) => {
    const now = event.timeStamp;
    if (now - lastTap.current < 320) {
      lastTap.current = 0;
      if (tapTimer.current) { window.clearTimeout(tapTimer.current); tapTimer.current = null; }
      rewind();
      return;
    }
    lastTap.current = now;
    tapTimer.current = window.setTimeout(() => {
      tapTimer.current = null;
      backToPlayer(now + 280);
    }, 280);
  };
  const backToPlayer = (now: number) => {
    if (now - swipedAt.current < 400) return;
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const onMiniTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const onMiniTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const base = active ?? startIndex;
    const next = Math.max(0, Math.min(sentences.length - 1, base + (dx < 0 ? 1 : -1)));
    if (next === base) return;
    swipedAt.current = event.timeStamp;
    playFrom(next);
    setAnnounce(copy.sentenceNo(next + 1));
  };

  /* 迷你条浮在底栏之上，回顶钮原来正好占着这一条（bottom 68px），
   * 得让它再往上挪一格，否则两颗圆钮叠在一起。 */
  useEffect(() => {
    const root = document.documentElement;
    if (mini) root.dataset.listeningMini = 'on';
    else delete root.dataset.listeningMini;
    return () => { delete root.dataset.listeningMini; };
  }, [mini]);

  return <section ref={sectionRef} aria-label={playerLabel} className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 sm:p-5">
    {audio ? <audio
      ref={audioRef}
      src={audio.url}
      preload="metadata"
      onPlay={() => setSpeaking(true)}
      onPause={() => { setSpeaking(false); setBuffering(false); }}
      onPlaying={() => setBuffering(false)}
      onCanPlay={() => setBuffering(false)}
      onWaiting={() => setBuffering(true)}
      onEnded={() => { setSpeaking(false); setBuffering(false); setStarted(false); reportActive(null); }}
      onTimeUpdate={event => {
        const time = event.currentTarget.currentTime;
        setPosition(time);
        const index = audio.cues.findIndex(([start, end]) => time >= start - 0.05 && time <= end + 0.05);
        reportActive(index >= 0 ? index : null);
      }}
      onLoadedMetadata={() => { const el = audioRef.current; if (el) el.playbackRate = rateRef.current; }}
    /> : null}
    {/* 手机上的播放器按「一颗大按钮 + 一条进度 + 两个小控件」排：
     * 原来四个文字按钮会在 390px 里折成三行（播放/停止、语速、进度），
     * 手指要先找按钮再找进度。现在是单向从左到右的操作顺序。 */}
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={toggle}
        aria-label={speaking ? copy.pause : copy.play}
        aria-busy={buffering || undefined}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-500 text-white shadow-[0_6px_18px_-10px_rgba(139,92,246,1)] transition-[transform,background-color] active:scale-95 active:bg-violet-400"
      >
        {speaking ? (buffering ? <BufferIcon /> : <PauseIcon />) : <PlayIcon />}
      </button>
      {audio ? (
        <input
          type="range"
          min={0}
          max={Math.max(1, Math.round(total))}
          step={1}
          value={Math.min(Math.round(position), Math.max(1, Math.round(total)))}
          onChange={event => { const el = audioRef.current; if (!el) return; el.currentTime = Number(event.target.value); setPosition(Number(event.target.value)); }}
          aria-label={playerLabel}
          aria-valuetext={`${formatSeconds(position)} / ${formatSeconds(total)}`}
          className={`${styles.range} min-w-0 flex-1`}
          style={{ '--p': `${percent}%` } as React.CSSProperties}
        />
      ) : (
        <p className="min-w-0 flex-1 t-footnote leading-5 text-white/50">{copy.readAloudNotice}</p>
      )}
      <button
        type="button"
        onClick={stop}
        aria-label={copy.stop}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors active:bg-white/10"
      >
        <StopIcon />
      </button>
    </div>
    <div className="mt-1 flex items-center justify-between gap-3 pl-14">
      <span className="t-footnote tabular-nums text-white/35">
        <span className="text-white/85">{audio ? formatSeconds(position) : ''}</span>
        {audio ? ` / ${formatSeconds(total)}` : ''}
      </span>
      <label className="relative inline-flex items-center">
        <span className="sr-only">{copy.speed}</span>
        <select
          value={rate}
          onChange={event => changeRate(Number(event.target.value))}
          className={`${styles.speed} appearance-none rounded-full border border-white/15 bg-black/50 pl-2.5 pr-6 tabular-nums text-white/85`}
        >
          {RATES.map(value => <option key={value} value={value}>{value}×</option>)}
        </select>
        <ChevronIcon />
      </label>
    </div>
    {startIndex > 0 && <button type="button" onClick={() => playFrom(startIndex)} className="mt-2 inline-flex min-h-11 items-center rounded-xl border border-white/15 px-3 text-sm text-white/80">
      {copy.startFrom(startIndex + 1)}
    </button>}
    {audio ? <p className="mt-1 t-footnote leading-5 text-white/45">{copy.audioSynthetic}</p> : null}
    {notice && <p role="alert" className="mt-1 t-footnote text-amber-200">{notice === 'noSpeech' ? copy.noSpeech : copy.noVoice}</p>}

    {/* 迷你播放条：滑到题目区继续听时，控件跟着走。
     * 参考的是 AntennaPod / Apple Podcasts 那一套——条上只留暂停、当前句和时间，
     * 点条身回到完整播放器；桌面上不渲染（md:hidden），免得和固定头尾撞。 */}
    {mini && portalHost ? createPortal(
      <div data-mini-player role="group" aria-label={copy.miniPlayer}
        onTouchStart={onMiniTouchStart} onTouchEnd={onMiniTouchEnd}
        className="fixed inset-x-2 z-[45] md:hidden" style={{ bottom: 'calc(env(safe-area-inset-bottom) + 3.95rem)' }}>
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#141017] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.95)]">
          <div ref={scrubRef} role="slider" tabIndex={audio ? 0 : -1}
            aria-label={audio ? copy.seek : undefined} aria-valuemin={0} aria-valuemax={Math.max(1, Math.round(total))}
            aria-valuenow={Math.min(Math.round(position), Math.max(1, Math.round(total)))}
            aria-valuetext={`${formatSeconds(position)} / ${formatSeconds(total)}`}
            onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}
            onPointerDown={event => { if (!audio) return; event.currentTarget.setPointerCapture(event.pointerId); setScrubbing(true); seekTo(event.clientX); }}
            onPointerMove={event => { if (scrubbing) seekTo(event.clientX); }}
            onPointerUp={() => setScrubbing(false)}
            onPointerCancel={() => setScrubbing(false)}
            onKeyDown={event => {
              const track = audioRef.current;
              if (!track) return;
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                track.currentTime = Math.min(total, Math.max(0, track.currentTime + (event.key === 'ArrowLeft' ? -5 : 5)));
                setPosition(track.currentTime);
              }
            }}
            className="relative h-3.5 touch-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-violet-300/60">
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white/12" />
            {audio ? <span aria-hidden="true" className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-[var(--site-accent)]" style={{ width: `${percent}%` }} /> : null}
            {audio ? <span aria-hidden="true" className={`absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-white shadow ${scrubbing ? 'opacity-100' : 'opacity-0'} transition-opacity`} style={{ left: `calc(${percent}% - 5px)` }} /> : null}
          </div>
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <button type="button" onClick={toggle} aria-label={speaking ? copy.pause : copy.play}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-violet-500 text-white active:scale-95">
              {speaking ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button type="button" onClick={handleTextTap} className="min-w-0 flex-1 text-left">
              <p className="truncate text-[13px] leading-5 text-white/85">{speaking ? (currentLine || copy.playingNow) : copy.miniPaused}</p>
              {audio ? <p className="truncate t-footnote tabular-nums text-white/45">{timeText}{elapsedSec ? ` · ${copy.elapsedInline(formatSeconds(elapsedSec))}` : ''} · {copy.rewindHint}</p> : null}
            </button>
            <button type="button" onClick={event => backToPlayer(event.timeStamp)} aria-label={copy.backToPlayer}
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-white/55 active:bg-white/10">
              <ChevronUpIcon />
            </button>
          </div>
        </div>
        <p aria-live="polite" className="sr-only">{announce}</p>
      </div>, portalHost) : null}
  </section>;
}

function PlayIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-5 w-5"><path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor" /></svg>;
}

function PauseIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" /><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" /></svg>;
}

function StopIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor" /></svg>;
}

function BufferIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-5 w-5 ${styles.spinner}`}>
    <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.4" />
    <path d="M12 4a8 8 0 0 1 8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>;
}

function ChevronUpIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4"><path d="M6 14.5 12 9l6 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ChevronIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-2 h-3 w-3 text-white/45"><path d="M6 9.5 12 15l6-5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}