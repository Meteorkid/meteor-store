import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { NextRequest } from 'next/server';
import { products } from '@/data/products';

vi.mock('@/lib/rate-limit', () => ({
  getClientIp: () => '127.0.0.1',
  rateLimit: async () => ({ limited: false }),
}));

const getSession = vi.fn();
vi.mock('@/lib/auth', () => ({ getSession: () => getSession() }));

const getUserEntitlements = vi.fn();
vi.mock('@/lib/entitlements', () => ({
  getUserEntitlements: (...args: unknown[]) => getUserEntitlements(...args),
}));

const createSignedReleaseUrl = vi.fn();
vi.mock('@/lib/release-storage', () => ({
  createSignedReleaseUrl: (...args: unknown[]) => createSignedReleaseUrl(...args),
}));

/**
 * 产品目录用夹具而不是真实数据：门控与否是逐条配置的，
 * 测试不该跟着 products.ts 的商业调整一起红。
 */
const getProductWithCurrentDownloads = vi.fn();
vi.mock('@/lib/product-updates/catalog', () => ({
  getProductWithCurrentDownloads: (id: string) => getProductWithCurrentDownloads(id),
}));

const gatedProduct = {
  id: 'xnook',
  downloads: [
    { id: 'xnook-dmg', label: {}, icon: 'dmg', r2Key: 'releases/xnook/1.0.0/XNook.dmg', gated: true },
    { id: 'public-r2', label: {}, icon: 'zip', r2Key: 'releases/statux/0.4.3/statux-darwin-arm64' },
    { id: 'public-zip', label: {}, icon: 'zip', url: 'https://example.com/x.zip' },
    { id: 'broken', label: {}, icon: 'dmg', gated: true },
  ],
};

function get(productId: string, file: string): [NextRequest, { params: Promise<{ productId: string }> }] {
  const request = new Request(
    `https://www.imagentx.top/api/download/${productId}?file=${file}`,
  ) as unknown as NextRequest;
  return [request, { params: Promise.resolve({ productId }) }];
}

describe('安装包下载', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getProductWithCurrentDownloads.mockResolvedValue(gatedProduct);
    getSession.mockResolvedValue({ userId: 'u1', email: 'a@b.com' });
    getUserEntitlements.mockResolvedValue([{ productId: 'xnook' }]);
    createSignedReleaseUrl.mockResolvedValue('https://r2.example.com/signed?sig=abc');
  });

  it('产品或下载条目不存在时 404', async () => {
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'nope'));

    expect(response.status).toBe(404);
  });

  it('公开条目直接跳外链，不需要登录', async () => {
    getSession.mockResolvedValue(null);
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'public-zip'));

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://example.com/x.zip');
  });

  it('免费 R2 对象也签发私有链接，无需登录', async () => {
    getSession.mockResolvedValue(null);
    createSignedReleaseUrl.mockResolvedValue('https://r2.example.com/signed-public?sig=x');
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'public-r2'));

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://r2.example.com/signed-public?sig=x');
    // 免费安装包同样走私有 bucket 预签名，不校验授权但也不落公开地址
    expect(createSignedReleaseUrl).toHaveBeenCalledWith(
      'releases/statux/0.4.3/statux-darwin-arm64',
      'statux-darwin-arm64',
    );
  });

  it('DuoCast 的正式 macOS 下载对游客签发私有链接，不查询账户授权', async () => {
    getProductWithCurrentDownloads.mockResolvedValue(products.find(product => product.id === 'duocast'));
    getSession.mockResolvedValue(null);
    const { GET } = await import('../[productId]/route');
    const response = await GET(...get('duocast', 'macos-arm64'));
    expect(response.status).toBe(302);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(getSession).not.toHaveBeenCalled();
    expect(getUserEntitlements).not.toHaveBeenCalled();
    expect(createSignedReleaseUrl).toHaveBeenCalledWith(
      'releases/duocast/0.1.1/DuoCast-0.1.1-macOS-arm64.zip',
      'DuoCast-0.1.1-macOS-arm64.zip',
    );
  });

  it.each([
    ['duocast', 'windows-x64', '0.1.19', 'DuoCast-v0.1.19-win-x64-portable.zip'],
    ['selection-translator', 'macos-arm64', '1.0.3', 'SelectWrite-1.0.3.zip'],
    ['maclike', 'windows-x64', '1.20.1', 'MacLike-Core-v1.20.1.zip'],
  ])('%s 同一下载入口从官方外链切到已校验的新对象，游客无需登录', async (id, file, version, name) => {
    const directory = await mkdtemp(path.join(tmpdir(), 'download-route-'));
    vi.stubEnv('PRODUCT_UPDATES_DIR', directory);
    try {
      const catalog = await vi.importActual<typeof import('@/lib/product-updates/catalog')>('@/lib/product-updates/catalog');
      getProductWithCurrentDownloads.mockImplementation(catalog.getProductWithCurrentDownloads);
      const { GET } = await import('../[productId]/route');
      const previous = await GET(...get(id, file));
      expect(previous.headers.get('location')).toMatch(/^https:\/\/github\.com\/Meteorkid\//);
      const r2Key = `releases/${id}/${version}/${name}`;
      await catalog.writeCatalog({
        version: 1, updatedAt: new Date().toISOString(),
        downloads: { [id]: { [file]: { version, sha256: 'a'.repeat(64), r2Key } } },
      }, (await catalog.readCurrentCatalog()).revision);
      const updated = await GET(...get(id, file));
      expect(updated.status).toBe(302);
      expect(updated.headers.get('location')).toBe('https://r2.example.com/signed?sig=abc');
      expect(updated.headers.get('cache-control')).toBe('no-store');
      expect(createSignedReleaseUrl).toHaveBeenCalledExactlyOnceWith(r2Key, name);
      expect(getSession).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
      await rm(directory, { recursive: true, force: true });
    }
  });

  it('门控条目未登录时 401，不签发任何链接', async () => {
    getSession.mockResolvedValue(null);
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'xnook-dmg'));

    expect(response.status).toBe(401);
    expect(createSignedReleaseUrl).not.toHaveBeenCalled();
  });

  it('登录了但没有该产品授权时 403，不签发任何链接', async () => {
    getUserEntitlements.mockResolvedValue([{ productId: 'tollow' }]);
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'xnook-dmg'));

    expect(response.status).toBe(403);
    expect(createSignedReleaseUrl).not.toHaveBeenCalled();
  });

  it('有授权时签发短时效链接并 302，且禁止缓存', async () => {
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'xnook-dmg'));

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://r2.example.com/signed?sig=abc');
    // 签名链接短时有效，被 CDN 缓存下来就等于把门控作废
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(createSignedReleaseUrl).toHaveBeenCalledWith(
      'releases/xnook/1.0.0/XNook.dmg',
      'XNook.dmg',
    );
  });

  it('每次下载从动态目录取当前对象，仍按原门控验证授权', async () => {
    getProductWithCurrentDownloads.mockResolvedValue({
      ...gatedProduct,
      downloads: [{ id: 'dmg', gated: true, r2Key: 'releases/xnook/1.4.0/XNook-1.4.0.dmg' }],
    });
    const { GET } = await import('../[productId]/route');
    const response = await GET(...get('xnook', 'dmg'));
    expect(response.status).toBe(302);
    expect(getProductWithCurrentDownloads).toHaveBeenCalledWith('xnook');
    expect(getUserEntitlements).toHaveBeenCalledWith('u1', 'a@b.com');
    expect(createSignedReleaseUrl).toHaveBeenCalledWith('releases/xnook/1.4.0/XNook-1.4.0.dmg', 'XNook-1.4.0.dmg');

    getSession.mockResolvedValue(null);
    createSignedReleaseUrl.mockClear();
    expect((await GET(...get('xnook', 'dmg'))).status).toBe(401);
    expect(createSignedReleaseUrl).not.toHaveBeenCalled();
  });

  it('标了门控却没配 r2Key 时拒绝，不回退到公开地址', async () => {
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xnook', 'broken'));

    // 挂在公开外链上的「门控」是自欺欺人，宁可 503 也不能放行
    expect(response.status).toBe(503);
    expect(createSignedReleaseUrl).not.toHaveBeenCalled();
  });

  it('XIsland Android 预览 APK 无需登录，直接 302 到自托管官网', async () => {
    getSession.mockResolvedValue(null);
    getProductWithCurrentDownloads.mockResolvedValue(products.find(product => product.id === 'xisland'));
    const { GET } = await import('../[productId]/route');

    const response = await GET(...get('xisland', 'android-apk'));

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toMatch(/^https:\/\/www\.imagentx\.top\/downloads\/xisland\/android\/XIsland-Companion-.*\.apk$/);
    expect(createSignedReleaseUrl).not.toHaveBeenCalled();
  });
});
