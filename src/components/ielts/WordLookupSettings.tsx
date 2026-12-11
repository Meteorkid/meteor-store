'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  WORD_LOOKUP_CUSTOM_PROVIDER, WORD_LOOKUP_PROVIDERS, WordLookupAiConfigSchema,
  wordLookupDefaultModel, type WordLookupAiConfig, type WordLookupProvider,
} from '@/lib/ielts/word-lookup-config';
import {
  clearWordLookupConfig, saveWordLookupConfig,
} from '@/lib/ielts/word-lookup-config-storage';

interface Props {
  locale: 'zh' | 'en';
  initial: WordLookupAiConfig | null;
  onClose: () => void;
  onSaved: (config: WordLookupAiConfig) => void;
  onCleared: () => void;
  /** lookup = 查词浮层；site = 后台生成。文案不同，存储与校验完全相同。 */
  scope?: 'lookup' | 'site';
}

const copy = {
  zh: {
    title: '查词模型设置',
    close: '关闭模型设置',
    intro: '查词会优先使用你配置的模型，结合当前句子给出语境义。没有配置也能查站内 20,000 词基础词典，拿到常用中文义、英美音标，以及本站已有逐词对齐的当前句语境义；模型会补上 AI 语境释义、第二层义项和英文释义。Key 由你自己提供，不再消耗站长的 DeepSeek 额度。',
    provider: '服务商',
    baseUrl: '接口地址（Base URL）',
    baseUrlPlaceholder: 'https://api.example.com/v1',
    baseUrlHint: '只填到 /v1 这类根路径，系统会自动追加 /chat/completions。必须是公网 HTTPS 地址。',
    model: '模型名',
    modelHint: '可填写该服务商当前可用的任意模型名；自定义服务商请填对方文档里的模型名。',
    apiKey: 'API Key',
    keyPlaceholder: 'sk-...',
    keySaved: '已保存',
    keyKeep: '留空表示继续使用已保存的 Key；更换服务商时必须重新填写。',
    keyHint: '在服务商控制台创建，通常以 sk- 开头；只保存在本浏览器。',
    keyRequired: '请填写 API Key。',
    providerKeyRequired: '更换服务商后，请填写对应服务商的新 API Key。',
    invalid: '配置不完整或格式不正确，请检查服务商、模型名和 Key。',
    storageFailed: '浏览器拒绝保存本地配置，请检查隐私/存储设置后重试。',
    save: '保存并使用',
    clear: '清除本机配置',
    cancel: '取消',
    security: 'Key 只保存在当前浏览器的 localStorage，不写入数据库。查词时它会随请求发到本站服务器，再由服务器调用你选择的模型；自定义接口必须是公网 HTTPS，本站会拒绝内网/本机地址。请勿在公共电脑保存。',
    site: {
      title: '模型设置',
      intro: '全站 AI 功能使用你自己的模型，不再消耗站长的 DeepSeek 额度。',
      security: 'Key 只保存在当前浏览器的 localStorage，不写入数据库。查词或后台生成时，它会随请求发到本站服务器，再由服务器调用你选择的模型；自定义接口必须是公网 HTTPS，本站会拒绝内网/本机地址。请勿在公共电脑保存。',
    },
  },
  en: {
    title: 'Lookup model settings',
    close: 'Close model settings',
    intro: 'Lookup uses your own model first to explain the word in its sentence. Without a model, the built-in 20,000-word dictionary still gives common Chinese meanings, UK/US phonetics and, where this site has a verified alignment, the meaning in that sentence. A model adds an AI contextual meaning, a second sense and an English definition. Your key no longer spends the site owner’s DeepSeek quota.',
    provider: 'Provider',
    baseUrl: 'Base URL',
    baseUrlPlaceholder: 'https://api.example.com/v1',
    baseUrlHint: 'Enter the root path such as /v1; /chat/completions is appended automatically. It must be a public HTTPS address.',
    model: 'Model',
    modelHint: 'Enter any model name currently available from this provider. For a custom provider, use the model name in its docs.',
    apiKey: 'API key',
    keyPlaceholder: 'sk-...',
    keySaved: 'Saved',
    keyKeep: 'Leave blank to keep the saved key. Changing the provider requires a new key.',
    keyHint: 'Create one in the provider’s console, usually starting with sk-. It stays in this browser.',
    keyRequired: 'Enter an API key.',
    providerKeyRequired: 'Enter a new API key for the selected provider.',
    invalid: 'The configuration is incomplete or invalid. Check the provider, model, and key.',
    storageFailed: 'The browser refused to save the local configuration. Check privacy/storage settings and try again.',
    save: 'Save and use',
    clear: 'Clear this browser',
    cancel: 'Cancel',
    security: 'The key is stored only in this browser’s localStorage, never in the database. It is sent with lookup requests to this site’s server, which then calls your chosen model. A custom endpoint must be public HTTPS; private and local addresses are rejected. Do not save it on a shared computer.',
    site: {
      title: 'Model settings',
      intro: 'All AI features use your own model. They no longer spend the site owner’s DeepSeek quota.',
      security: 'The key is stored only in this browser’s localStorage, never in the database. It is sent with lookup or admin-generation requests to this site’s server, which then calls your chosen model. A custom endpoint must be public HTTPS; private and local addresses are rejected. Do not save it on a shared computer.',
    },
  },
};

const providerLabels: Record<WordLookupProvider, string> = {
  deepseek: 'DeepSeek',
  openai: 'OpenAI',
  moonshot: 'Moonshot / Kimi',
  zhipu: '智谱 GLM / Zhipu',
  siliconflow: '硅基流动 / SiliconFlow',
  openrouter: 'OpenRouter',
  custom: '自定义（OpenAI 兼容） / Custom',
};

const providerOptions: WordLookupProvider[] = [
  ...(Object.keys(WORD_LOOKUP_PROVIDERS) as WordLookupProvider[]),
  WORD_LOOKUP_CUSTOM_PROVIDER,
];

export default function WordLookupSettings({ locale, initial, onClose, onSaved, onCleared, scope = 'lookup' }: Props) {
  const base = copy[locale];
  const text = scope === 'site' ? { ...base, ...base.site } : base;
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const [provider, setProvider] = useState<WordLookupProvider>(initial?.provider ?? 'deepseek');
  const [model, setModel] = useState(initial?.model ?? wordLookupDefaultModel('deepseek'));
  const [baseUrl, setBaseUrl] = useState(initial?.baseUrl ?? '');
  const [keyDraft, setKeyDraft] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    // 安卓返回键：壳里先关这张设置卡，而不是把阅读页退掉
    const handleAppBack = () => requestClose();
    window.addEventListener('app:back', handleAppBack);
    return () => {
      closingRef.current = true;
      window.removeEventListener('app:back', handleAppBack);
      if (dialog?.open) dialog.close();
    };
  }, []);

  function requestClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
  }

  function changeProvider(next: WordLookupProvider) {
    setProvider(next);
    setError('');
    if (next === WORD_LOOKUP_CUSTOM_PROVIDER) {
      setModel(initial?.provider === WORD_LOOKUP_CUSTOM_PROVIDER ? initial.model : '');
      setBaseUrl(initial?.provider === WORD_LOOKUP_CUSTOM_PROVIDER ? (initial.baseUrl ?? '') : '');
      return;
    }
    setModel(wordLookupDefaultModel(next));
    setBaseUrl('');
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const key = keyDraft.trim() || initial?.apiKey || '';
    if (!key) {
      setError(text.keyRequired);
      return;
    }
    const baseUrlChanged = provider === WORD_LOOKUP_CUSTOM_PROVIDER
      && initial?.provider === WORD_LOOKUP_CUSTOM_PROVIDER
      && baseUrl.trim() !== (initial.baseUrl ?? '');
    if (initial && (provider !== initial.provider || baseUrlChanged) && !keyDraft.trim()) {
      setError(text.providerKeyRequired);
      return;
    }
    const parsed = WordLookupAiConfigSchema.safeParse({
      provider,
      model: model.trim(),
      apiKey: key,
      ...(provider === WORD_LOOKUP_CUSTOM_PROVIDER ? { baseUrl: baseUrl.trim() } : {}),
    });
    if (!parsed.success) {
      setError(text.invalid);
      return;
    }
    try {
      saveWordLookupConfig(parsed.data);
    } catch {
      setError(text.storageFailed);
      return;
    }
    onSaved(parsed.data);
    requestClose();
  }

  function clear() {
    try {
      clearWordLookupConfig();
    } catch {
      setError(text.storageFailed);
      return;
    }
    onCleared();
    requestClose();
  }

  const savedTail = initial ? initial.apiKey.slice(-4) : '';

  return <dialog
    ref={dialogRef}
    aria-labelledby={titleId}
    aria-modal="true"
    className="fixed inset-0 m-auto max-h-[88vh] w-[min(92vw,30rem)] overflow-y-auto rounded-3xl border border-white/10 bg-[var(--site-modal-bg)] p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    onClick={event => { if (event.target === dialogRef.current) requestClose(); }}
    onCancel={event => { event.preventDefault(); requestClose(); }}
    onClose={() => { if (!closingRef.current) { closingRef.current = true; onClose(); } }}
    onKeyDown={event => { if (event.key === 'Escape') event.stopPropagation(); }}
  >
    <div className="p-6">
      <div className="mb-2 flex items-start justify-between gap-4">
        <h2 id={titleId} className="t-title-3 text-white">{text.title}</h2>
        <button
          type="button"
          onClick={requestClose}
          aria-label={text.close}
          className="-mr-2 -mt-1 rounded-lg p-2 text-white/45 transition-colors hover:bg-white/5 hover:text-white/80"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <p className="t-footnote mb-5 text-white/55">{text.intro}</p>

      <form onSubmit={submit}>
        <label className="t-footnote mb-1.5 block text-white/60" htmlFor="lookup-model-provider">{text.provider}</label>
        <select
          id="lookup-model-provider"
          value={provider}
          onChange={event => changeProvider(event.target.value as WordLookupProvider)}
          autoFocus
          className="mb-4 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400/60 sm:text-sm"
        >
          {providerOptions.map(id => (
            <option key={id} value={id} className="bg-[#17171d]">{providerLabels[id]}</option>
          ))}
        </select>

        {provider === WORD_LOOKUP_CUSTOM_PROVIDER && <>
          <label className="t-footnote mb-1.5 block text-white/60" htmlFor="lookup-model-base-url">{text.baseUrl}</label>
          <input
            id="lookup-model-base-url"
            value={baseUrl}
            onChange={event => { setBaseUrl(event.target.value); setError(''); }}
            maxLength={300}
            autoComplete="off"
            spellCheck={false}
            placeholder={text.baseUrlPlaceholder}
            className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-base text-white outline-none placeholder:text-white/30 focus:border-violet-400/60 sm:text-sm"
          />
          <p className="t-footnote mb-4 mt-1.5 text-white/40">{text.baseUrlHint}</p>
        </>}

        <label className="t-footnote mb-1.5 block text-white/60" htmlFor="lookup-model-name">{text.model}</label>
        <input
          id="lookup-model-name"
          value={model}
          onChange={event => { setModel(event.target.value); setError(''); }}
          maxLength={120}
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400/60 sm:text-sm"
        />
        <p className="t-footnote mt-1.5 text-white/40">{text.modelHint}</p>

        <label className="t-footnote mb-1.5 mt-4 block text-white/60" htmlFor="lookup-model-key">{text.apiKey}</label>
        <input
          id="lookup-model-key"
          type="password"
          value={keyDraft}
          onChange={event => { setKeyDraft(event.target.value); setError(''); }}
          maxLength={300}
          autoComplete="off"
          spellCheck={false}
          placeholder={initial ? `${text.keySaved} ••••${savedTail}` : text.keyPlaceholder}
          className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-base text-white outline-none placeholder:text-white/30 focus:border-violet-400/60 sm:text-sm"
        />
        <p className="t-footnote mt-1.5 text-white/40">{initial ? text.keyKeep : text.keyHint}</p>

        {error && <p role="alert" className="t-footnote mt-3 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-rose-200">{error}</p>}

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="submit" className="rounded-full bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400">
            {text.save}
          </button>
          <button type="button" onClick={requestClose} className="rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white">
            {text.cancel}
          </button>
          {initial && <button type="button" onClick={clear} className="ml-auto rounded-full px-3 py-2.5 text-sm text-rose-200/80 transition-colors hover:bg-rose-500/10 hover:text-rose-200">
            {text.clear}
          </button>}
        </div>
      </form>

      <p className="t-footnote mt-4 border-t border-white/[0.07] pt-3 text-white/40">{text.security}</p>
    </div>
  </dialog>;
}
