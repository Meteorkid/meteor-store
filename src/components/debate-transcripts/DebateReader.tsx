'use client';

import { useState } from 'react';
import type { DebateSegment } from '@/lib/debate-transcripts/types';
import { debateVideoAt } from '@/lib/debate-transcripts/time';
import { debateCopy, type DebateLocale } from './debate-text';

/**
 * 双语阅读器：中英对照 / 仅中文 / 仅英文。
 *
 * 默认对照，但中文始终是原文，英文是译文；切到单语只是减少干扰，
 * 不改变两边的对应关系。时间码只标段首，点回视频时够用。
 */

type Mode = 'bilingual' | 'zh' | 'en';

interface Props {
  locale: DebateLocale;
  segments: DebateSegment[];
  videoUrl: string;
}

export default function DebateReader({ locale, segments, videoUrl }: Props) {
  const copy = debateCopy(locale);
  const [mode, setMode] = useState<Mode>('bilingual');

  const primary: 'zh' | 'en' = locale === 'en' ? 'en' : 'zh';
  const secondary: 'zh' | 'en' = primary === 'zh' ? 'en' : 'zh';
  const showPrimary = mode === 'bilingual' || mode === primary;
  const showSecondary = mode === 'bilingual' || mode === secondary;

  const buttonClass = (active: boolean) =>
    `min-h-11 rounded-full border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
      active ? 'border-violet-400/60 bg-violet-400/15 text-white' : 'border-white/12 text-white/60 hover:text-white/85'
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
        <span className="t-footnote text-white/60">{copy.readingMode}</span>
        <button type="button" onClick={() => setMode('bilingual')} aria-pressed={mode === 'bilingual'} className={buttonClass(mode === 'bilingual')}>
          {copy.modeBilingual}
        </button>
        <button type="button" onClick={() => setMode('zh')} aria-pressed={mode === 'zh'} className={buttonClass(mode === 'zh')}>
          {copy.modeZh}
        </button>
        <button type="button" onClick={() => setMode('en')} aria-pressed={mode === 'en'} className={buttonClass(mode === 'en')}>
          {copy.modeEn}
        </button>
      </div>

      <ol className="mt-2">
        {segments.map((segment, index) => (
          <li key={`${segment.time}-${index}`} className="border-b border-white/10 py-6 last:border-b-0">
            <div className="flex items-start gap-3 sm:gap-5">
              <a
                href={debateVideoAt(videoUrl, segment.time)}
                target="_blank"
                rel="noopener noreferrer"
                title={copy.jumpToVideo}
                className="mt-1 shrink-0 t-footnote tabular-nums text-white/40 underline-offset-4 transition-colors hover:text-violet-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              >
                <time dateTime={`PT${segment.time.replace(':', 'M')}S`}>{segment.time}</time>
              </a>
              <div className={`min-w-0 flex-1 ${mode === 'bilingual' ? 'grid gap-4 lg:grid-cols-2 lg:gap-8' : ''}`}>
                {showPrimary && (
                  <div lang={primary === 'zh' ? 'zh-Hans' : 'en'} className={primary === 'zh' ? 't-body whitespace-pre-line text-white/90' : 't-body whitespace-pre-line text-white/85'}>
                    {primary === 'zh' ? segment.zh : segment.en}
                  </div>
                )}
                {showSecondary && (
                  <div
                    lang={secondary === 'zh' ? 'zh-Hans' : 'en'}
                    className={`whitespace-pre-line ${
                      secondary === 'zh' ? 't-body text-white/85' : 't-body text-white/70'
                    } ${mode === 'bilingual' ? 'border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0' : ''}`}
                  >
                    {secondary === 'zh' ? segment.zh : segment.en}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
