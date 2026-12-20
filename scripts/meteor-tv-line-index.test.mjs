import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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

test('managed registration is append-only and unrelated catalogue additions preserve an import checkpoint', () => {
  const root = mkdtempSync(join(tmpdir(), 'meteor-tv-managed-test-'));
  onTestFinished(() => rmSync(root, { recursive: true, force: true }));
  catalog(root, 'json');
  const old = join(root, 'old.json');
  const dbPath = join(root, 'index.sqlite3');
  writeFileSync(old, '{}');
  cli('migrate', '--db', dbPath, '--json', old);
  const args = ['--catalog', root, '--db', dbPath];
  const file = join(root, 'definitions.json');
  const register = (...rows) => {
    writeFileSync(file, JSON.stringify(rows));
    return cli('register', ...args, '--input', file);
  };
  const candidates = rows => {
    const file = join(root, rows[0].key + '.jsonl.gz');
    writeFileSync(file, gzipSync(rows.map(row => JSON.stringify(row)).join('\n') + '\n'));
    return [...args, '--input', file, '--batch-size', '1'];
  };
  const line = (definition, kind, number, url) => ({
    workId: definition.id, key: kind === 'series' ? `${definition.id}-ep-${number}` : definition.id,
    title: definition.title.zh, poster: definition.posterUrl, year: definition.year, kind, episode: number, url,
  });

  // 已有只引用静态目录的任务仍可使用原回执。
  const legacy = candidates([line(cover, 'series', 1, `${primary}/old.m3u8`)]);
  const legacyReceipt = cli('import', ...legacy);
  const posterBytes = Buffer.from('UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=', 'base64');
  const sha = createHash('sha256').update(posterBytes).digest('hex');
  const managedPoster = `/tv/posters/automated/${sha}.webp`;
  mkdirSync(join(root, 'public/tv/posters/automated'), { recursive: true });
  writeFileSync(join(root, 'public', managedPoster), posterBytes);
  const series = { id: 'auto-newseries', year: 2026, title: { zh: '新剧', en: 'New series' }, posterUrl: managedPoster,
    episodes: [{ number: 1, sourceOrigin: primary }] };
  const movie = { id: 'auto-newmovie', year: 2025, title: { zh: '新电影', en: 'New film' }, posterUrl: managedPoster,
    sourceOrigin: primary };
  const extension = { ...cover, episodes: [{ number: 3, sourceOrigin: primary }] };
  const definitions = [
    { kind: 'series', definition: extension }, { kind: 'series', definition: series }, { kind: 'movie', definition: movie },
  ];
  const placed = register(...definitions);
  assert.equal(placed.changedWorks, 3);
  assert.equal(placed.newWorks, 2);
  assert.equal(placed.addedEpisodes, 2);
  assert.equal(placed.readbackWorks, 3);
  assert.equal(register(...definitions).changedWorks, 0);

  const input = candidates([
    line(series, 'series', 1, `${primary}/managed-episode.m3u8`),
    line(cover, 'series', 3, `${primary}/extended-episode.m3u8`),
    line(movie, 'movie', null, `${primary}/managed-movie.m3u8`),
    line(series, 'series', 1, `${alternate}/managed-episode.m3u8`),
  ]);
  const partial = cli('import', ...input, '--max-batches', '1');
  assert.equal(partial.completed, false);
  assert.equal(partial.lastLine, 1);
  assert.equal(register({ kind: 'series', definition: { ...series, episodes: [{ number: 2, sourceOrigin: primary }] } }).addedEpisodes, 1);
  const resumed = cli('import', ...input);
  assert.equal(resumed.catalogueSha256, partial.catalogueSha256);
  assert.equal(resumed.addedLines, 4);
  assert.equal(resumed.readbackKeys, 3);
  assert.equal(resumed.firstKeys, 3);
  assert.deepEqual(cli('verify', ...input).missing, {});
  assert.equal(cli('verify', ...legacy).catalogueSha256, legacyReceipt.catalogueSha256);

  const db = new DatabaseSync(dbPath, { readOnly: true });
  try {
    const before = db.prepare('SELECT revision FROM catalog_revision').get().revision;
    assert.throws(() => register(
      { kind: 'series', definition: { ...series, episodes: [{ number: 4, sourceOrigin: primary }] } },
      { kind: 'series', definition: { ...cover, episodes: [{ number: 1, sourceOrigin: alternate }] } },
    ), /不允许改变既有分集/);
    assert.equal(db.prepare('SELECT revision FROM catalog_revision').get().revision, before);
    const recorded = JSON.parse(db.prepare('SELECT payload FROM managed_catalogue WHERE work_id = ?').get(series.id).payload);
    assert.deepEqual(recorded.episodes.map(ep => ep.number), [1, 2]);
    assert.throws(() => register({ kind: 'movie', definition: { ...movie, id: 'auto-missing-poster',
      posterUrl: '/tv/posters/automated/' + 'a'.repeat(64) + '.webp' } }), /新增封面文件无效/);
  } finally {
    db.close();
  }
});
