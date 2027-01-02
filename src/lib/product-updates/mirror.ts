import { createHash, randomUUID } from 'node:crypto';
import { chmod, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ProductUpdateRow, ReleaseAsset } from './types';
import { SITE_URL } from '../constants.ts';

export interface DownloadedArtifact {
  asset: ReleaseAsset;
  body: Buffer;
}

export interface MirrorResult {
  mirrored: boolean;
  androidSynced?: boolean;
  reason?: string;
}

export interface MirrorOptions {
  rootDir?: string;
  fetcher?: typeof fetch;
  signal?: AbortSignal;
}

const SITE_DOWNLOADS_BASE = `${SITE_URL}/downloads`;
const DEFAULT_MIRROR_ROOT = '/var/www/downloads';
const MAX_SIDECAR_BYTES = 1024 * 1024;
const MAX_APK_BYTES = 128 * 1024 * 1024;
const SHA256_RE = /^[a-f0-9]{64}$/i;
const STABLE_VERSION_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const ANDROID_MANIFEST_NAME = 'XIsland-Companion-Android.manifest.json';
const ANDROID_SIG_NAME = 'XIsland-Companion-Android.manifest.sig';

const MIRROR_REPOS = new Set(['XIsland', 'XNook', 'SelectWrite']);

function isApprovedMirrorRemoteUrl(rawUrl: string): boolean {
  let url: URL;
  try {
    if (/[\s\\\u0000-\u001f\u007f]/.test(rawUrl) || !/^https:\/\//i.test(rawUrl)) return false;
    url = new URL(rawUrl);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash) return false;
  const host = url.hostname.toLowerCase();
  if (host === 'release-assets.githubusercontent.com' || host === 'objects.githubusercontent.com') {
    return /^\/github-production-release-asset(?:-[a-z0-9]+)?\/\d+\/[a-zA-Z0-9-]+$/.test(url.pathname);
  }
  if (host !== 'github.com' || url.search) return false;
  const parts = url.pathname.split('/');
  return parts.length === 7
    && parts[1] === 'Meteorkid'
    && MIRROR_REPOS.has(parts[2])
    && parts[3] === 'releases'
    && parts[4] === 'download'
    && /^v\d+\.\d+\.\d+$/.test(parts[5])
    && /^[A-Za-z0-9._-]+$/.test(parts[6])
    && !parts[6].includes('..');
}

async function resolveMirrorRoot(override?: string): Promise<string | null> {
  const configured = override ?? process.env.PUBLIC_DOWNLOADS_DIR;
  if (configured) return path.resolve(configured);
  try {
    const info = await stat(DEFAULT_MIRROR_ROOT);
    return info.isDirectory() ? DEFAULT_MIRROR_ROOT : null;
  } catch {
    return null;
  }
}

async function atomicWriteFile(filePath: string, data: Uint8Array | string): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true, mode: 0o755 });
  const tempPath = path.join(path.dirname(filePath), `.${path.basename(filePath)}.${randomUUID()}.tmp`);
  try {
    await writeFile(tempPath, data, { mode: 0o644 });
    await chmod(tempPath, 0o644);
    await rename(tempPath, filePath);
  } catch (error) {
    await rm(tempPath, { force: true }).catch(() => undefined);
    throw error;
  }
}

async function fetchGitHubAsset(
  url: string,
  maxBytes: number,
  options: { fetcher: typeof fetch; signal?: AbortSignal; allowNotFound?: boolean },
): Promise<Buffer | null> {
  let target = url;
  const timeout = AbortSignal.timeout(maxBytes > MAX_SIDECAR_BYTES ? 5 * 60_000 : 20_000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  for (let redirects = 0; redirects <= 4; redirects++) {
    if (!isApprovedMirrorRemoteUrl(target)) {
      throw new Error('镜像来源地址不在允许范围内');
    }
    const response = await options.fetcher(target, {
      redirect: 'manual',
      cache: 'no-store',
      signal,
      headers: { 'User-Agent': 'Meteor-Store-Product-Updates' },
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      await response.body?.cancel();
      if (!location || redirects === 4) throw new Error('镜像来源跳转无效');
      target = new URL(location, target).href;
      continue;
    }
    if (response.status === 404 && options.allowNotFound) {
      await response.body?.cancel();
      return null;
    }
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new Error(`镜像来源下载失败（HTTP ${response.status}）`);
    }
    const declared = response.headers.get('content-length');
    if (declared && (!/^\d+$/.test(declared) || Number(declared) > maxBytes)) {
      await response.body?.cancel();
      throw new Error('镜像来源文件超过大小限制');
    }
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    try {
      while (true) {
        const part = await reader.read();
        if (part.done) break;
        total += part.value.byteLength;
        if (total > maxBytes) throw new Error('镜像来源文件超出大小限制');
        chunks.push(part.value);
      }
    } finally {
      await reader.cancel().catch(() => undefined);
    }
    return Buffer.concat(chunks);
  }
  throw new Error('镜像来源跳转次数过多');
}

function sha256Hex(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function assertSafeFilename(name: string, ext: string): void {
  if (!name || !name.endsWith(ext) || name.includes('/') || name.includes('\\') || name.includes('..')) {
    throw new Error('镜像文件名无效');
  }
}

async function readExistingAndroidVersionCode(manifestPath: string): Promise<number> {
  try {
    const parsed = JSON.parse(await readFile(manifestPath, 'utf8')) as { versionCode?: unknown };
    return typeof parsed.versionCode === 'number' && Number.isSafeInteger(parsed.versionCode) ? parsed.versionCode : 0;
  } catch {
    return 0;
  }
}

async function syncXIslandAndroid(
  rootDir: string,
  version: string,
  ctx: { fetcher: typeof fetch; signal?: AbortSignal },
): Promise<boolean> {
  const releaseBase = `https://github.com/Meteorkid/XIsland/releases/download/v${version}`;
  const manifestBytes = await fetchGitHubAsset(`${releaseBase}/${ANDROID_MANIFEST_NAME}`, 64 * 1024, {
    ...ctx, allowNotFound: true,
  });
  if (!manifestBytes) return false;
  const sigBytes = await fetchGitHubAsset(`${releaseBase}/${ANDROID_SIG_NAME}`, 4096, {
    ...ctx, allowNotFound: true,
  });
  if (!sigBytes) throw new Error('Android 更新清单缺少签名文件');

  const manifest = JSON.parse(manifestBytes.toString('utf8')) as {
    schema?: unknown;
    package?: unknown;
    versionCode?: unknown;
    apk?: unknown;
    sha256?: unknown;
    size?: unknown;
  };
  if (manifest.schema !== 1
    || typeof manifest.package !== 'string' || !/^dev\.xisland\.companion(?:\.debug)?$/.test(manifest.package)
    || typeof manifest.versionCode !== 'number' || !Number.isSafeInteger(manifest.versionCode) || manifest.versionCode <= 0
    || typeof manifest.apk !== 'string'
    || typeof manifest.sha256 !== 'string' || !SHA256_RE.test(manifest.sha256)
    || typeof manifest.size !== 'number' || !Number.isSafeInteger(manifest.size) || manifest.size <= 0 || manifest.size > MAX_APK_BYTES) {
    throw new Error('Android 更新清单格式无效');
  }
  assertSafeFilename(manifest.apk, '.apk');

  const targetDir = path.join(rootDir, 'xisland', 'android');
  const existingCode = await readExistingAndroidVersionCode(path.join(targetDir, 'manifest.json'));
  if (manifest.versionCode < existingCode) {
    // 不允许低版本 Android 覆盖高版本自托管清单。
    return false;
  }

  const apkBytes = await fetchGitHubAsset(`${releaseBase}/${manifest.apk}`, MAX_APK_BYTES, ctx);
  if (!apkBytes || apkBytes.byteLength !== manifest.size) {
    throw new Error('Android 安装包大小校验失败');
  }
  if (sha256Hex(apkBytes) !== manifest.sha256.toLowerCase()) {
    throw new Error('Android 安装包 SHA-256 校验失败');
  }

  // 先写不可变 APK，再原子切换签名与清单（保留原始签名文本，绝不篡改）。
  await atomicWriteFile(path.join(targetDir, manifest.apk), apkBytes);
  await atomicWriteFile(path.join(targetDir, 'manifest.sig'), sigBytes);
  await atomicWriteFile(path.join(targetDir, 'manifest.json'), manifestBytes);
  return true;
}

export async function mirrorSyncedProduct(
  row: ProductUpdateRow,
  files: DownloadedArtifact[],
  options: MirrorOptions = {},
): Promise<MirrorResult> {
  if (!['xisland', 'xnook', 'selection-translator'].includes(row.productId)) {
    return { mirrored: false, reason: 'no-self-hosted-feed' };
  }
  const version = row.latestVersion ?? '';
  if (!STABLE_VERSION_RE.test(version)) {
    throw new Error('镜像同步仅支持稳定版本号');
  }
  const rootDir = await resolveMirrorRoot(options.rootDir);
  if (!rootDir) {
    return { mirrored: false, reason: 'mirror-root-absent' };
  }
  const ctx = { fetcher: options.fetcher ?? fetch, signal: options.signal };

  if (row.productId === 'xisland') {
    const dmg = files.find(item => item.asset.fileId === 'dmg');
    if (!dmg) throw new Error('缺少 X Island DMG 产物');
    assertSafeFilename(dmg.asset.name, '.dmg');
    const releaseBase = `https://github.com/Meteorkid/XIsland/releases/download/v${version}`;
    const manifestName = `XIsland-${version}.manifest.json`;
    const sigName = `XIsland-${version}.manifest.sig`;
    const manifestBytes = await fetchGitHubAsset(`${releaseBase}/${manifestName}`, 64 * 1024, ctx);
    const sigBytes = await fetchGitHubAsset(`${releaseBase}/${sigName}`, 4096, ctx);
    if (!manifestBytes || !sigBytes) throw new Error('缺少 X Island 签名清单');
    const manifest = JSON.parse(manifestBytes.toString('utf8')) as {
      schema?: unknown; version?: unknown; dmg?: unknown; sha256?: unknown;
    };
    if (manifest.schema !== 1 || manifest.version !== version || manifest.dmg !== dmg.asset.name
      || typeof manifest.sha256 !== 'string' || manifest.sha256.toLowerCase() !== dmg.asset.sha256.toLowerCase()) {
      throw new Error('X Island 签名清单与 DMG 不匹配');
    }

    const macDir = path.join(rootDir, 'xisland', 'mac');
    const siteBase = `${SITE_DOWNLOADS_BASE}/xisland/mac`;
    await atomicWriteFile(path.join(macDir, dmg.asset.name), dmg.body);
    await atomicWriteFile(path.join(macDir, manifestName), manifestBytes);
    await atomicWriteFile(path.join(macDir, sigName), sigBytes);
    const latestPayload = {
      tag_name: `v${version}`,
      html_url: `https://github.com/Meteorkid/XIsland/releases/tag/v${version}`,
      published_at: row.publishedAt ?? new Date().toISOString(),
      draft: false,
      prerelease: false,
      assets: [
        { name: dmg.asset.name, browser_download_url: `${siteBase}/${dmg.asset.name}` },
        { name: manifestName, browser_download_url: `${siteBase}/${manifestName}` },
        { name: sigName, browser_download_url: `${siteBase}/${sigName}` },
      ],
    };
    await atomicWriteFile(path.join(macDir, 'latest.json'), `${JSON.stringify(latestPayload, null, 2)}\n`);
    const androidSynced = await syncXIslandAndroid(rootDir, version, ctx);
    return { mirrored: true, androidSynced };
  }

  if (row.productId === 'xnook') {
    const dmg = files.find(item => item.asset.fileId === 'dmg');
    if (!dmg) throw new Error('缺少 X Nook DMG 产物');
    assertSafeFilename(dmg.asset.name, '.dmg');
    const checksumName = `SHA256SUMS-${version}.txt`;
    const macDir = path.join(rootDir, 'xnook', 'mac');
    const siteBase = `${SITE_DOWNLOADS_BASE}/xnook/mac`;
    await atomicWriteFile(path.join(macDir, dmg.asset.name), dmg.body);
    await atomicWriteFile(path.join(macDir, checksumName), `${dmg.asset.sha256.toLowerCase()}  ${dmg.asset.name}\n`);
    const latestPayload = {
      tag_name: `v${version}`,
      version,
      dmg_url: `${siteBase}/${dmg.asset.name}`,
      checksum_url: `${siteBase}/${checksumName}`,
    };
    await atomicWriteFile(path.join(macDir, 'latest.json'), `${JSON.stringify(latestPayload, null, 2)}\n`);
    return { mirrored: true };
  }

  // selection-translator (SelectWrite)
  const zip = files.find(item => item.asset.fileId === 'macos-arm64');
  if (!zip) throw new Error('缺少 SelectWrite 安装包产物');
  assertSafeFilename(zip.asset.name, '.zip');
  const releaseBase = `https://github.com/Meteorkid/SelectWrite/releases/download/v${version}`;
  const notesName = `SelectWrite-${version}.md`;
  const appcastBytes = await fetchGitHubAsset(`${releaseBase}/appcast.xml`, MAX_SIDECAR_BYTES, ctx);
  if (!appcastBytes) throw new Error('缺少 SelectWrite appcast.xml');
  const appcastText = appcastBytes.toString('utf8');
  if (!appcastText.includes('<rss') || !appcastText.includes(zip.asset.name)) {
    throw new Error('SelectWrite appcast.xml 内容不匹配');
  }
  const notesBytes = await fetchGitHubAsset(`${releaseBase}/${notesName}`, MAX_SIDECAR_BYTES, {
    ...ctx, allowNotFound: true,
  });
  const swDir = path.join(rootDir, 'selectwrite');
  await atomicWriteFile(path.join(swDir, zip.asset.name), zip.body);
  if (notesBytes) {
    await atomicWriteFile(path.join(swDir, notesName), notesBytes);
  }
  await atomicWriteFile(path.join(swDir, 'appcast.xml'), appcastBytes);
  return { mirrored: true };
}

export interface MirroredAndroidRelease {
  versionName: string;
  versionCode: number;
  sha256: string;
  apk: string;
  url: string;
}

/** 读取已同步到自托管目录的 X Island Android 清单，失败或缺失返回 null。 */
export async function readMirroredAndroidRelease(rootOverride?: string): Promise<MirroredAndroidRelease | null> {
  const rootDir = await resolveMirrorRoot(rootOverride);
  if (!rootDir) return null;
  const androidDir = path.join(rootDir, 'xisland', 'android');
  try {
    const raw = await readFile(path.join(androidDir, 'manifest.json'), 'utf8');
    const parsed = JSON.parse(raw) as {
      schema?: unknown;
      package?: unknown;
      versionCode?: unknown;
      versionName?: unknown;
      apk?: unknown;
      sha256?: unknown;
    };
    if (parsed.schema !== 1
      || typeof parsed.package !== 'string' || !/^dev\.xisland\.companion(?:\.debug)?$/.test(parsed.package)
      || typeof parsed.versionCode !== 'number' || !Number.isSafeInteger(parsed.versionCode) || parsed.versionCode <= 0
      || typeof parsed.versionName !== 'string' || !parsed.versionName.trim()
      || typeof parsed.apk !== 'string' || !/^[A-Za-z0-9._-]+\.apk$/.test(parsed.apk) || parsed.apk.includes('..')
      || typeof parsed.sha256 !== 'string' || !SHA256_RE.test(parsed.sha256)) {
      return null;
    }
    const fileInfo = await stat(path.join(androidDir, parsed.apk));
    if (!fileInfo.isFile() || fileInfo.size <= 0) return null;
    return {
      versionName: parsed.versionName.trim(),
      versionCode: parsed.versionCode,
      sha256: parsed.sha256.toLowerCase(),
      apk: parsed.apk,
      url: `${SITE_DOWNLOADS_BASE}/xisland/android/${parsed.apk}`,
    };
  } catch {
    return null;
  }
}

/** 若对应版本的安装包已镜像在自托管目录中，返回直连官网地址（否则返回 null 回退 R2）。 */
export async function resolveSelfHostedUrl(
  productId: string,
  fileId: string,
  version: string | undefined,
  rootOverride?: string,
): Promise<string | null> {
  if (!version || !STABLE_VERSION_RE.test(version)) return null;
  const rootDir = await resolveMirrorRoot(rootOverride);
  if (!rootDir) return null;
  let relPath: string | null = null;
  if (productId === 'xisland' && fileId === 'dmg') relPath = `xisland/mac/XIsland-${version}.dmg`;
  else if (productId === 'xnook' && fileId === 'dmg') relPath = `xnook/mac/XNook-${version}.dmg`;
  else if (productId === 'selection-translator' && fileId === 'macos-arm64') relPath = `selectwrite/SelectWrite-${version}.zip`;
  if (!relPath) return null;
  try {
    const fileInfo = await stat(path.join(rootDir, relPath));
    return fileInfo.isFile() && fileInfo.size > 0 ? `${SITE_DOWNLOADS_BASE}/${relPath}` : null;
  } catch {
    return null;
  }
}

