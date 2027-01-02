import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mirrorSyncedProduct, readMirroredAndroidRelease, resolveSelfHostedUrl } from '../mirror.ts';
import type { ProductUpdateRow } from '../types';

let rootDir: string;

function sha256(buf: Buffer | string): string {
  return createHash('sha256').update(buf).digest('hex');
}

function makeRow(productId: string, version: string, fileId: string, name: string, body: Buffer): ProductUpdateRow {
  return {
    productId,
    name: productId,
    channel: 'github-stable',
    currentVersion: '1.0.0',
    latestVersion: version,
    status: 'update',
    message: '',
    sourceUrl: `https://github.com/Meteorkid/${productId}/releases/tag/v${version}`,
    publishedAt: '2027-01-02T13:00:00.000Z',
    releaseId: 1,
    tag: `v${version}`,
    assets: [{
      fileId,
      name,
      url: `https://github.com/Meteorkid/${productId}/releases/download/v${version}/${name}`,
      sha256: sha256(body),
      bytes: body.byteLength,
      architecture: 'macos-arm64',
      assetId: 1,
    }],
  };
}

beforeEach(async () => {
  rootDir = await mkdtemp(path.join(os.tmpdir(), 'mirror-test-'));
});

afterEach(async () => {
  await rm(rootDir, { recursive: true, force: true });
});

describe('自托管 /var/www/downloads 镜像同步', () => {
  it('X Island 同时镜像 Mac 签名清单与 Android 原始签名包', async () => {
    const dmg = Buffer.from('dmg-content');
    const apk = Buffer.from('apk-binary-bytes');
    const macManifest = Buffer.from(JSON.stringify({
      schema: 1, version: '3.2.3', dmg: 'XIsland-3.2.3.dmg', sha256: sha256(dmg), key_id: 'k1',
    }));
    const macSig = Buffer.from('bWFjLXNpZw==\n');
    const androidManifest = Buffer.from(JSON.stringify({
      schema: 1, package: 'dev.xisland.companion.debug', versionCode: 10,
      apk: 'XIsland-Companion-1.0.0-debug.9.apk', sha256: sha256(apk), size: apk.byteLength, key_id: 'k1',
    }));
    const androidSig = Buffer.from('YW5kcm9pZC1zaWc=\n');
    const fixtures = new Map<string, Buffer>([
      ['https://github.com/Meteorkid/XIsland/releases/download/v3.2.3/XIsland-3.2.3.manifest.json', macManifest],
      ['https://github.com/Meteorkid/XIsland/releases/download/v3.2.3/XIsland-3.2.3.manifest.sig', macSig],
      ['https://github.com/Meteorkid/XIsland/releases/download/v3.2.3/XIsland-Companion-Android.manifest.json', androidManifest],
      ['https://github.com/Meteorkid/XIsland/releases/download/v3.2.3/XIsland-Companion-Android.manifest.sig', androidSig],
      ['https://github.com/Meteorkid/XIsland/releases/download/v3.2.3/XIsland-Companion-1.0.0-debug.9.apk', apk],
    ]);
    const fetcher: typeof fetch = async (input) => {
      const data = fixtures.get(String(input));
      return data ? new Response(new Uint8Array(data), { status: 200 }) : new Response(null, { status: 404 });
    };
    const row = makeRow('xisland', '3.2.3', 'dmg', 'XIsland-3.2.3.dmg', dmg);
    const result = await mirrorSyncedProduct(row, [{ asset: row.assets[0], body: dmg }], { rootDir, fetcher });
    expect(result).toEqual({ mirrored: true, androidSynced: true });
    expect(await readFile(path.join(rootDir, 'xisland/mac/XIsland-3.2.3.dmg'))).toEqual(dmg);
    const latest = JSON.parse(await readFile(path.join(rootDir, 'xisland/mac/latest.json'), 'utf8'));
    expect(latest.assets[0].browser_download_url).toBe('https://www.imagentx.top/downloads/xisland/mac/XIsland-3.2.3.dmg');
    expect(await readFile(path.join(rootDir, 'xisland/android/manifest.json'))).toEqual(androidManifest);
    expect(await readFile(path.join(rootDir, 'xisland/android/XIsland-Companion-1.0.0-debug.9.apk'))).toEqual(apk);
  });

  it('Android 拒绝降级 versionCode 与篡改哈希', async () => {
    const dmg = Buffer.from('dmg-content');
    const apk = Buffer.from('apk-content');
    const macManifest = Buffer.from(JSON.stringify({
      schema: 1, version: '3.2.3', dmg: 'XIsland-3.2.3.dmg', sha256: sha256(dmg),
    }));
    const androidDir = path.join(rootDir, 'xisland/android');
    await mkdir(androidDir, { recursive: true });
    await writeFile(path.join(androidDir, 'manifest.json'), JSON.stringify({ versionCode: 12 }));
    const oldManifest = Buffer.from(JSON.stringify({
      schema: 1, package: 'dev.xisland.companion.debug', versionCode: 10,
      apk: 'XIsland-Companion-1.0.0-debug.9.apk', sha256: sha256(apk), size: apk.byteLength,
    }));
    const fetcher: typeof fetch = async (input) => {
      const url = String(input);
      if (url.endsWith('XIsland-3.2.3.manifest.json')) return new Response(macManifest, { status: 200 });
      if (url.endsWith('XIsland-3.2.3.manifest.sig')) return new Response('sig', { status: 200 });
      if (url.endsWith('XIsland-Companion-Android.manifest.json')) return new Response(oldManifest, { status: 200 });
      if (url.endsWith('XIsland-Companion-Android.manifest.sig')) return new Response('sig', { status: 200 });
      return new Response(null, { status: 404 });
    };
    const row = makeRow('xisland', '3.2.3', 'dmg', 'XIsland-3.2.3.dmg', dmg);
    const result = await mirrorSyncedProduct(row, [{ asset: row.assets[0], body: dmg }], { rootDir, fetcher });
    expect(result).toEqual({ mirrored: true, androidSynced: false });
    expect(JSON.parse(await readFile(path.join(androidDir, 'manifest.json'), 'utf8')).versionCode).toBe(12);
  });

  it('X Nook 生成校验文件与 latest.json', async () => {
    const dmg = Buffer.from('xnook-dmg');
    const row = makeRow('xnook', '2.1.2', 'dmg', 'XNook-2.1.2.dmg', dmg);
    const result = await mirrorSyncedProduct(row, [{ asset: row.assets[0], body: dmg }], { rootDir });
    expect(result).toEqual({ mirrored: true });
    expect(await readFile(path.join(rootDir, 'xnook/mac/SHA256SUMS-2.1.2.txt'), 'utf8'))
      .toBe(`${sha256(dmg)}  XNook-2.1.2.dmg\n`);
    expect(JSON.parse(await readFile(path.join(rootDir, 'xnook/mac/latest.json'), 'utf8')).dmg_url)
      .toBe('https://www.imagentx.top/downloads/xnook/mac/XNook-2.1.2.dmg');
  });

  it('SelectWrite 镜像 zip、说明与 appcast.xml', async () => {
    const zip = Buffer.from('selectwrite-zip');
    const appcast = Buffer.from('<rss><channel><item><enclosure url="https://www.imagentx.top/downloads/selectwrite/SelectWrite-1.0.8.zip"/></item></channel></rss>');
    const notes = Buffer.from('# SelectWrite 1.0.8\n');
    const fetcher: typeof fetch = async (input) => {
      const url = String(input);
      if (url.endsWith('/appcast.xml')) return new Response(appcast, { status: 200 });
      if (url.endsWith('/SelectWrite-1.0.8.md')) return new Response(notes, { status: 200 });
      return new Response(null, { status: 404 });
    };
    const row = makeRow('selection-translator', '1.0.8', 'macos-arm64', 'SelectWrite-1.0.8.zip', zip);
    const result = await mirrorSyncedProduct(row, [{ asset: row.assets[0], body: zip }], { rootDir, fetcher });
    expect(result).toEqual({ mirrored: true });
    expect(await readFile(path.join(rootDir, 'selectwrite/SelectWrite-1.0.8.zip'))).toEqual(zip);
    expect(await readFile(path.join(rootDir, 'selectwrite/SelectWrite-1.0.8.md'))).toEqual(notes);
    expect(await readFile(path.join(rootDir, 'selectwrite/appcast.xml'))).toEqual(appcast);
  });

  it('未接入自托管源的产品跳过写入，目录校验拦截篡改 SHA', async () => {
    const bin = Buffer.from('statux');
    const other = makeRow('statux', '0.6.1', 'macos-arm64', 'statux-darwin-arm64', bin);
    expect(await mirrorSyncedProduct(other, [{ asset: other.assets[0], body: bin }], { rootDir }))
      .toEqual({ mirrored: false, reason: 'no-self-hosted-feed' });

    const dmg = Buffer.from('bad-dmg');
    const badManifest = Buffer.from(JSON.stringify({
      schema: 1, version: '3.2.3', dmg: 'XIsland-3.2.3.dmg', sha256: '0'.repeat(64),
    }));
    const fetcher: typeof fetch = async (input) =>
      String(input).endsWith('.manifest.json') ? new Response(badManifest, { status: 200 }) : new Response('sig', { status: 200 });
    const row = makeRow('xisland', '3.2.3', 'dmg', 'XIsland-3.2.3.dmg', dmg);
    await expect(mirrorSyncedProduct(row, [{ asset: row.assets[0], body: dmg }], { rootDir, fetcher }))
      .rejects.toThrow(/不匹配/);
  });

  it('readMirroredAndroidRelease 与 resolveSelfHostedUrl 只返回盘上存在的合法自托管文件', async () => {
    const androidDir = path.join(rootDir, 'xisland/android');
    await mkdir(androidDir, { recursive: true });
    const apk = Buffer.from('apk-bytes');
    await writeFile(path.join(androidDir, 'XIsland-Companion-1.0.0-debug.8.apk'), apk);
    await writeFile(path.join(androidDir, 'manifest.json'), JSON.stringify({
      schema: 1, package: 'dev.xisland.companion.debug', versionCode: 9,
      versionName: '1.0.0-debug.8', apk: 'XIsland-Companion-1.0.0-debug.8.apk', sha256: sha256(apk),
    }));
    expect(await readMirroredAndroidRelease(rootDir)).toMatchObject({
      versionName: '1.0.0-debug.8',
      url: 'https://www.imagentx.top/downloads/xisland/android/XIsland-Companion-1.0.0-debug.8.apk',
    });

    const macDir = path.join(rootDir, 'xisland/mac');
    await mkdir(macDir, { recursive: true });
    await writeFile(path.join(macDir, 'XIsland-3.2.2.dmg'), Buffer.from('dmg'));
    expect(await resolveSelfHostedUrl('xisland', 'dmg', '3.2.2', rootDir))
      .toBe('https://www.imagentx.top/downloads/xisland/mac/XIsland-3.2.2.dmg');
    expect(await resolveSelfHostedUrl('xisland', 'dmg', '3.9.9', rootDir)).toBeNull();
    expect(await resolveSelfHostedUrl('statux', 'macos-arm64', '0.6.0', rootDir)).toBeNull();
  });
});
