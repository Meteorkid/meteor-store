import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { onTestFinished, test } from 'vitest';

const script = fileURLToPath(new URL('./meteor-tv-line-index.mjs', import.meta.url));
const primary = 'https://primary.example';
const alternate = 'https://alternate.example';
const posterUrl = '/tv/posters/test.webp';
const seriesId = 'fixture';
const cover = { id: seriesId, year: 2026, title: { zh: '测试剧集', en: 'Fixture' }, posterUrl };
const firstKey = `${seriesId}-ep-1`;
const secondKey = `${seriesId}-ep-2`;
const cli = (...args) => JSON.parse(execFileSync(process.execPath, ['--disable-warning=ExperimentalWarning', script, ...args], { encoding: 'utf8' }));

function catalog(root, format) {
  mkdirSync(join(root, 'src/data'), { recursive: true });
  mkdirSync(join(root, 'public/tv/posters'), { recursive: true });
  writeFileSync(join(root, 'public', posterUrl), '');
  const movie = { id: 'movie', title: { zh: '电影样本', en: 'Sample Movie' }, posterUrl, year: 2020, sourceOrigin: primary };
  if (format === 'json') writeFileSync(join(root, 'src/data/tv-direct-movies.json'), JSON.stringify([movie]));
  writeFileSync(join(root, 'src/data/tv-direct-movies.ts'), `
${format === 'json' ? '' : `export const directMovies: readonly DirectMovie[] = [\n${JSON.stringify(movie)}\n];`}
export const directMovieOrigins: readonly string[] = [
  "${primary}", "${alternate}"
];`);
  const work = { ...cover, episodes: [1, 2].map(number => ({ number, sourceOrigin: primary })) };
  if (format === 'json') {
    writeFileSync(join(root, 'src/data/tv-direct-series.json'), JSON.stringify([work]));
  } else {
    writeFileSync(join(root, 'src/data/tv-direct-series.ts'),
      `export const directSeriesDefinitions: readonly DirectSeriesDefinition[] = [\n${JSON.stringify(work)}\n];`);
  }
}

test.each(['json', 'legacy TS'])('%s catalogue preserves ordered lines across migration and resumed imports', (format) => {
  const root = mkdtempSync(join(tmpdir(), 'meteor-tv-index-test-'));
  catalog(root, format);
  const oldA = { url: `${primary}/original.m3u8`, label: { zh: '首选', en: 'Original' } };
  const oldB = { url: `${alternate}/original.m3u8`, label: { zh: '备用', en: 'Alternate' } };
  const hiddenKey = `${seriesId}-ep-9`;
  const legacyOpaque = [{ url: `${primary}/opaque.m3u8`, label: { zh: '', en: 'Blank' } }];
  const legacy = { [firstKey]: [oldA, oldB], movie: `${primary}/movie.m3u8`, [hiddenKey]: legacyOpaque };
  const json = join(root, 'legacy.json');
  const dbPath = join(root, 'index.sqlite3');
  writeFileSync(json, JSON.stringify(legacy));
  assert.equal(cli('migrate', '--json', json, '--db', dbPath).readbackKeys, 3);
  assert.equal(statSync(dbPath).mode & 0o777, 0o600);
  const db = new DatabaseSync(dbPath, { readOnly: true });
  onTestFinished(() => {
    db.close();
    rmSync(root, { recursive: true, force: true });
  });
  const get = db.prepare('SELECT * FROM line_sets WHERE key = ?');
  const revision = db.prepare('SELECT revision FROM catalog_revision');
  assert.equal(revision.get().revision, 2);
  assert.deepEqual(JSON.parse(get.get(firstKey).payload), legacy[firstKey]);
  assert.equal(JSON.parse(get.get('movie').payload), legacy.movie);
  assert.equal(get.get(hiddenKey).primary_url, null);
  assert.deepEqual(JSON.parse(get.get(hiddenKey).payload), legacyOpaque);

  const line = (key, episode, url) => ({ kind: 'series', key, workId: seriesId, title: cover.title.zh,
    year: cover.year, poster: posterUrl, episode, url });
  const candidates = [
    line(firstKey, 1, 'https://ALTERNATE.example:443/original.m3u8'),
    line(firstKey, 1, `${alternate}/new.m3u8`),
    line(secondKey, 2, `${alternate}/backup-first-in-file.m3u8`),
    line(secondKey, 2, `${primary}/regional.m3u8`),
    line(secondKey, 2, `${primary}/another.m3u8`),
  ];
  const input = join(root, 'candidates.jsonl.gz');
  const receipt = join(root, 'receipt.json');
  writeFileSync(input, gzipSync(candidates.map(row => JSON.stringify(row)).join('\n') + '\n'));
  const args = ['--db', dbPath, '--input', input, '--catalog', root, '--batch-size', '2', '--receipt', receipt];
  assert.equal(cli('import', ...args, '--max-batches', '1').completed, false);
  assert.equal(get.get(secondKey), undefined);
  const imported = cli('import', ...args);
  assert.equal(imported.completed, true);
  assert.equal(imported.addedLines, 4);
  assert.equal(imported.readbackKeys, 2);
  assert.equal(imported.firstKeys, 1);
  assert.equal(revision.get().revision, 3);
  assert.deepEqual(cli('import', ...args), imported);
  assert.equal(statSync(receipt).mode & 0o777, 0o600);
  assert.equal(readFileSync(receipt, 'utf8').includes('m3u8'), false);

  assert.deepEqual(JSON.parse(get.get(firstKey).payload).slice(0, 2), [oldA, oldB]);
  assert.deepEqual(JSON.parse(get.get(secondKey).payload).map(item => item.url), [
    `${primary}/regional.m3u8`, `${alternate}/backup-first-in-file.m3u8`, `${primary}/another.m3u8`,
  ]);
  const readback = cli('verify', ...args);
  assert.equal(readback.present, 5);
  assert.deepEqual(readback.missing, {});
  assert.equal(readback.integrity, 'ok');
});
