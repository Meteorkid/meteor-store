import { readCurrentCatalog, writeCatalog } from './catalog.ts';
import { GitHubRateLimitError, verifyInspectedRow } from './discovery.ts';
import { updateKey } from './registry.ts';
import { ARTIFACT_STORAGE_TIMEOUT_MS, artifactDownloadTimeoutMs, assertArtifact, downloadArtifact, uploadVerifiedArtifact } from './artifact.ts';
import { mirrorSyncedProduct } from './mirror.ts';
import type { DownloadedArtifact, MirrorResult } from './mirror.ts';
import { processIdentity, readStateFile, writeStateFile } from './state.ts';
import type { JobRecord } from './state.ts';
import type { ProductUpdateRow, ReleaseAsset } from './types';

interface WorkerDependencies {
  verifyRow: (row: ProductUpdateRow) => Promise<void>;
  download: (asset: ReleaseAsset, signal: AbortSignal) => Promise<Buffer>;
  upload: (key: string, body: Buffer, asset: ReleaseAsset, signal: AbortSignal) => Promise<void>;
  mirror: (row: ProductUpdateRow, files: DownloadedArtifact[], signal: AbortSignal) => Promise<MirrorResult>;
}

const failureMessages = {
  source: '官方发布复核失败，此产品保留原下载',
  download: '下载安装包或校验文件失败，此产品保留原下载',
  storage: '私有存储上传或回读校验失败，此产品保留原下载',
};

export async function runProductUpdateJob(id: string, dependencies: Partial<WorkerDependencies> = {}): Promise<void> {
  const record = await readStateFile<JobRecord>('job');
  if (!record || record.job.id !== id || record.job.status !== 'queued') return;
  const { job, check } = record;
  const deps = {
    verifyRow: verifyInspectedRow,
    download: downloadArtifact,
    upload: uploadVerifiedArtifact,
    mirror: (row: ProductUpdateRow, files: DownloadedArtifact[], abortSignal: AbortSignal) =>
      mirrorSyncedProduct(row, files, { signal: abortSignal }),
    ...dependencies,
  };
  const updates = check.rows.filter(row => row.status === 'update');
  const mirroredPayloads = new Map<string, { row: ProductUpdateRow; files: DownloadedArtifact[] }>();
  // 按顺序同步，任务时限需覆盖每个包的下载与存储，并为来源复核和目录写入留时间。
  const jobBudgetMs = updates.reduce((total, row) => total + 60_000 + row.assets.reduce(
    (assetTotal, asset) => assetTotal + artifactDownloadTimeoutMs(asset) + ARTIFACT_STORAGE_TIMEOUT_MS, 0
  ), 60_000);
  const signal = AbortSignal.timeout(Math.max(30 * 60_000, jobBudgetMs));
  async function save() {
    const latest = await readStateFile<JobRecord>('job');
    if (latest?.job.id !== id) throw new Error('同步任务已被替换');
    job.updatedAt = new Date().toISOString();
    await writeStateFile('job', record);
  }
  record.pid = process.pid;
  record.processIdentity = await processIdentity(process.pid);
  job.status = 'running';
  await save();
  try {
    const base = await readCurrentCatalog();
    if (base.catalogError || base.revision !== check.baseRevision) throw new Error('下载目录已变化，请重新检查');
    if (Date.now() - Date.parse(check.checkedAt) > 3_600_000) throw new Error('检查已过期，请重新检查');
    const catalog = structuredClone(base.catalog);
    let verified = 0;
    for (const row of updates) {
      const progress = job.rows.find(item => updateKey(item) === updateKey(row));
      if (!progress) throw new Error('任务与检查记录不一致');
      let phase: keyof typeof failureMessages = 'source';
      try {
        signal.throwIfAborted();
        progress.status = 'downloading'; progress.message = '复核正式发布记录'; await save();
        await deps.verifyRow(row);
        if (!row.latestVersion) throw new Error('发布记录缺少版本');
        const downloads = { ...catalog.downloads[row.productId] };
        if (row.channel === 'pypi' && row.link) {
          downloads[row.link.fileId] = { version: row.link.version, url: row.link.url };
        } else {
          if (!row.assets.length) throw new Error('发布记录缺少安装包');
          const downloaded: DownloadedArtifact[] = [];
          for (const asset of row.assets) {
            phase = 'download';
            progress.status = 'downloading'; progress.message = '下载并校验正式安装包'; await save();
            const body = await deps.download(asset, signal);
            assertArtifact(body, asset);
            const key = `releases/${row.productId}/${row.latestVersion}/${asset.name}`;
            phase = 'storage';
            progress.status = 'uploading'; progress.message = '上传到私有存储并完整回读校验'; await save();
            await deps.upload(key, body, asset, signal);
            downloads[asset.fileId] = { version: row.latestVersion, sha256: asset.sha256, r2Key: key };
            downloaded.push({ asset, body });
          }
          mirroredPayloads.set(updateKey(row), { row, files: downloaded });
        }
        catalog.downloads[row.productId] = downloads;
        progress.status = 'verified'; progress.message = '校验通过，等待切换下载目录'; verified++;
      } catch (error) {
        progress.status = 'failed';
        // 仅保存固定文案，避免把 GitHub 签名跳转地址或存储凭据写进状态。
        if (signal.aborted) {
          progress.message = '同步超过本次任务时限，此产品保留原下载';
        } else if (phase === 'source' && error instanceof GitHubRateLimitError) {
          progress.message = error.message;
          progress.retryAt = error.retryAt;
        } else if (phase === 'download' && error instanceof Error && error.name === 'TimeoutError') {
          progress.message = '下载安装包超时，此产品保留原下载';
        } else {
          progress.message = failureMessages[phase];
        }
      }
      await save();
    }
    if (verified) {
      signal.throwIfAborted();
      await save();
      catalog.updatedAt = new Date().toISOString();
      await writeCatalog(catalog, check.baseRevision);
      for (const item of job.rows) {
        if (item.status !== 'verified') continue;
        item.status = 'synced';
        const payload = mirroredPayloads.get(updateKey(item));
        if (!payload) {
          item.message = '已更新网站下载';
          continue;
        }
        try {
          const result = await deps.mirror(payload.row, payload.files, signal);
          item.message = result.mirrored
            ? (result.androidSynced ? '已更新网站下载与自托管更新源（含 Android）' : '已更新网站下载与自托管更新源')
            : '已更新网站下载';
        } catch {
          // R2 与网页下载目录已切换成功；镜像失败只告警，不回滚已校验的网页下载。
          item.message = '已更新网站下载（自托管更新源同步失败，请稍后重试）';
        }
      }
    }
    job.status = !verified ? 'failed' : job.rows.some(item => item.status === 'failed') ? 'partial' : 'completed';
    if (!verified) job.error = '本次没有更新下载，请重新检查来源和私有存储配置';
  } catch {
    job.status = 'failed';
    job.error = '同步未能完成，请重新检查当前下载目录；已上传的包不会覆盖原文件';
    for (const item of job.rows) {
      if (item.status !== 'synced' && item.status !== 'failed') { item.status = 'failed'; item.message = '下载目录未切换'; }
    }
  }
  job.finishedAt = new Date().toISOString();
  await save();
}
