#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { closeSync, createReadStream, existsSync, linkSync, lstatSync, openSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createGunzip } from 'node:zlib';

const version = 1;
const schema = `
  CREATE TABLE line_sets (
    key TEXT PRIMARY KEY, work_id TEXT NOT NULL, position INTEGER NOT NULL,
    primary_url TEXT, payload TEXT NOT NULL
  ) WITHOUT ROWID;
  CREATE INDEX line_sets_by_work ON line_sets(work_id, position, primary_url);
  CREATE TABLE catalog_revision (revision INTEGER NOT NULL);
  INSERT INTO catalog_revision VALUES (0);
  CREATE TRIGGER line_sets_insert_primary AFTER INSERT ON line_sets
    WHEN new.primary_url IS NOT NULL
    BEGIN UPDATE catalog_revision SET revision = revision + 1; END;
  CREATE TRIGGER line_sets_update_primary AFTER UPDATE OF primary_url ON line_sets
    WHEN old.primary_url IS NOT new.primary_url
    BEGIN UPDATE catalog_revision SET revision = revision + 1; END;
  CREATE TRIGGER line_sets_delete_primary AFTER DELETE ON line_sets
    WHEN old.primary_url IS NOT NULL
    BEGIN UPDATE catalog_revision SET revision = revision + 1; END;
  CREATE TABLE line_imports (
    id TEXT PRIMARY KEY, source_sha256 TEXT NOT NULL, catalogue_sha256 TEXT NOT NULL,
    phase INTEGER NOT NULL DEFAULT 0, through_line INTEGER NOT NULL DEFAULT 0
  ) WITHOUT ROWID;
  CREATE TABLE line_import_batches (
    import_id TEXT NOT NULL, phase INTEGER NOT NULL, through_line INTEGER NOT NULL,
    added INTEGER NOT NULL, readback_keys INTEGER NOT NULL, receipt TEXT NOT NULL,
    PRIMARY KEY(import_id, phase, through_line)
  ) WITHOUT ROWID;
  CREATE TABLE line_import_touched (
    import_id TEXT NOT NULL, key TEXT NOT NULL, added INTEGER NOT NULL,
    PRIMARY KEY(import_id, key)
  ) WITHOUT ROWID;
  PRAGMA user_version = 1;
`;

function digest(data) {
  return createHash('sha256').update(data).digest('hex');
}

async function digestFile(path) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return hash.digest('hex');
}

async function candidateDigest(options) {
  const source = await digestFile(options.input);
  if (options.sha256) assert(source === options.sha256, '候选文件摘要与预期不一致');
  return source;
}

function splitKey(key) {
  const episode = /^(.+)-ep-(\d+)$/.exec(key);
  const position = episode ? Number(episode[2]) : 0;
  assert(Number.isSafeInteger(position), '集号超出整数范围');
  return [episode ? episode[1] : key, position];
}

function primaryUrl(payload) {
  if (typeof payload === 'string') return payload;
  const first = Array.isArray(payload) ? payload[0] : undefined;
  const { zh, en } = first?.label ?? {};
  return typeof first?.url === 'string' && typeof zh === 'string' && zh.trim()
    && typeof en === 'string' && en.trim() ? first.url : null;
}

function transaction(database, callback) {
  database.exec('BEGIN IMMEDIATE');
  try {
    const result = callback();
    database.exec('COMMIT');
    return result;
  } catch (err) {
    database.exec('ROLLBACK');
    throw err;
  }
}

function privateFile(path) {
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.mode & 0o077) throw new Error('SQLite 片源索引必须是权限仅限所有者的普通文件');
}

function openIndex(path, writable) {
  privateFile(path);
  const db = new DatabaseSync(path, { readOnly: !writable });
  try {
    db.exec('PRAGMA busy_timeout = 5000; PRAGMA cache_size = -12000');
    assert.equal(db.prepare('PRAGMA user_version').get().user_version, version, '索引版本不受支持');
    if (writable) {
      db.exec('PRAGMA journal_mode = WAL; PRAGMA synchronous = FULL; PRAGMA wal_autocheckpoint = 800');
    }
    return db;
  } catch (err) {
    db.close();
    throw err;
  }
}

function atomicReceipt(file, value) {
  if (!file) return;
  const path = resolve(file);
  const temporary = join(dirname(path), `.${basename(path)}-${randomUUID()}`);
  try {
    writeFileSync(temporary, JSON.stringify(value, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
    renameSync(temporary, path);
  } finally {
    rmSync(temporary, { force: true });
  }
}

function insertStatement(db) {
  return db.prepare(`
    INSERT INTO line_sets(key, work_id, position, primary_url, payload) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET primary_url=excluded.primary_url, payload=excluded.payload
  `);
}

function migrate(options) {
  const json = readFileSync(options.json);
  const sourceSha256 = digest(json);
  if (options.sha256) assert(sourceSha256 === options.sha256, '原清单摘要与预期不一致');
  const records = JSON.parse(json.toString('utf8'));
  assert(records && typeof records === 'object' && !Array.isArray(records), '私有片源清单必须是 JSON 对象');
  const dbPath = resolve(options.db);
  const temp = `${dbPath}.pending-${randomUUID()}`;
  // 先占位。没有迁移完成的文件不会出现在运行路径上。
  closeSync(openSync(temp, 'wx', 0o600));
  let count = 0;
  try {
    const db = new DatabaseSync(temp);
    try {
      db.exec('PRAGMA cache_size = -12000; PRAGMA synchronous = FULL');
      db.exec(schema);
      const insert = insertStatement(db);
      const get = db.prepare('SELECT payload, work_id, position, primary_url FROM line_sets WHERE key = ?');
      const begin = () => db.exec('BEGIN IMMEDIATE');
      begin();
      try {
        for (const key in records) {
          const record = records[key];
          const [workId, position] = splitKey(key);
          insert.run(key, workId, position, primaryUrl(record), JSON.stringify(record));
          count++;
          if (count % 12000 === 0) {
            db.exec('COMMIT');
            begin();
          }
        }
        db.exec('COMMIT');
      } catch (err) {
        if (db.isTransaction) db.exec('ROLLBACK');
        throw err;
      }
      let readback = 0;
      for (const key in records) {
        const stored = get.get(key);
        const [workId, position] = splitKey(key);
        if (!stored || stored.work_id !== workId || stored.position !== position
            || stored.payload !== JSON.stringify(records[key]) || stored.primary_url !== primaryUrl(records[key])) {
          throw new Error('迁移逐项回读不一致');
        }
        readback++;
      }
      assert(readback === count && db.prepare('SELECT count(*) AS count FROM line_sets').get().count === count);
      assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
      db.exec('PRAGMA journal_mode = WAL');
    } finally {
      db.close();
    }
    // 原子创建，不覆盖已有索引。已有读者仍由部署锁管理。
    linkSync(temp, dbPath);
  } finally {
    rmSync(temp, { force: true });
  }
  return { mode: 'migrate', sourceSha256, keys: count, readbackKeys: count };
}

function arrayConstant(text, name) {
  const declaration = new RegExp(`^export const ${name}:[^\\n]* = \\[`, 'm').exec(text);
  assert(declaration, '找不到影院目录常量');
  const start = declaration.index + declaration[0].length - 1;
  const rest = text.slice(start);
  const end = /^\];/m.exec(rest);
  assert(end, '影院目录常量结尾缺失');
  return JSON.parse(rest.slice(0, end.index + 1));
}

function loadCatalogue(root, db = null) {
  const moviesText = readFileSync(join(root, 'src/data/tv-direct-movies.ts'), 'utf8');
  const jsonPath = join(root, 'src/data/tv-direct-series.json');
  const indexedCatalogue = existsSync(jsonPath);
  const seriesText = readFileSync(indexedCatalogue ? jsonPath : join(root, 'src/data/tv-direct-series.ts'), 'utf8');
  const seriesData = indexedCatalogue ? JSON.parse(seriesText) : arrayConstant(seriesText, 'directSeriesDefinitions');
  const moviesJsonPath = join(root, 'src/data/tv-direct-movies.json');
  const moviesDataText = existsSync(moviesJsonPath) ? readFileSync(moviesJsonPath, 'utf8') : null;
  const moviesData = moviesDataText ? JSON.parse(moviesDataText) : arrayConstant(moviesText, 'directMovies');
  const movies = new Map(moviesData.map(work => [work.id, work]));
  const series = new Map(seriesData.map(work => [work.id, {
    ...work, episodes: new Map(work.episodes.map(episode => [episode.number, episode.sourceOrigin])),
  }]));
  const origins = new Set(arrayConstant(moviesText, 'directMovieOrigins'));
  const catalogueSha256 = digest(moviesText + '\0' + seriesText + (moviesDataText ? '\0' + moviesDataText : ''));
  const posters = new Map();
  const catalogue = { root, movies, series, origins, catalogueSha256, posters, managedMovies: new Set(), managedEpisodes: new Map() };
  if (db && hasManagedCatalogue(db)) mergeManagedCatalogue(catalogue, db);
  return catalogue;
}

function hasManagedCatalogue(db) {
  return Boolean(db.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'managed_catalogue'").get());
}

function hasSameIdentity(old, incoming) {
  return old.id === incoming.id && old.title.zh === incoming.title.zh && old.title.en === incoming.title.en
    && old.year === incoming.year && old.posterUrl === incoming.posterUrl;
}

function mergeManagedCatalogue(catalogue, db) {
  const rows = db.prepare('SELECT work_id, kind, payload FROM managed_catalogue ORDER BY work_id').iterate();
  for (const row of rows) {
    const item = JSON.parse(row.payload);
    assert(item.id === row.work_id, '托管目录 ID 与索引不一致');
    if (row.kind === 'movie') {
      if (catalogue.movies.has(item.id) || catalogue.series.has(item.id)) continue;
      catalogue.movies.set(item.id, item);
      catalogue.managedMovies.add(item.id);
      continue;
    }
    assert(row.kind === 'series', '托管目录作品类别不正确');
    if (catalogue.movies.has(item.id)) continue;
    const old = catalogue.series.get(item.id);
    if (old && !hasSameIdentity(old, item)) continue;
    const merged = new Map(old?.episodes ?? []);
    const managed = new Set();
    for (const { number, sourceOrigin } of item.episodes) {
      if (merged.has(number)) continue;
      merged.set(number, sourceOrigin);
      managed.add(number);
    }
    catalogue.series.set(item.id, { ...(old ?? item), episodes: merged });
    if (managed.size) catalogue.managedEpisodes.set(item.id, managed);
  }
}

// 动态目录摘要只引用本候选包实际使用的作品集号，其他批新增作品或分集不影响续跑。
async function importCatalogueDigest(catalogue, input) {
  if (!catalogue.managedMovies.size && !catalogue.managedEpisodes.size) return catalogue.catalogueSha256;
  const referenced = new Map();
  for await (const { row } of candidateRows(input)) {
    const { workId, kind, key, episode } = row;
    const work = kind === 'movie' && key === workId && catalogue.managedMovies.has(workId)
      ? catalogue.movies.get(workId)
      : kind === 'series' && key === `${workId}-ep-${episode}` && catalogue.managedEpisodes.get(workId)?.has(episode)
        ? catalogue.series.get(workId) : null;
    if (!work || referenced.has(key)) continue;
    referenced.set(key, [kind, workId, work.title.zh, work.title.en, work.year, work.posterUrl,
      kind === 'movie' ? work.sourceOrigin : work.episodes.get(episode)]);
  }
  if (!referenced.size) return catalogue.catalogueSha256;
  return digest(catalogue.catalogueSha256 + '\0' + JSON.stringify([...referenced].sort(([a], [b]) => a < b ? -1 : 1)));
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function localized(value) {
  assert(isObject(value) && [value.zh, value.en].every(text => typeof text === 'string' && text.trim().length > 0
    && text.length <= 512 && !/[\u0000-\u001f\u007f]/.test(text)), '作品双语字段格式不正确');
  return { zh: value.zh, en: value.en };
}

function registerDefinition(value) {
  assert(isObject(value) && (value.kind === 'movie' || value.kind === 'series')
    && isObject(value.definition), '作品登记项格式不正确');
  const { kind, definition } = value;
  const { id, title, year, posterUrl, genres, tags } = definition;
  assert(typeof id === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]{0,119}$/.test(id)
    && Number.isSafeInteger(year) && year >= 1880 && year <= 9999
    && typeof posterUrl === 'string', '作品登记 ID、年份或封面格式不正确');
  const item = { id, title: localized(title), year, posterUrl };
  for (const [key, entries] of [['genres', genres], ['tags', tags]]) {
    if (entries === undefined) continue;
    assert(Array.isArray(entries), '作品标签须为双语数组');
    item[key] = entries.map(localized);
  }
  if (kind === 'movie') {
    assert(typeof definition.sourceOrigin === 'string', '电影缺少主线路域名');
    item.sourceOrigin = definition.sourceOrigin;
  } else {
    assert(Array.isArray(definition.episodes) && definition.episodes.length > 0, '剧集缺少分集定义');
    const episodes = new Map();
    for (const ep of definition.episodes) {
      assert(isObject(ep) && Number.isSafeInteger(ep.number) && ep.number > 0
        && typeof ep.sourceOrigin === 'string' && !episodes.has(ep.number), '分集编号或主线路域名不正确');
      episodes.set(ep.number, ep.sourceOrigin);
    }
    item.episodes = [...episodes].sort(([a], [b]) => a - b)
      .map(([number, sourceOrigin]) => ({ number, sourceOrigin }));
  }
  return { kind, item };
}

function verifyManagedPoster(catalogue, poster) {
  const match = /^\/tv\/posters\/automated\/([a-f0-9]{64})\.webp$/.exec(poster);
  assert(match, '新增作品需要基于内容摘要的同站 WebP 封面');
  if (catalogue.posters.has(poster)) return;
  const path = join(catalogue.root, 'public', poster);
  const info = lstatSync(path, { throwIfNoEntry: false });
  assert(info?.isFile() && info.size >= 20 && info.size <= 8 * 1024 * 1024, '新增封面文件无效');
  const bytes = readFileSync(path);
  assert(bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.readUInt32LE(4) === bytes.length - 8
    && bytes.toString('ascii', 8, 12) === 'WEBP' && ['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16))
    && digest(bytes) === match[1], '新增封面不符合 WebP 格式或摘要');
  catalogue.posters.set(poster, true);
}

function register(options) {
  const input = readFileSync(options.input);
  const inputSha256 = digest(input);
  if (options.sha256) assert(inputSha256 === options.sha256, '登记文件摘要与预期不一致');
  const definitions = JSON.parse(input.toString('utf8'));
  assert(Array.isArray(definitions), '登记文件必须为作品数组');
  const db = openIndex(options.db, true);
  try {
    return transaction(db, () => {
      const catalogue = loadCatalogue(options.catalog);
      db.exec(`CREATE TABLE IF NOT EXISTS managed_catalogue(
        work_id TEXT PRIMARY KEY,kind TEXT NOT NULL CHECK(kind IN ('movie','series')),payload TEXT NOT NULL
      ) WITHOUT ROWID`);
      const get = db.prepare('SELECT kind, payload FROM managed_catalogue WHERE work_id = ?');
      const put = db.prepare(`INSERT INTO managed_catalogue(work_id,kind,payload) VALUES(?,?,?)
        ON CONFLICT(work_id) DO UPDATE SET payload=excluded.payload`);
      const result = { mode: 'register', inputSha256, candidateWorks: definitions.length,
        changedWorks: 0, newWorks: 0, addedEpisodes: 0, readbackWorks: 0 };
      const seen = new Set();
      for (const definition of definitions) {
        const { kind, item } = registerDefinition(definition);
        assert(!seen.has(item.id), '登记文件含重复作品 ID');
        seen.add(item.id);
        const compiled = catalogue.series.get(item.id), stored = get.get(item.id);
        const prior = stored ? JSON.parse(stored.payload) : null;
        assert(!catalogue.movies.has(item.id) && (!compiled || kind === 'series')
          && (!stored || stored.kind === kind), '不允许替换已有作品类别或电影目录');
        if (compiled) {
          assert(hasSameIdentity(compiled, item), '扩充现有分集必须与原作品信息一致');
          const poster = lstatSync(join(catalogue.root, 'public', compiled.posterUrl), { throwIfNoEntry: false });
          assert(poster?.isFile(), '已有作品封面文件缺失');
        } else {
          assert(/^auto-[a-z0-9][a-z0-9-]{0,114}$/.test(item.id), '新增作品 ID 必须以 auto- 开头');
          verifyManagedPoster(catalogue, item.posterUrl);
        }
        assert(!prior || hasSameIdentity(prior, item), '不允许修改托管作品的身份或封面');
        let payload = prior ?? item;
        let count = 0;
        if (kind === 'movie') {
          assert(catalogue.origins.has(item.sourceOrigin) && (!prior || prior.sourceOrigin === item.sourceOrigin),
            '电影主线路域名不允许或与原登记冲突');
        } else {
          const additions = new Map(prior?.episodes.map(ep => [ep.number, ep.sourceOrigin]) ?? []);
          for (const { number, sourceOrigin } of item.episodes) {
            assert(catalogue.origins.has(sourceOrigin), '分集主线路域名不允许');
            const current = compiled?.episodes.get(number) ?? additions.get(number);
            if (current !== undefined) {
              assert(current === sourceOrigin, '不允许改变既有分集的主线路域名');
            } else {
              additions.set(number, sourceOrigin);
              count++;
            }
          }
          if (!prior && !count) {
            result.readbackWorks++;
            continue;
          }
          payload = {
            ...payload,
            ...compiled,
            episodes: [...additions].map(([number, sourceOrigin]) => ({ number, sourceOrigin })),
          };
        }
        const serialized = JSON.stringify(payload);
        if (stored?.payload !== serialized) {
          put.run(item.id, kind, serialized);
          result.changedWorks++;
          result.addedEpisodes += count;
          if (!stored && !compiled) result.newWorks++;
        }
        const readback = get.get(item.id);
        assert(readback?.kind === kind && readback.payload === serialized, '目录登记回读不一致');
        result.readbackWorks++;
      }
      if (result.changedWorks) db.prepare('UPDATE catalog_revision SET revision = revision + 1').run();
      return result;
    });
  } finally {
    db.close();
  }
}

function approvedUrl(raw, origins) {
  if (typeof raw !== 'string' || raw.length > 4096 || /[\u0000-\u0020\u007f\\]/.test(raw)) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' && !url.username && !url.password && origins.has(url.origin) ? url : null;
  } catch {
    return null;
  }
}

function approvedCandidate(row, catalogue) {
  const { key, kind, workId, title, year, poster, episode, url } = row;
  const work = (kind === 'movie' ? catalogue.movies : catalogue.series).get(workId);
  if (!work || work.title.zh !== title || work.year !== year || work.posterUrl !== poster) {
    return { hold: 'catalogue_or_version_changed' };
  }
  const origin = kind === 'movie' && key === workId
    ? work.sourceOrigin
    : kind === 'series' && Number.isSafeInteger(episode) && episode > 0 && key === `${workId}-ep-${episode}`
      ? work.episodes.get(episode)
      : null;
  if (!origin) return { hold: 'episode_missing' };
  if (typeof poster !== 'string') return { hold: 'poster_missing' };
  if (!catalogue.posters.has(poster)) {
    let available = false;
    try {
      available = poster.startsWith('/tv/') && !poster.split('/').includes('..')
        && lstatSync(join(catalogue.root, 'public', poster)).isFile();
    } catch {}
    catalogue.posters.set(poster, available);
  }
  if (!catalogue.posters.get(poster)) return { hold: 'poster_missing' };
  const normalized = approvedUrl(url, catalogue.origins);
  return normalized ? { origin, normalized } : { hold: 'address_or_origin' };
}

function labeledLine(url, number) {
  return { url, label: { zh: `线路${number}`, en: `Line ${number}` } };
}

function lineList(payload) {
  return typeof payload === 'string' ? [labeledLine(payload, 1)] : Array.isArray(payload) ? payload : [];
}

function planRows(rows, phase, catalogue, get) {
  const changed = new Map();
  let added = 0;
  const result = Object.create(null);
  const count = name => { result[name] = (result[name] || 0) + 1; };
  for (const row of rows) {
    const allowed = approvedCandidate(row, catalogue);
    if (allowed.hold) { count(allowed.hold); continue; }
    const { key, workId, episode, url } = row;
    const pending = changed.get(key);
    const stored = pending ? null : get.get(key);
    const raw = pending ? pending.lines : stored ? JSON.parse(stored.payload) : null;
    if (phase === 0) {
      if (stored || pending) { count('existing_key'); continue; }
      if (allowed.normalized.origin !== allowed.origin) { count('alternate_only'); continue; }
      changed.set(key, { workId, position: row.kind === 'movie' ? 0 : episode, lines: [labeledLine(url, 1)], added: 1 });
    } else {
      const old = lineList(raw);
      const primary = approvedUrl(primaryUrl(raw), catalogue.origins);
      if (primary?.origin !== allowed.origin) { count('no_valid_primary'); continue; }
      if (old.some(line => approvedUrl(line?.url, catalogue.origins)?.href === allowed.normalized.href)) {
        count('already_present'); continue;
      }
      const next = [...old, labeledLine(url, old.length + 1)];
      changed.set(key, { workId, position: row.kind === 'movie' ? 0 : episode, lines: next, added: (pending?.added ?? 0) + 1 });
    }
    added++;
    count('added');
  }
  return { added, changed, result };
}

async function* candidateRows(path) {
  const raw = createReadStream(path);
  const source = path.endsWith('.gz') ? raw.pipe(createGunzip()) : raw;
  if (source !== raw) raw.on('error', error => source.destroy(error));
  const lines = createInterface({ input: source, crlfDelay: Infinity });
  let number = 0;
  try {
    for await (const line of lines) {
      number++;
      let row;
      try {
        row = JSON.parse(line);
        assert(row && typeof row === 'object' && !Array.isArray(row));
      } catch (err) {
        if (err instanceof SyntaxError || err?.code === 'ERR_ASSERTION') throw new Error(`候选第 ${number} 行格式不正确`);
        throw err;
      }
      yield { number, row };
    }
  } finally {
    lines.close();
    source.destroy();
    if (source !== raw) raw.destroy();
  }
}

function recordBatch(db, queries, id, phase, previous, throughLine, rows, catalogue) {
  transaction(db, () => {
    const start = queries.progress.get(id);
    if (start.phase !== phase || start.through_line !== previous) throw new Error('复用任务断点已经被其他导入进程推进，退出本批');
    const { added, changed, result } = planRows(rows, phase, catalogue, queries.get);
    const receipt = createHash('sha256');
    for (const [key, state] of changed) {
      const payload = JSON.stringify(state.lines);
      const first = primaryUrl(state.lines);
      queries.insert.run(key, state.workId, state.position, first, payload);
      const actual = queries.get.get(key);
      if (actual?.payload !== payload || actual.primary_url !== first
          || actual.work_id !== state.workId || actual.position !== state.position) throw new Error('逐集回读不一致');
      queries.touched.run(id, key, state.added);
      receipt.update(key + '\0' + digest(payload) + '\n');
    }
    queries.batch.run(id, phase, throughLine, added, changed.size, JSON.stringify({ ...result, readbackDigest: receipt.digest('hex') }));
    queries.update.run(phase, throughLine, id);
  });
}

function aggregate(db, id, mode) {
  const batches = db.prepare(`
    SELECT phase, through_line AS throughLine, added, readback_keys AS readbackKeys
    FROM line_import_batches WHERE import_id = ? ORDER BY phase, through_line
  `).all(id);
  const total = db.prepare('SELECT COUNT(*) AS updatedKeys, COALESCE(SUM(added),0) AS addedLines FROM line_import_touched WHERE import_id = ?').get(id);
  const saved = db.prepare('SELECT * FROM line_imports WHERE id = ?').get(id);
  assert(saved, '候选文件和目录没有对应的导入回执');
  return { mode, inputSha256: saved.source_sha256, catalogueSha256: saved.catalogue_sha256, completed: saved.phase === 2,
    lastLine: saved.through_line, batches: batches.length, addedLines: total.addedLines, readbackKeys: total.updatedKeys,
    readbackLines: batches.reduce((sum, batch) => sum + batch.added, 0),
    firstKeys: batches.filter(batch => batch.phase === 0).reduce((sum, batch) => sum + batch.added, 0) };
}

async function importLines(options) {
  const sourceDigest = await candidateDigest(options);
  const db = openIndex(options.db, true);
  try {
    const catalogue = loadCatalogue(options.catalog, db);
    const catalogueSha256 = await importCatalogueDigest(catalogue, options.input);
    const identity = digest(sourceDigest + ':' + catalogueSha256);
    const queries = {
      progress: db.prepare('SELECT phase, through_line FROM line_imports WHERE id = ?'),
      get: db.prepare('SELECT payload, work_id, position, primary_url FROM line_sets WHERE key = ?'),
      insert: insertStatement(db),
      touched: db.prepare(`INSERT INTO line_import_touched(import_id,key,added) VALUES(?,?,?)
        ON CONFLICT(import_id,key) DO UPDATE SET added=added+excluded.added`),
      batch: db.prepare('INSERT INTO line_import_batches VALUES(?,?,?,?,?,?)'),
      update: db.prepare('UPDATE line_imports SET phase = ?, through_line = ? WHERE id = ?'),
    };
    db.prepare('INSERT OR IGNORE INTO line_imports(id, source_sha256, catalogue_sha256) VALUES (?,?,?)')
      .run(identity, sourceDigest, catalogueSha256);
    const start = queries.progress.get(identity);
    let batchesRun = 0;
    for (let phase = start.phase; phase < 2; phase++) {
      let checkpoint = phase === start.phase ? start.through_line : 0;
      let scanned = checkpoint;
      let rows = [];
      for await (const { number, row } of candidateRows(options.input)) {
        if (number <= checkpoint) continue;
        scanned = number;
        rows.push(row);
        if (rows.length < options.batchSize) continue;
        recordBatch(db, queries, identity, phase, checkpoint, scanned, rows, catalogue);
        checkpoint = scanned;
        rows = [];
        if (++batchesRun >= options.maxBatches) return aggregate(db, identity, 'import');
      }
      if (rows.length) {
        recordBatch(db, queries, identity, phase, checkpoint, scanned, rows, catalogue);
        checkpoint = scanned;
        if (++batchesRun >= options.maxBatches) return aggregate(db, identity, 'import');
      }
      transaction(db, () => {
        const actual = queries.progress.get(identity);
        assert(actual.phase === phase && actual.through_line === checkpoint, '续跑断点与本次完成位置不同');
        queries.update.run(phase + 1, phase === 1 ? scanned : 0, identity);
      });
    }
    return aggregate(db, identity, 'import');
  } finally {
    db.close();
  }
}

async function verify(options) {
  const sourceDigest = await candidateDigest(options);
  const db = openIndex(options.db, false);
  try {
    const catalogue = loadCatalogue(options.catalog, db);
    const catalogueSha256 = await importCatalogueDigest(catalogue, options.input);
    const identity = digest(sourceDigest + ':' + catalogueSha256);
    const progress = aggregate(db, identity, 'verify');
    const integrity = db.prepare('PRAGMA integrity_check').get().integrity_check;
    assert.equal(integrity, 'ok');
    const select = db.prepare('SELECT payload, primary_url FROM line_sets WHERE key = ?');
    const missing = Object.create(null);
    let candidateRowsRead = 0;
    let present = 0;
    for await (const { number, row } of candidateRows(options.input)) {
      candidateRowsRead = number;
      const eligible = approvedCandidate(row, catalogue);
      const source = eligible.hold ? null : select.get(row.key);
      const lines = source ? lineList(JSON.parse(source.payload)) : [];
      const first = approvedUrl(source?.primary_url, catalogue.origins);
      const reason = eligible.hold || (first?.origin !== eligible.origin ? 'no_valid_primary' : null)
        || (!lines.some(line => approvedUrl(line?.url, catalogue.origins)?.href === eligible.normalized.href)
          ? 'line_not_found' : null);
      if (reason) missing[reason] = (missing[reason] || 0) + 1;
      else present++;
    }
    return { ...progress, candidateRowsRead, present, missing, integrity };
  } finally {
    db.close();
  }
}

function cli(argv) {
  const mode = argv[0];
  if (!['migrate', 'register', 'import', 'verify'].includes(mode)) {
    throw new Error('使用方式：meteor-tv-line-index.mjs migrate|register|import|verify --db <文件> [--json <旧清单> | --input <登记.json 或候选.jsonl.gz> --catalog <项目根目录>]');
  }
  const { values } = parseArgs({ args: argv.slice(1), options: {
    db: { type: 'string' }, json: { type: 'string' }, sha256: { type: 'string' },
    input: { type: 'string' }, catalog: { type: 'string' }, receipt: { type: 'string' },
    'batch-size': { type: 'string' }, 'max-batches': { type: 'string' },
  } });
  assert(values.db, '--db 是必需参数');
  if (mode === 'migrate') assert(values.json, '--json 是必需参数');
  else assert(values.input && values.catalog, '--input 与 --catalog 是必需参数');
  const batchSize = Number(values['batch-size'] ?? '12000');
  const maxBatches = values['max-batches'] == null ? Infinity : Number(values['max-batches']);
  assert(Number.isSafeInteger(batchSize) && batchSize >= 1 && batchSize <= 20000, '--batch-size 须为 1 至 20000');
  assert(maxBatches === Infinity || Number.isSafeInteger(maxBatches) && maxBatches > 0, '--max-batches 须为正整数');
  return { ...values, mode, batchSize, maxBatches };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.umask(0o077);
  try {
    const options = cli(process.argv.slice(2));
    const commands = { migrate, register, import: importLines, verify };
    const result = await commands[options.mode](options);
    atomicReceipt(options.receipt, result);
    console.log(JSON.stringify(result));
    if (options.mode === 'verify' && (!result.completed || Object.keys(result.missing).length > 0)) process.exitCode = 2;
  } catch (error) {
    // 语法异常信息可能包含片源原始值，只输出安全的异常类型。
    console.error(error instanceof SyntaxError ? 'JSON 格式错误' : error.message);
    process.exitCode = 1;
  }
}
