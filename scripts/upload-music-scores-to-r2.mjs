#!/usr/bin/env node
/**
 * 将 public/music-scores/ 静态曲谱资产上传到公开 R2 桶（music-scores/<filename>）并做全量校验。
 * 用法：
 *   node scripts/upload-music-scores-to-r2.mjs --dry-run
 *   node scripts/upload-music-scores-to-r2.mjs --upload --verify
 *   node scripts/upload-music-scores-to-r2.mjs --verify
 */
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

const args = new Set(process.argv.slice(2));
const doUpload = args.has('--upload');
const doVerify = args.has('--verify');
const dryRun = args.has('--dry-run') || (!doUpload && !doVerify);

const sourceDirArg = process.argv.find((a) => a.startsWith('--dir='));
const sourceDir = resolve(sourceDirArg ? sourceDirArg.slice('--dir='.length) : 'public/music-scores');
const prefix = 'music-scores';

const CONTENT_TYPES = {
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.musicxml': 'application/vnd.recordare.musicxml+xml',
  '.mid': 'audio/midi',
  '.zip': 'application/zip',
};

const ATTACHMENT_EXTS = new Set(['.pdf', '.musicxml', '.mid', '.zip']);

function loadEnvIfMissing(filePath) {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    if (process.env[key]) continue;
    const val = trimmed.slice(eq + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    process.env[key] = val;
  }
}

loadEnvIfMissing(resolve('.env.production'));
loadEnvIfMissing(resolve('.env.local'));

if (!existsSync(sourceDir)) {
  console.error(`ERROR: 目录不存在: ${sourceDir}`);
  process.exit(1);
}

const files = readdirSync(sourceDir)
  .filter((name) => Object.hasOwn(CONTENT_TYPES, extname(name).toLowerCase()))
  .sort();

if (files.length === 0) {
  console.error(`ERROR: 未在 ${sourceDir} 找到曲谱文件`);
  process.exit(1);
}

const totalBytes = files.reduce((sum, name) => sum + statSync(join(sourceDir, name)).size, 0);
console.log(`发现 ${files.length} 个曲谱文件，总计 ${(totalBytes / 1048576).toFixed(2)} MB`);

if (dryRun) {
  console.log(`[dry-run] 示例 key: ${prefix}/${files[0]}`);
  console.log(`[dry-run] 传入 --upload --verify 执行上传与校验`);
  process.exit(0);
}

const required = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET', 'R2_PUBLIC_BASE'];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length > 0) {
  console.error(`ERROR: 缺少环境变量: ${missing.join(', ')}`);
  process.exit(1);
}

const publicBase = process.env.R2_PUBLIC_BASE.trim().replace(/\/+$/, '');
const bucket = process.env.R2_BUCKET.trim();
const client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID.trim()}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID.trim(),
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY.trim(),
  },
});

async function runPool(items, concurrency, fn) {
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const idx = cursor++;
      await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
}

if (doUpload) {
  let uploaded = 0;
  let skipped = 0;
  await runPool(files, 8, async (name) => {
    const filePath = join(sourceDir, name);
    const size = statSync(filePath).size;
    const ext = extname(name).toLowerCase();
    const key = `${prefix}/${name}`;
    try {
      const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      if (head.ContentLength === size) {
        skipped++;
        return;
      }
    } catch {
      // 对象不存在时继续上传
    }
    const safeName = name.replace(/[^a-zA-Z0-9._-]/g, '_');
    await client.send(new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: createReadStream(filePath),
      ContentLength: size,
      ContentType: CONTENT_TYPES[ext],
      CacheControl: 'public, max-age=31536000, immutable',
      ...(ATTACHMENT_EXTS.has(ext)
        ? { ContentDisposition: `attachment; filename="${safeName}"` }
        : {}),
    }));
    uploaded++;
  });
  console.log(`上传完成: uploaded=${uploaded}, skipped=${skipped}, total=${files.length}`);
}

if (doVerify) {
  let ok = 0;
  const failures = [];
  await runPool(files, 8, async (name) => {
    const filePath = join(sourceDir, name);
    const expectedSize = statSync(filePath).size;
    const url = `${publicBase}/${prefix}/${encodeURIComponent(name)}`;
    try {
      const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(15_000) });
      const actualSize = Number(res.headers.get('content-length'));
      if (res.ok && actualSize === expectedSize) {
        ok++;
      } else {
        failures.push({ name, status: res.status, expectedSize, actualSize });
      }
    } catch (error) {
      failures.push({ name, error: error instanceof Error ? error.message : String(error) });
    }
  });
  console.log(`校验完成: ok=${ok}/${files.length}, failed=${failures.length}`);
  if (failures.length > 0) {
    console.error('失败明细（前 10 条）:', JSON.stringify(failures.slice(0, 10), null, 2));
    process.exit(1);
  }
}
