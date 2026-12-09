'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import { APP_SHELL_ATTR } from '@/lib/app-shell';
import { formatSize, isUpToDate, parseVersionInfo, versionManifestUrl, type AppVersionInfo } from '@/lib/app-update';

type Copy = {
  title: string;
  current: (v: string) => string;
  check: string;
  checking: string;
  latest: string;
  install: string;
  installing: string;
  installingHint: string;
  size: string;
  failed: string;
};

const COPY: Record<'zh' | 'en', Copy> = {
  zh: {
    title: '客户端更新',
    current: (v) => `当前版本 ${v}`,
    check: '检查更新',
    checking: '正在检查…',
    latest: '已是最新版本',
    install: '立即更新',
    installing: '正在下载…',
    installingHint: '下载完成后会自动弹出安装，按提示允许本次安装即可。',
    size: '安装包',
    failed: '检查失败，请稍后再试',
  },
  en: {
    title: 'App update',
    current: (v) => `Version ${v}`,
    check: 'Check for updates',
    checking: 'Checking…',
    latest: 'You are up to date',
    install: 'Update now',
    installing: 'Downloading…',
    installingHint: 'The installer opens automatically when the download finishes.',
    size: 'Package',
    failed: 'Check failed, try again later',
  },
};

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
  Plugins?: Record<string, {
    getInfo?: () => Promise<{ version?: string; build?: string }>;
    downloadAndInstall?: (options: { url: string; fileName?: string }) => Promise<unknown>;
  }>;
};

function readCapacitor(): CapacitorGlobal | undefined {
  return (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;
}

const subscribeShell = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [APP_SHELL_ATTR] });
  return () => observer.disconnect();
};
const readShell = () => document.documentElement.getAttribute(APP_SHELL_ATTR) === 'on';
const serverShell = () => false;

/** 原生环境在页面生命周期里不会变，snapshot 读一次就够。 */
const subscribeNothing = () => () => {};
/** UA 里带的自有标记：桥接万一没注入，也还能认出这是装在手机上的壳。 */
const NATIVE_UA = /MeteorLearnApp\/([\w.]+)/;
const readNative = () => Boolean(readCapacitor()?.isNativePlatform?.()) || NATIVE_UA.test(navigator.userAgent);
const serverNative = () => false;

function readUaVersion(): string {
  return NATIVE_UA.exec(navigator.userAgent)?.[1] ?? '';
}

/**
 * 「我的」页里的客户端更新卡片。
 *
 * 只在 APK 壳里出现：网页端跟着部署走，没有安装包可换。
 * 更新包走 `public/app-version.json` 清单，点一下交给原生下载器（ApkUpdater），
 * 插件不在时退回系统浏览器，至少不会点了没反应。
 */
export default function AppUpdateCard() {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const copy = COPY[locale];
  const shellOn = useSyncExternalStore(subscribeShell, readShell, serverShell);
  const native = useSyncExternalStore(subscribeNothing, readNative, serverNative);
  const [currentVersion, setCurrentVersion] = useState('');
  const [currentCode, setCurrentCode] = useState(0);
  const [info, setInfo] = useState<AppVersionInfo | null>(null);
  const [status, setStatus] = useState<'idle' | 'checking' | 'latest' | 'available' | 'failed' | 'downloading'>('idle');

  const check = useCallback(async (code: number, versionName: string) => {
    setStatus('checking');
    try {
      const response = await fetch(versionManifestUrl(), { cache: 'no-store' });
      if (!response.ok) throw new Error(String(response.status));
      const parsed = parseVersionInfo(await response.json());
      setInfo(parsed);
      setStatus(isUpToDate(code, versionName, parsed) ? 'latest' : 'available');
    } catch {
      setStatus('failed');
    }
  }, []);

  useEffect(() => {
    if (!shellOn || !native) return;
    let cancelled = false;
    const app = readCapacitor()?.Plugins?.App;
    const ready = app?.getInfo?.().catch(() => undefined) ?? Promise.resolve(undefined);
    ready.then((value) => {
      if (cancelled) return;
      const build = Number(value?.build ?? 0);
      const code = Number.isFinite(build) ? build : 0;
      const name = value?.version || readUaVersion();
      setCurrentVersion(name);
      setCurrentCode(code);
      // 有 build 号按数字比；只有版本名（桥接没注入时的 UA 兜底）也能判断
      if (code > 0 || name) void check(code, name);
    });
    return () => { cancelled = true; };
  }, [shellOn, native, check]);

  const install = useCallback(async () => {
    if (!info) return;
    setStatus('downloading');
    try {
      const plugin = readCapacitor()?.Plugins?.ApkUpdater;
      if (!plugin?.downloadAndInstall) throw new Error('plugin missing');
      await plugin.downloadAndInstall({
        url: info.apkUrl,
        fileName: `meteor-learn-${info.versionName}.apk`,
      });
    } catch {
      // 旧壳或纯浏览器：交给系统浏览器，至少能下到包。
      window.open(info.apkUrl, '_system');
      setStatus('available');
    }
  }, [info]);

  if (!shellOn || !native) return null;

  const hasUpdate = status === 'available' || status === 'downloading';
  const versionText = currentVersion || '1.0.0';

  return (
    <section className="glass-card mb-8 rounded-3xl p-6" data-app-update-card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="t-title-3 text-white">{copy.title}</h2>
          <p className="t-footnote mt-1 text-white/60">
            {copy.current(versionText)}
            {hasUpdate && info ? ` → ${info.versionName}` : ''}
            {hasUpdate && info?.size ? ` · ${copy.size} ${formatSize(info.size)}` : ''}
          </p>
        </div>
        {hasUpdate ? (
          <button
            type="button"
            onClick={install}
            disabled={status === 'downloading'}
            className="min-h-11 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white disabled:opacity-60"
          >
            {status === 'downloading' ? copy.installing : copy.install}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void check(currentCode, currentVersion)}
            disabled={status === 'checking' || (currentCode <= 0 && !currentVersion)}
            className="min-h-11 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-white/80 disabled:opacity-60"
          >
            {status === 'checking' ? copy.checking : copy.check}
          </button>
        )}
      </div>

      {status === 'available' && info?.notes?.length ? (
        <ul className="t-footnote mt-3 space-y-1 border-t border-white/[0.08] pt-3 text-white/60">
          {info.notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span aria-hidden className="text-violet-400">·</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {status === 'latest' ? <p className="t-footnote mt-3 text-emerald-400/80">{copy.latest}</p> : null}
      {status === 'failed' ? <p className="t-footnote mt-3 text-rose-400/80">{copy.failed}</p> : null}
      {status === 'downloading' ? <p className="t-footnote mt-3 text-white/60">{copy.installingHint}</p> : null}
    </section>
  );
}
