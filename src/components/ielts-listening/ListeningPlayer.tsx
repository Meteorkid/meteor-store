'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  onReady(api: ListeningPlayerApi): void;
  onActive(index: number | null): void;
}

const RATES = [0.9, 1, 1.1] as const;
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

export default function ListeningPlayer({ audio, sentences, locale, startIndex, onReady, onActive }: Props) {
  const copy = listeningText[locale].practice;
  const playerLabel = listeningText[locale].practice.playerLabel;
  const audioRef = useRef<HTMLAudioElement>(null);
  const generation = useRef(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const rateRef = useRef(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [rate, setRate] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [position, setPosition] = useState(0);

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
    onActive(null);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
      setPosition(0);
    }
  }, [onActive]);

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

    const finish = () => {
      if (run !== generation.current) return;
      setSpeaking(false);
      onActive(null);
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
      onActive(index);
      synth.speak(utterance);
    };
    speakOne();
  }, [onActive, sentences]);

  const playFrom = useCallback((index: number) => {
    setNotice(null);
    if (!audio) { speakFrom(index); return; }
    const el = audioRef.current;
    if (!el) return;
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
      if (el.readyState < 3) setBuffering(true);
      void el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  };

  const total = audio?.durationSec ?? 0;
  const percent = total > 0 ? Math.min(100, Math.max(0, (position / total) * 100)) : 0;

  return <section aria-label={playerLabel} className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 sm:p-5">
    {audio ? <audio
      ref={audioRef}
      src={audio.url}
      preload="metadata"
      onPlay={() => setSpeaking(true)}
      onPause={() => { setSpeaking(false); setBuffering(false); }}
      onPlaying={() => setBuffering(false)}
      onCanPlay={() => setBuffering(false)}
      onWaiting={() => setBuffering(true)}
      onEnded={() => { setSpeaking(false); setBuffering(false); onActive(null); }}
      onTimeUpdate={event => {
        const time = event.currentTarget.currentTime;
        setPosition(time);
        const index = audio.cues.findIndex(([start, end]) => time >= start - 0.05 && time <= end + 0.05);
        onActive(index >= 0 ? index : null);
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
          onChange={event => setRate(Number(event.target.value))}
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

function ChevronIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-2 h-3 w-3 text-white/45"><path d="M6 9.5 12 15l6-5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}