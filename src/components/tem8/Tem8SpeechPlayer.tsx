'use client';

import { useEffect, useRef, useState } from 'react';
import type { Tem8Locale, Tem8ScriptLine } from '@/lib/tem8/types';
import { tem8Text } from './tem8-text';

type Props = {
  lines: Tem8ScriptLine[];
  locale: Tem8Locale;
  audioUrl?: string;
};

/**
 * 听力播放器。
 *
 * 有正式录音时直接播 audio；没有录音时用浏览器 SpeechSynthesis 逐句朗读，
 * 避免长句被 Chrome 截断。朗读不会把原文显示在屏幕上。
 */
export default function Tem8SpeechPlayer({ lines, locale, audioUrl }: Props) {
  const copy = tem8Text[locale];
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const queueRef = useRef<string[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const stoppedRef = useRef(false);

  useEffect(() => {
    return () => {
      stoppedRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [audioUrl]);

  function speakAt(index: number) {
    if (stoppedRef.current || index >= queueRef.current.length) {
      setSpeaking(false);
      return;
    }
    const text = queueRef.current[index];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(voice => voice.lang === 'en-US') ?? voices.find(voice => voice.lang.startsWith('en'));
    if (preferred) utterance.voice = preferred;
    utterance.onend = () => speakAt(index + 1);
    utterance.onerror = () => setSpeaking(false);
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function start() {
    if (audioUrl) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    stoppedRef.current = false;
    window.speechSynthesis.cancel();
    queueRef.current = lines
      .flatMap(line => line.text.match(/[^.!?]+[.!?]+["'”’]?|\S+$/g) ?? [line.text])
      .map(part => part.trim())
      .filter(Boolean);
    setSpeaking(true);
    window.setTimeout(() => speakAt(0), 60);
  }

  function stop() {
    stoppedRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  if (audioUrl) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
        <audio controls preload="metadata" src={audioUrl} className="w-full">
          <track kind="captions" />
        </audio>
      </div>
    );
  }

  if (!supported) {
    return <p className="text-xs text-amber-200/80">{copy.audioUnsupported}</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/10 bg-black/30 p-3">
      <button
        type="button"
        onClick={speaking ? stop : start}
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-violet-300/40 bg-violet-400/15 px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-400/25"
      >
        <span aria-hidden="true" className="text-base leading-none">{speaking ? '■' : '▶'}</span>
        {speaking ? copy.stopAudio : copy.playAudio}
      </button>
      <span className="text-xs text-white/45">{speaking ? '···' : 'TTS'}</span>
    </div>
  );
}
