#!/usr/bin/env node
/**
 * 把学习 App 的 APK 传到**公开** bucket，并打印一条可以粘进
 * `public/app-version.json` 的记录（版本号、直链、sha256、体积）。
 *
 * 为什么用公开 bucket：APK 本来就是要发给任何人装的，没有授权概念；
 * 私有 bucket + 预签名那套是给付费产品下载用的，这里用不上。
 *
 * 使用：
 *   set -a && . ./.env.production && set +a && \
 *   node scripts/upload-app-release.mjs --version-code 2 --version-name 1.0.1 \
 *     --file mobile/dist/MeteorLearn-1.0.1.apk
 *
 *   --dry-run  只算校验和、打印计划，不上传
 *
 * 幂等：key 带版本号，重复上传同一版本会覆盖同一个对象；换版本是新对象，
 * 已经在用的旧包不会被悄悄替换掉。
 */

import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

function parseArgs(argv) {
  const args = { dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (key === '--dry-run') args.dryRun = true;
    else if (key === '--version-code') args.versionCode = Number(argv[++i]);
    else if (key === '--version-name') args.versionName = argv[++i];
    else if (key === '--file') args.file = argv[++i];
    else if (key === '--notes') args.notes = argv[++i];
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (!Number.isInteger(args.versionCode) || args.versionCode <= 0) throw new Error('--version-code 需要正整数');
if (!args.versionName) throw new Error('--version-name 必填，例如 1.0.1');
if (!args.file) throw new Error('--file 必填');

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET;
const publicBase = (process.env.R2_PUBLIC_BASE ?? '').replace(/\/+$/, '');

if (!args.dryRun && (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicBase)) {
  throw new Error('缺少 R2 配置：需要 R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY / R2_BUCKET / R2_PUBLIC_BASE');
}

const body = await readFile(args.file);
const sha256 = createHash('sha256').update(body).digest('hex');
const key = `app/meteor-learn-${args.versionName}.apk`;
const url = `${publicBase}/${key}`;

console.log(`文件   ${args.file}`);
console.log(`体积   ${(body.length / 1024 / 1024).toFixed(2)} MB`);
console.log(`sha256 ${sha256}`);
console.log(`对象   ${bucket ?? '(未配置)'}/${key}`);

if (args.dryRun) {
  console.log('dry-run：未上传');
} else {
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
  await client.send(new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: 'application/vnd.android.package-archive',
    CacheControl: 'public, max-age=31536000, immutable',
  }));
  console.log('已上传');
}

console.log('\n—— 贴进 public/app-version.json 的字段 ——');
console.log(JSON.stringify({
  versionCode: args.versionCode,
  versionName: args.versionName,
  apkUrl: url,
  sha256,
  size: body.length,
  publishedAt: new Date().toISOString().slice(0, 10),
}, null, 2));
