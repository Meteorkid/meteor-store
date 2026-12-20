#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  source: { type: 'string' }, movies: { type: 'string' }, catalog: { type: 'string' },
  cache: { type: 'string' }, output: { type: 'string' }, dependencies: { type: 'string' },
  limit: { type: 'string', default: '40' },
} });
for (const option of ['source', 'catalog', 'cache', 'output']) assert(values[option], `缺少 --${option}`);
const limit = Number(values.limit);
assert(Number.isSafeInteger(limit) && limit > 0 && limit <= 400);
const sharp = createRequire(join(resolve(values.dependencies ?? values.catalog), 'package.json'))('sharp');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const titleKey = (year, title) => `${year}\0${String(title ?? '').normalize('NFKC').trim().toLowerCase()}`;
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const cache = resolve(values.cache);
await mkdir(cache, { recursive: true, mode: 0o700 });
const cacheIndex = join(cache, 'images.json');
let ledger = existsSync(cacheIndex) ? await readJson(cacheIndex) : {};

async function atomicJson(path, json) {
  const bytes = JSON.stringify(json, null, 2) + '\n';
  if (existsSync(path) && await readFile(path, 'utf8') === bytes) return;
  const temp = `${path}.${randomUUID()}.pending`;
  await writeFile(temp, bytes, { mode: 0o600, flag: 'wx' });
  await rename(temp, path);
}

const series = await readJson(join(values.catalog, 'src/data/tv-direct-series.json'));
const movies = await readJson(join(values.catalog, 'src/data/tv-direct-movies.json'));
const enrolled = new Set();
for (const work of [...series, ...movies]) {
  for (const name of Object.values(work.title)) enrolled.add(titleKey(work.year, name));
}

function approvedReference(row) {
  if (!['series','movie'].includes(row?.kind) || typeof row.title !== 'string' || !row.title.trim()) return false;
  if (!Number.isSafeInteger(row.year) || row.year < 1890 || row.year > new Date().getUTCFullYear()) return false;
  if(!row.versionEvidence)return false;
  if (row.kind === 'series' && (!Number.isSafeInteger(row.episodeMax) || row.episodeMax < 2
    || row.episodeMax > 1000 || row.checkState !== 'metadata exact, artwork unverified')) return false;
  if (row.kind === 'movie' && (row.episodeMax !== 0 || row.edition !== '已公映电影'
    || !/^\d{4}-\d{2}-\d{2}$/.test(row.date) || row.date > new Date().toISOString().slice(0,10))) return false;
  if ([row.title, ...(row.aliases ?? [])].some(name => enrolled.has(titleKey(row.year, name)))) return false;
  try {
    const image = new URL(row.posterUrl);
    const source = new URL(row.versionEvidence);
    return image.protocol === 'https:' && !image.username && !image.password

      && source.protocol === 'https:' && !source.username && !source.password
      && (row.kind === 'series'
        ? image.hostname === 'static.tvmaze.com' && image.pathname.startsWith('/uploads/images/')
          && source.hostname === 'www.tvmaze.com' && source.pathname.startsWith('/shows/')
        : image.hostname === 'image.tmdb.org' && /^\/t\/p\/w342\/[A-Za-z0-9]+\.(?:jpg|png|webp)$/.test(image.pathname)
          && source.hostname === 'www.themoviedb.org' && /^\/movie\/\d+$/.test(source.pathname));
  } catch {
    return false;
  }
}

const films = values.movies ? await readJson(values.movies) : [];
const rows = [...await readJson(values.source), ...films].filter(approvedReference)
  .sort((a, b) => (b.candidateRows ?? b.rawRows ?? 0) - (a.candidateRows ?? a.rawRows ?? 0) || a.title.localeCompare(b.title, 'zh'));
const ready = [];
let requests = 0;
let deferred = 0;
let rateLimited = false;
for (const row of rows) {
  const key = sha(row.posterUrl);
  let art = ledger[key];
  if (!art?.file && (requests >= limit || rateLimited || (art?.retryAt ?? 0) > Date.now())) {
    deferred++;
    continue;
  }
  if (!art?.file) {
    requests++;
    try {
      const body = await fetch(row.posterUrl, {
        redirect: 'error', signal: AbortSignal.timeout(12_000),
        headers: { 'User-Agent': 'MeteorTV-CatalogueArtwork/1.0' },
      });
      if (body.status === 429) {
        rateLimited = true;
        const raw = body.headers.get('retry-after');
        const parsed = raw && /^\d+$/.test(raw) ? Date.now() + Number(raw) * 1000 : Date.parse(raw ?? '');
        ledger[key] = { reason: 'rate_limited', retryAt: Math.max(parsed || 0, Date.now() + 60_000) };
        deferred++;
        continue;
      }
      if (!body.ok || !/^image\//i.test(body.headers.get('content-type') ?? '')) throw new Error('poster_unavailable');
      let size = 0;
      const chunks = [];
      for await (const chunk of body.body) {
        size += chunk.byteLength;
        if (size > 6_000_000) throw new Error('poster_too_large');
        chunks.push(chunk);
      }
      const image = sharp(Buffer.concat(chunks), { failOn: 'error', limitInputPixels: 18_000_000 });
      const tag = await image.metadata();
      if (!['jpeg','png','webp'].includes(tag.format) || !tag.width || !tag.height
          || tag.width < 130 || tag.height < 150 || tag.width > tag.height * 1.35) throw new Error('invalid_poster_shape');
      const bytes = await image.rotate().resize({
        width: 420, height: 630, fit: 'inside', withoutEnlargement: true,
      }).webp({ quality: 82 }).toBuffer();
      const digest = sha(bytes);
      const path = join(cache, `${digest}.webp`);
      if (!existsSync(path)) {
        const tmp = path + '.' + randomUUID() + '.pending';
        await writeFile(tmp, bytes, { mode: 0o600, flag: 'wx' });
        await rename(tmp, path);
      }
      art = ledger[key] = { file: path, digest };
    } catch {
      const failures = 1 + (art?.failures ?? 0);
      ledger[key] = { reason: 'poster_pending', failures, retryAt: Date.now() + Math.min(86_400_000, 60_000 * 2 ** Math.min(failures, 10)) };
      deferred++;
      continue;
    }
    await sleep(200);
  }
  if (existsSync(art.file)) ready.push({
    ...row, posterFile: art.file, posterSha256: art.digest,
    edition: row.kind === 'movie' ? row.edition : '单季完播', nameEn: row.titleEn ?? row.en ?? row.title,
  });
  else {
    delete ledger[key];
    deferred++;
  }
}
const appearances = new Map();
for (const item of ready) appearances.set(item.posterSha256, (appearances.get(item.posterSha256) ?? 0) + 1);
const unique = ready.filter(row => appearances.get(row.posterSha256) === 1);
await atomicJson(cacheIndex, ledger);
await atomicJson(values.output, unique);
console.log(JSON.stringify({ references: rows.length, ready: unique.length, requested: requests, deferred, duplicateArtwork: ready.length - unique.length, rateLimited }));
