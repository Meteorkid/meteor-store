#!/usr/bin/env node
/**
 * 将 4 套人体骨骼/多系统 3D 模型（.glb）上传到公开 R2 桶（skeleton-anatomy/models/v1/<filename>），
 * 并校验对象体积、SHA-256 与跨源 CORS 响应头。
 *
 * 用法：
 *   node scripts/upload-skeleton-models-to-r2.mjs --dry-run
 *   node scripts/upload-skeleton-models-to-r2.mjs --upload --verify --check-cors
 *   node scripts/upload-skeleton-models-to-r2.mjs --verify --check-cors
 *   node scripts/upload-skeleton-models-to-r2.mjs --dir=/path/to/models --upload --verify
 */
import { createHash } from 'node:crypto';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

const args = new Set(process.argv.slice(2));
const doUpload = args.has('--upload');
const doVerify = args.has('--verify');
const doCheckCors = args.has('--check-cors');
const dryRun = args.has('--dry-run') || (!doUpload && !doVerify && !doCheckCors);

const sourceDirArg = process.argv.find((a) => a.startsWith('--dir='));
const sourceDir = resolve(
  sourceDirArg ? sourceDirArg.slice('--dir='.length) : 'public/apps/skeleton-anatomy/models',
);
const prefixArg = process.argv.find((a) => a.startsWith('--prefix='));
const prefix = (prefixArg ? prefixArg.slice('--prefix='.length) : 'skeleton-anatomy/models/v1')
  .replace(/^\/+|\/+$/g, '');
const originArg = process.argv.find((a) => a.startsWith('--origin='));
const checkOrigin = originArg ? originArg.slice('--origin='.length) : 'https://www.imagentx.top';

const MODEL_FILES = [
  'ct_derived_human_skeleton.glb',
  'bp3d_skeleton_242.glb',
  'anatomy-male.glb',
  'anatomy-female.glb',
];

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

function sha256File(filePath) {
  const hash = createHash('sha256');
  hash.update(readFileSync(filePath));
  return hash.digest('hex');
}

const fileMeta = MODEL_FILES.map((name) => {
  const filePath = join(sourceDir, name);
  if (!existsSync(filePath)) {
    console.error(`ERROR: 缺少模型文件: ${filePath}`);
    process.exit(1);
  }
  const size = statSync(filePath).size;
  const sha256 = sha256File(filePath);
  return { name, filePath, size, sha256, key: `${prefix}/${name}` };
});

const totalBytes = fileMeta.reduce((sum, item) => sum + item.size, 0);
console.log(`发现 ${fileMeta.length} 个模型文件，总计 ${(totalBytes / 1048576).toFixed(2)} MiB`);
for (const item of fileMeta) {
  console.log(`  - ${item.name} (${item.size} B, sha256=${item.sha256.slice(0, 12)}…) -> ${item.key}`);
}

if (dryRun) {
  console.log('[dry-run] 传入 --upload --verify --check-cors 执行上传、校验与 CORS 检查');
  process.exit(0);
}

const required = ['R2_PUBLIC_BASE'];
if (doUpload) {
  required.push('R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET');
}
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length > 0) {
  console.error(`ERROR: 缺少环境变量: ${missing.join(', ')}`);
  process.exit(1);
}

const publicBase = process.env.R2_PUBLIC_BASE.trim().replace(/\/+$/, '');

if (doUpload) {
  const bucket = process.env.R2_BUCKET.trim();
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${process.env.R2_ACCOUNT_ID.trim()}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID.trim(),
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY.trim(),
    },
  });

  let uploaded = 0;
  let skipped = 0;
  for (const item of fileMeta) {
    let alreadyMatches = false;
    try {
      const head = await client.send(new HeadObjectCommand({ Bucket: bucket, Key: item.key }));
      if (head.ContentLength === item.size && head.Metadata?.sha256 === item.sha256) {
        alreadyMatches = true;
      }
    } catch {
      // 对象不存在时继续上传
    }
    if (alreadyMatches) {
      console.log(`[skip] ${item.key} (size + sha256 match)`);
      skipped++;
      continue;
    }
    await client.send(new PutObjectCommand({
      Bucket: bucket,
      Key: item.key,
      Body: createReadStream(item.filePath),
      ContentLength: item.size,
      ContentType: 'model/gltf-binary',
      CacheControl: 'public, max-age=31536000, immutable',
      Metadata: { sha256: item.sha256 },
    }));
    console.log(`[upload] ${item.key} (${item.size} B)`);
    uploaded++;
  }
  console.log(`上传完成: uploaded=${uploaded}, skipped=${skipped}, total=${fileMeta.length}`);
}

if (doVerify) {
  let ok = 0;
  const failures = [];
  for (const item of fileMeta) {
    const url = `${publicBase}/${item.key}`;
    try {
      const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20_000) });
      const actualSize = Number(res.headers.get('content-length'));
      const contentType = res.headers.get('content-type') || '';
      const cacheControl = res.headers.get('cache-control') || '';
      if (res.ok && actualSize === item.size && contentType.includes('model/gltf-binary')) {
        console.log(`[ok] ${url} (${actualSize} B, ${contentType}, ${cacheControl})`);
        ok++;
      } else {
        failures.push({ name: item.name, status: res.status, expectedSize: item.size, actualSize, contentType });
      }
    } catch (error) {
      failures.push({ name: item.name, error: error instanceof Error ? error.message : String(error) });
    }
  }
  console.log(`公网 HEAD 校验: ok=${ok}/${fileMeta.length}, failed=${failures.length}`);
  if (failures.length > 0) {
    console.error('失败明细:', JSON.stringify(failures, null, 2));
    process.exit(1);
  }
}

if (doCheckCors) {
  const testUrl = `${publicBase}/${fileMeta[0].key}`;
  const getRes = await fetch(testUrl, {
    method: 'GET',
    headers: { Origin: checkOrigin, Range: 'bytes=0-15' },
    signal: AbortSignal.timeout(15_000),
  });
  await getRes.arrayBuffer();
  const acao = getRes.headers.get('access-control-allow-origin');
  const optRes = await fetch(testUrl, {
    method: 'OPTIONS',
    headers: { Origin: checkOrigin, 'Access-Control-Request-Method': 'GET' },
    signal: AbortSignal.timeout(15_000),
  });
  const optAcao = optRes.headers.get('access-control-allow-origin');
  console.log(
    `CORS 检查 (${checkOrigin}): GET=${getRes.status} ACAO=${acao ?? 'MISSING'}, OPTIONS=${optRes.status} ACAO=${optAcao ?? 'MISSING'}`,
  );
  if (!acao) {
    console.error('WARN: R2 桶尚未配置 CORS（缺乏 Access-Control-Allow-Origin）。请在启用 SKELETON_MODELS_BASE 前先配置桶 CORS。');
    process.exitCode = 2;
  }
}
