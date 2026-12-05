'use client';

import { useState } from 'react';
import WordLookupSettings from '@/components/ielts/WordLookupSettings';
import type { WordLookupAiConfig } from '@/lib/ielts/word-lookup-config';

/**
 * 后台各生成面板共用的「模型设置」入口。
 * 设置存在当前浏览器，和公开查词共用同一份配置。
 */
export default function AiSettingsButton({
  locale,
  config,
  onChange,
  className,
}: {
  locale: 'zh' | 'en';
  config: WordLookupAiConfig | null;
  onChange: (config: WordLookupAiConfig | null) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const text = locale === 'zh'
    ? { setup: '配置模型', settings: '模型设置' }
    : { setup: 'Set up model', settings: 'Model settings' };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? 'rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/80 transition-colors hover:bg-white/[0.08]'}
      >
        {config ? text.settings : text.setup}
      </button>
      {open && <WordLookupSettings
        locale={locale}
        initial={config}
        scope="site"
        onClose={() => setOpen(false)}
        onSaved={(next) => { onChange(next); setOpen(false); }}
        onCleared={() => { onChange(null); setOpen(false); }}
      />}
    </>
  );
}
