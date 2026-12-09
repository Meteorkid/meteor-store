/**
 * 安装包更新清单。
 *
 * 清单放在 `public/app-version.json`，随站点一起部署；APK 本体走对象存储的公开地址。
 * 客户端只做两件事：把本机 versionCode 和清单里的比大小，然后决定要不要提示更新。
 * 判断逻辑单独放这里，是为了能在没有安卓设备的情况下用单测把边界钉住。
 */
export type AppVersionInfo = {
  versionCode: number;
  versionName: string;
  /** APK 直链，必须是 https，且以 .apk 结尾（安卓下载器靠扩展名识别） */
  apkUrl: string;
  sha256?: string;
  size?: number;
  notes?: string[];
  publishedAt?: string;
};

const VERSION_JSON = '/app-version.json';

/** 清单是网络来的，字段一律当不可信输入处理。 */
export function parseVersionInfo(value: unknown): AppVersionInfo | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Record<string, unknown>;
  const code = raw.versionCode;
  const name = raw.versionName;
  const url = raw.apkUrl;
  if (typeof code !== 'number' || !Number.isInteger(code) || code <= 0) return null;
  if (typeof name !== 'string' || !name.trim()) return null;
  if (typeof url !== 'string' || !/^https:\/\/\S+\.apk$/i.test(url.trim())) return null;
  const notes = Array.isArray(raw.notes)
    ? raw.notes.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).slice(0, 6)
    : undefined;
  return {
    versionCode: code,
    versionName: name.trim(),
    apkUrl: url.trim(),
    sha256: typeof raw.sha256 === 'string' ? raw.sha256 : undefined,
    size: typeof raw.size === 'number' && raw.size > 0 ? raw.size : undefined,
    notes,
    publishedAt: typeof raw.publishedAt === 'string' ? raw.publishedAt : undefined,
  };
}

/**
 * 只有清单里的 versionCode 严格大于本机才算有更新。
 * - 相等：同一版，别反复提示；
 * - 更小：用户在跑内测/回滚包，硬推旧版会把功能推没。
 */
export function shouldUpdate(currentCode: number, info: AppVersionInfo | null): boolean {
  if (!info) return false;
  if (!Number.isInteger(currentCode) || currentCode <= 0) return false;
  return info.versionCode > currentCode;
}

export function formatSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** 清单地址带上时间戳，避免 CDN 或 WebView 把旧版本缓存成「永远没有更新」。 */
export function versionManifestUrl(): string {
  return `${VERSION_JSON}?t=${Date.now()}`;
}

/**
 * 是否已是最新。
 *
 * 本机 build 号拿得到就按数字比；拿不到时（桥接异常、旧壳）退化成版本名比较，
 * 两边都拿不到就按「已是最新」处理——宁可少推一次，也不要每次打开都弹更新。
 */
export function isUpToDate(currentCode: number, currentVersionName: string, info: AppVersionInfo | null): boolean {
  if (!info) return true;
  if (Number.isInteger(currentCode) && currentCode > 0) return !shouldUpdate(currentCode, info);
  if (currentVersionName) return info.versionName === currentVersionName;
  return true;
}
