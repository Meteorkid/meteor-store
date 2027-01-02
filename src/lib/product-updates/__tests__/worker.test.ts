import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readCurrentCatalog, writeCatalog } from '../catalog.ts';
import { verifyInspectedRow } from '../discovery.ts';
import { runProductUpdateJob } from '../worker.ts';
import type { MirrorResult } from '../mirror.ts';
import { readStateFile, writeStateFile } from '../state.ts';
import type { JobRecord } from '../state.ts';
import type { ProductUpdateRow } from '../types';
import { duoCastZip, windowsZip } from './zip-fixture';

let directory: string;
const body = Buffer.alloc(1024);
body.write('koly', 512);
const hash = createHash('sha256').update(body).digest('hex');
const duocastBody = duoCastZip();
const duocastHash = createHash('sha256').update(duocastBody).digest('hex');
function row(productId = 'xisland'): ProductUpdateRow {
  const repository = productId === 'duocast' ? 'duocast' : productId === 'xisland' ? 'XIsland' : 'XNook';
  const name = productId === 'duocast' ? 'DuoCast' : repository;
  const fileId = productId === 'duocast' ? 'macos-arm64' : 'dmg';
  const fileName = productId === 'duocast' ? 'DuoCast-2.1.0-macOS-arm64.zip' : `${name}-2.1.0.dmg`;
  const bytes = productId === 'duocast' ? duocastBody.length : body.length;
  const sha256 = productId === 'duocast' ? duocastHash : hash;
  return { productId, name, channel: 'github-stable', currentVersion: '1.0.0', latestVersion: '2.1.0', status: 'update',
    message: '', sourceUrl: `https://github.com/Meteorkid/${repository}/releases/tag/v2.1.0`, publishedAt: new Date().toISOString(), releaseId: 42, tag: 'v2.1.0',
    assets: [{ fileId, name: fileName, url: `https://github.com/Meteorkid/${repository}/releases/download/v2.1.0/${fileName}`, bytes, sha256, architecture: 'macos-arm64', assetId: 1 }] };
}
function statuxRow(): { release: ProductUpdateRow; binaries: Buffer[] } {
  const architectures = ['macos-arm64', 'macos-x64'] as const;
  const binaries = architectures.map((_, index) => {
    const binary = Buffer.alloc(32);
    binary.writeUInt32LE(0xfeedfacf);
    binary.writeUInt32LE(index === 0 ? 0x0100000c : 0x01000007, 4);
    return binary;
  });
  const releaseUrl = 'https://github.com/Meteorkid/statux/releases';
  return {
    binaries,
    release: {
      ...row(), productId: 'statux', name: 'Statux', currentVersion: '0.4.3', latestVersion: '0.6.0',
      tag: 'v0.6.0', sourceUrl: `${releaseUrl}/tag/v0.6.0`,
      assets: architectures.map((architecture, index) => {
        const name = `statux-darwin-${architecture.slice('macos-'.length)}`;
        return {
          fileId: architecture, architecture, name, assetId: index + 1,
          url: `${releaseUrl}/download/v0.6.0/${name}`, bytes: binaries[index].length,
          sha256: createHash('sha256').update(binaries[index]).digest('hex'),
        };
      }),
    },
  };
}
async function queue(rows = [row()]): Promise<JobRecord> {
  const record: JobRecord = {
    check: { id: randomUUID(), checkedAt: new Date().toISOString(), baseRevision: (await readCurrentCatalog()).revision, rows },
    job: { id: randomUUID(), checkId: '', status: 'queued', startedAt: new Date().toISOString(), updatedAt: new Date().toISOString(), finishedAt: null,
      rows: rows.filter(row => row.status === 'update').map(row => ({ productId: row.productId, platform: row.platform, status: 'pending', message: '' })) }, pid: null,
  };
  record.job.checkId = record.check.id;
  await writeStateFile('job', record);
  return record;
}
const dependencies = () => ({
  verifyRow: vi.fn(async () => undefined),
  download: vi.fn(async (): Promise<Buffer> => body),
  upload: vi.fn(async () => undefined),
  mirror: vi.fn(async (): Promise<MirrorResult> => ({ mirrored: false, reason: 'test-skip' })),
});
beforeEach(async () => { directory = await mkdtemp(path.join(os.tmpdir(), 'update-worker-')); vi.stubEnv('PRODUCT_UPDATES_DIR', directory); });
afterEach(async () => { vi.restoreAllMocks(); vi.unstubAllEnvs(); await rm(directory, { recursive: true, force: true }); });

describe('产品更新后台任务（隔离安装包与存储）', () => {
  it('先上传并回读确认，再切换目录，保留权限和稳定文件ID', async () => {
    const record = await queue(); const deps = dependencies();
    deps.upload.mockImplementation(async () => { expect((await readCurrentCatalog()).catalog.downloads).toEqual({}); });
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.verifyRow).toHaveBeenCalledWith(record.check.rows[0]);
    expect(deps.upload).toHaveBeenCalledWith('releases/xisland/2.1.0/XIsland-2.1.0.dmg', body, record.check.rows[0].assets[0], expect.any(AbortSignal));
    expect((await readCurrentCatalog()).current.find(p => p.productId === 'xisland')?.downloads[0]).toMatchObject({ id: 'dmg', gated: true, version: '2.1.0', sha256: hash });
    expect((await readStateFile<JobRecord>('job'))?.job).toMatchObject({ status: 'completed', rows: [{ productId: 'xisland', status: 'synced' }] });
  });
  it('单项失败时只切换成功产品，准确显示部分完成', async () => {
    const record = await queue([row(), row('xnook')]); const deps = dependencies();
    deps.upload.mockImplementationOnce(async () => { throw new Error('fixture failure'); });
    await runProductUpdateJob(record.job.id, deps);
    const catalog = await readCurrentCatalog();
    expect(catalog.catalog.downloads.xisland).toBeUndefined();
    expect(catalog.catalog.downloads.xnook.dmg.version).toBe('2.1.0');
    expect((await readStateFile<JobRecord>('job'))?.job).toMatchObject({
      status: 'partial',
      rows: [{ status: 'failed', message: '私有存储上传或回读校验失败，此产品保留原下载' }, { status: 'synced' }],
    });
  });
  it('任务时限覆盖 Statux 两个大包的下载与存储时限', async () => {
    const { release } = statuxRow();
    release.assets[0].bytes = 91_356_162;
    release.assets[1].bytes = 100_430_128;
    const record = await queue([release, row('xnook')]);
    const timeout = vi.spyOn(AbortSignal, 'timeout');
    const deps = dependencies();
    deps.download.mockRejectedValueOnce(new DOMException('fixture download timeout', 'TimeoutError'));

    await runProductUpdateJob(record.job.id, deps);

    const statuxTransferMs = Math.ceil((91_356_162 + 100_430_128) / (16 * 1024) * 1000);
    expect(timeout.mock.calls[0]?.[0]).toBeGreaterThan(statuxTransferMs + 2 * 5 * 60_000 + 15 * 60_000);
    expect((await readStateFile<JobRecord>('job'))?.job.rows[0]).toMatchObject({
      status: 'failed', message: '下载安装包超时，此产品保留原下载',
    });
  });
  it('Statux 的 Intel 包失败时，已上传的 Apple 芯片包也不切换到新版本', async () => {
    const { release, binaries } = statuxRow();
    const record = await queue([release]);
    const deps = dependencies();
    deps.download.mockResolvedValueOnce(binaries[0]).mockRejectedValueOnce(new Error('fixture download failed'));

    await runProductUpdateJob(record.job.id, deps);

    expect(deps.upload).toHaveBeenCalledTimes(1);
    expect(deps.upload.mock.calls[0]).toEqual([
      'releases/statux/0.6.0/statux-darwin-arm64', binaries[0], release.assets[0], expect.any(AbortSignal),
    ]);
    const { current } = await readCurrentCatalog();
    expect(current.find(product => product.productId === 'statux')?.downloads.map(download => download.version)).toEqual(['0.4.3', '0.4.3']);
  });
  it('DuoCast ZIP 下载校验后上传固定对象并切换下载目录', async () => {
    const record = await queue([row('duocast')]); const deps = dependencies();
    deps.download.mockResolvedValue(duocastBody);
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.upload).toHaveBeenCalledWith(
      'releases/duocast/2.1.0/DuoCast-2.1.0-macOS-arm64.zip',
      duocastBody,
      record.check.rows[0].assets[0],
      expect.any(AbortSignal),
    );
    expect((await readCurrentCatalog()).catalog.downloads.duocast['macos-arm64']).toMatchObject({
      version: '2.1.0', sha256: duocastHash, r2Key: 'releases/duocast/2.1.0/DuoCast-2.1.0-macOS-arm64.zip',
    });
    expect((await readStateFile<JobRecord>('job'))?.job.status).toBe('completed');
  });
  it.each([true, false])('两个 DuoCast 渠道独立切换，Windows 回读成功为 %s', async success => {
    const mac = { ...row('duocast'), platform: 'macos' as const };
    const windows = windowsZip();
    const name = 'DuoCast-v0.1.19-win-x64-portable.zip';
    const releaseUrl = 'https://github.com/Meteorkid/duocast/releases';
    const win: ProductUpdateRow = {
      ...mac, platform: 'windows', currentVersion: '0.1.18', latestVersion: '0.1.19', releaseId: 43,
      tag: 'v0.1.19-windows', sourceUrl: releaseUrl + '/tag/v0.1.19-windows',
      assets: [{
        name, fileId: 'windows-x64', architecture: 'windows-x64', assetId: 2, bytes: windows.length,
        url: releaseUrl + '/download/v0.1.19-windows/' + name, sha256: createHash('sha256').update(windows).digest('hex'),
      }],
    };
    const record = await queue([mac, win]);
    const deps = dependencies();
    deps.download.mockResolvedValueOnce(duocastBody).mockResolvedValueOnce(windows);
    if (!success) deps.upload.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('read-back failed'));
    await runProductUpdateJob(record.job.id, deps);
    const { catalog } = await readCurrentCatalog();
    expect(catalog.downloads.duocast['macos-arm64'].version).toBe('2.1.0');
    expect(catalog.downloads.duocast['windows-x64']?.r2Key).toBe(success ? 'releases/duocast/0.1.19/' + name : undefined);
    expect((await readStateFile<JobRecord>('job'))?.job).toMatchObject({
      status: success ? 'completed' : 'partial',
      rows: [{ platform: 'macos', status: 'synced' }, { platform: 'windows', status: success ? 'synced' : 'failed' }],
    });
  });
  it('hash错误阻止上传且不生成发布目录', async () => {
    const record = await queue(); const deps = dependencies(); deps.download.mockResolvedValue(Buffer.from('incorrect'));
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.upload).not.toHaveBeenCalled();
    expect(await readdir(directory)).not.toContain('catalog.json');
    expect((await readStateFile<JobRecord>('job'))?.job).toMatchObject({
      status: 'failed', rows: [{ status: 'failed', message: '下载安装包或校验文件失败，此产品保留原下载' }],
    });
  });
  it('来源复核失败保留旧下载，错误不泄漏原始签名参数', async () => {
    const record = await queue(); const deps = dependencies(); deps.verifyRow.mockRejectedValue(new Error('https://secret?token=PRIVATE'));
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.download).not.toHaveBeenCalled();
    expect(await readFile(path.join(directory, 'job.json'), 'utf8')).not.toContain('PRIVATE');
    expect((await readStateFile<JobRecord>('job'))?.job.rows[0].message).toBe('官方发布复核失败，此产品保留原下载');
    expect((await readCurrentCatalog()).catalog.downloads).toEqual({});
  });
  it('复核正式发布时遇到限流，进度保留重试时间，不下载或切换文件', async () => {
    const record = await queue([row('duocast')]);
    const deps = dependencies();
    const fetcher = async () => new Response(null, { status: 403, headers: { 'retry-after': '90' } });
    const now = Date.now();
    await runProductUpdateJob(record.job.id, { ...deps, verifyRow: entry => verifyInspectedRow(entry, { fetcher }) });
    const progress = (await readStateFile<JobRecord>('job'))!.job.rows[0];
    expect(progress).toMatchObject({ status: 'failed', message: 'GitHub 发布查询已达限额，请稍后重试。' });
    expect(Date.parse(progress.retryAt!)).toBeGreaterThanOrEqual(now + 90_000);
    expect(deps.download).not.toHaveBeenCalled();
    expect((await readCurrentCatalog()).catalog.downloads).toEqual({});
  });
  it('启动前目录变更拒绝任务', async () => {
    const record = await queue(); const deps = dependencies();
    const base = await readCurrentCatalog();
    await writeCatalog({ ...base.catalog, updatedAt: new Date().toISOString(), downloads: { omnicrawl: { pypi: { version: '0.3.0', url: 'https://pypi.org/project/omnicrawl-core/' } } } }, base.revision);
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.verifyRow).not.toHaveBeenCalled();
    expect((await readStateFile<JobRecord>('job'))?.job.status).toBe('failed');
  });
  it('上传期间目录变更时拒绝覆盖最新目录', async () => {
    const record = await queue(); const deps = dependencies();
    deps.upload.mockImplementation(async () => {
      const base = await readCurrentCatalog();
      await writeCatalog({ ...base.catalog, updatedAt: new Date().toISOString(), downloads: { omnicrawl: { pypi: { version: '0.3.0', url: 'https://pypi.org/project/omnicrawl-core/' } } } }, base.revision);
    });
    await runProductUpdateJob(record.job.id, deps);
    expect((await readCurrentCatalog()).catalog.downloads.xisland).toBeUndefined();
    expect((await readStateFile<JobRecord>('job'))?.job.status).toBe('failed');
  });
  it('过期检查不发起下载，重放完成任务不重复执行', async () => {
    const record = await queue(); const deps = dependencies(); record.check.checkedAt = '2020-01-01T00:00:00.000Z'; await writeStateFile('job', record);
    await runProductUpdateJob(record.job.id, deps); await runProductUpdateJob(record.job.id, deps);
    expect(deps.verifyRow).not.toHaveBeenCalled();
  });
  it('PyPI 同步只发布固定链接与已复核版本，不调用 R2', async () => {
    const pypi: ProductUpdateRow = { ...row(), productId: 'omnicrawl', channel: 'pypi', latestVersion: '0.3.0', assets: [],
      link: { fileId: 'pypi', version: '0.3.0', packageName: 'omnicrawl-core', url: 'https://pypi.org/project/omnicrawl-core/' } };
    const record = await queue([pypi]); const deps = dependencies(); await runProductUpdateJob(record.job.id, deps);
    expect(deps.upload).not.toHaveBeenCalled(); expect(deps.download).not.toHaveBeenCalled();
    expect((await readCurrentCatalog()).catalog.downloads.omnicrawl.pypi.version).toBe('0.3.0');
  });
  it('目录切换成功后才执行自托管镜像，镜像成功显示双同步文案', async () => {
    const record = await queue([row('xisland')]); const deps = dependencies();
    deps.mirror.mockImplementation(async () => {
      expect((await readCurrentCatalog()).catalog.downloads.xisland.dmg.version).toBe('2.1.0');
      return { mirrored: true, androidSynced: true };
    });
    await runProductUpdateJob(record.job.id, deps);
    expect(deps.mirror).toHaveBeenCalledTimes(1);
    expect((await readStateFile<JobRecord>('job'))?.job.rows[0]).toMatchObject({
      status: 'synced', message: '已更新网站下载与自托管更新源（含 Android）',
    });
  });
  it('自托管镜像失败时不回滚已成功的网页下载，并给出明确提示', async () => {
    const record = await queue([row('xnook')]); const deps = dependencies();
    deps.mirror.mockRejectedValue(new Error('disk full'));
    await runProductUpdateJob(record.job.id, deps);
    expect((await readCurrentCatalog()).catalog.downloads.xnook.dmg.version).toBe('2.1.0');
    expect((await readStateFile<JobRecord>('job'))?.job.rows[0]).toMatchObject({
      status: 'synced', message: '已更新网站下载（自托管更新源同步失败，请稍后重试）',
    });
  });
});
