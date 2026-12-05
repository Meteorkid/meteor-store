'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import AiSettingsButton from '@/components/ai/AiSettingsButton';
import { useAiConfig } from '@/components/ai/useAiConfig';
import { dailyDate } from '@/lib/daily/types';
import {
  buildAiPlanPrompt,
  parsePastedPlan,
  type AiPlanLevel,
} from '@/lib/pathfinder/ai-plan';
import type { PathfinderPlan, PathfinderSafetyResponse } from '@/lib/pathfinder/schema';

const DURATIONS = [1, 2, 3, 4, 6, 8, 12, 16] as const;

/**
 * AI 制定计划面板。
 *
 * 两种入口共用同一份输入与同一个预览：站内直接调用用户自己的模型，
 * 或复制提示词到豆包 / ChatGPT，再把结果粘回来。两条路都不会自动保存，
 * 必须由用户点预览区的「一键导入」。
 */
export default function AiPlanPanel({
  locale,
  disabled = false,
  onDraft,
}: {
  locale: 'zh' | 'en';
  disabled?: boolean;
  onDraft: (plan: PathfinderPlan) => void;
}) {
  const t = useTranslations('PathfinderHub.planAi');
  const { config: ai, setConfig: setAi } = useAiConfig();
  const [goal, setGoal] = useState('');
  const [major, setMajor] = useState('');
  const [durationWeeks, setDurationWeeks] = useState<number>(1);
  const [weeklyHours, setWeeklyHours] = useState(6);
  const [level, setLevel] = useState<AiPlanLevel>('intermediate');
  const [mode, setMode] = useState<'generate' | 'paste'>('generate');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [safety, setSafety] = useState<PathfinderSafetyResponse | null>(null);
  const [paste, setPaste] = useState('');
  const [copied, setCopied] = useState(false);

  const normalizedGoal = goal.trim();
  const canGenerate = normalizedGoal.length >= 2 && !busy && !disabled;

  const durationLabel = (weeks: number) => {
    if (locale === 'en') {
      if (weeks === 1) return '1 week · daily';
      if (weeks === 12) return '12 weeks · quarter';
      if (weeks === 16) return '16 weeks · semester';
      return `${weeks} weeks`;
    }
    if (weeks === 1) return '1 周 · 按天';
    if (weeks === 12) return '12 周 · 一季';
    if (weeks === 16) return '16 周 · 一学期';
    return `${weeks} 周`;
  };

  const input = () => ({
    goal: normalizedGoal,
    major: major.trim() || undefined,
    durationWeeks,
    weeklyHours,
    level,
    startDate: dailyDate(),
    locale,
  });

  const generate = async () => {
    if (!canGenerate) return;
    if (!ai) {
      setError(t('needConfig'));
      return;
    }
    setBusy(true);
    setError(null);
    setSafety(null);
    setCopied(false);
    try {
      const response = await fetch('/api/pathfinder/plan/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ai, ...input() }),
      });
      const data = await response.json() as {
        kind?: string;
        plan?: PathfinderPlan;
        message?: string;
        actions?: string[];
        error?: { message?: string };
      };
      if (!response.ok) {
        setError(data?.error?.message ?? t('requestError', { status: response.status }));
        return;
      }
      if (data.kind === 'safety') {
        setSafety({
          kind: 'safety',
          source: 'safety',
          message: data.message ?? '',
          actions: Array.isArray(data.actions) ? data.actions : [],
        });
        return;
      }
      if (data.kind === 'plan' && data.plan) {
        onDraft(data.plan);
        return;
      }
      setError(t('requestError', { status: response.status }));
    } catch {
      setError(t('networkError'));
    } finally {
      setBusy(false);
    }
  };

  const copyPrompt = async () => {
    if (normalizedGoal.length < 2) {
      setError(t('needGoal'));
      return;
    }
    const prompt = buildAiPlanPrompt(input());
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setError(null);
      window.setTimeout(() => setCopied(false), 2_000);
    } catch {
      setError(t('copyFailed'));
    }
  };

  const importPaste = () => {
    setError(null);
    if (paste.trim().length < 4) {
      setError(t('pasteEmpty'));
      return;
    }
    const result = parsePastedPlan(paste, input());
    if (!result.ok) {
      setError(result.message);
      return;
    }
    onDraft(result.plan);
  };

  return (
    <section id="ai-plan" className="glass-card scroll-mt-36 rounded-3xl p-5 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <p className="t-eyebrow text-violet-300">{t('eyebrow')}</p>
          <h2 className="mt-2 t-title-2 text-white">{t('title')}</h2>
          <p className="mt-3 t-body text-white/60">{t('description')}</p>
        </div>
        <AiSettingsButton locale={locale} config={ai} onChange={setAi} />
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-white">{t('goalLabel')}</span>
          <textarea
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            rows={4}
            maxLength={800}
            placeholder={t('goalPlaceholder')}
            className="w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-white/35 focus:border-violet-400/60"
          />
          <span className="mt-1 block text-right t-footnote text-white/60">{goal.length}/800</span>
        </label>

        <label className="sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-white">{t('majorLabel')}</span>
          <input
            value={major}
            onChange={(event) => setMajor(event.target.value)}
            maxLength={80}
            placeholder={t('majorPlaceholder')}
            className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-violet-400/60"
          />
          <span className="mt-1 block t-footnote text-white/50">{t('majorHint')}</span>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-white">{t('durationLabel')}</span>
          <select
            value={durationWeeks}
            onChange={(event) => setDurationWeeks(Number(event.target.value))}
            className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-violet-400/60"
          >
            {DURATIONS.map((weeks) => (
              <option key={weeks} value={weeks}>{durationLabel(weeks)}</option>
            ))}
          </select>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-white">{t('hoursLabel')}</span>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={weeklyHours}
              min={1}
              max={30}
              onChange={(event) => setWeeklyHours(Math.min(30, Math.max(1, Number(event.target.value) || 1)))}
              className="min-h-11 w-24 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-violet-400/60"
            />
            <span className="t-footnote text-white/60">{t('hoursUnit')}</span>
          </div>
        </label>

        <label>
          <span className="mb-2 block text-sm font-semibold text-white">{t('levelLabel')}</span>
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value as AiPlanLevel)}
            className="min-h-11 w-full rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-violet-400/60"
          >
            <option value="beginner">{t('levels.beginner')}</option>
            <option value="intermediate">{t('levels.intermediate')}</option>
            <option value="advanced">{t('levels.advanced')}</option>
          </select>
        </label>

        <p className="self-end t-footnote leading-6 text-white/50">{t('privacy')}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {(['generate', 'paste'] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => { setMode(value); setError(null); }}
            aria-pressed={mode === value}
            className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors ${
              mode === value
                ? 'border-violet-400/40 bg-violet-500/15 text-violet-100'
                : 'border-white/10 text-white/60 hover:bg-white/[0.05]'
            }`}
          >
            {t(value === 'generate' ? 'tabGenerate' : 'tabPaste')}
          </button>
        ))}
      </div>

      {mode === 'generate' ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void generate()}
            disabled={!canGenerate}
            className="min-h-11 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-45"
          >
            {busy ? t('generating') : t('generate')}
          </button>
          <p className="t-footnote text-white/50">{ai ? t('modelReady') : t('needConfig')}</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void copyPrompt()}
              className="min-h-10 rounded-lg border border-white/15 px-4 text-sm font-semibold text-white/80 hover:bg-white/[0.05]"
            >
              {copied ? t('copied') : t('copyPrompt')}
            </button>
            <p className="self-center t-footnote text-white/50">{t('pasteHint')}</p>
          </div>
          <textarea
            value={paste}
            onChange={(event) => setPaste(event.target.value)}
            rows={7}
            placeholder={t('pastePlaceholder')}
            className="w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-white/35 focus:border-violet-400/60"
          />
          <button
            type="button"
            onClick={importPaste}
            disabled={disabled || busy}
            className="min-h-11 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-45"
          >
            {t('parse')}
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      {safety && (
        <div className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-500/10 p-5">
          <p className="text-sm font-semibold text-amber-100">{safety.message}</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-amber-100/85">
            {safety.actions.map((action) => <li key={action}>• {action}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
