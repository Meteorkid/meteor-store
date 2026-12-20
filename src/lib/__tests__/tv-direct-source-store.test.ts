import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, describe, expect, it } from 'vitest';
import { openDirectSourceStore } from '../tv-direct-source-store';

let folder: string | undefined;
let writer: DatabaseSync | undefined;
let store: ReturnType<typeof openDirectSourceStore> | undefined;

afterEach(() => {
  store?.close();
  writer?.close();
  if (folder) rmSync(folder, { recursive: true, force: true });
  folder = undefined;
  writer = undefined;
  store = undefined;
});

function fixture() {
  folder = mkdtempSync(join(tmpdir(), 'tv-lines-test-'));
  const file = join(folder, 'lines.sqlite3');
  writer = new DatabaseSync(file);
  writer.exec(`
    PRAGMA user_version=1;
    PRAGMA journal_mode=WAL;
    CREATE TABLE line_sets (
      key TEXT PRIMARY KEY, work_id TEXT NOT NULL, position INTEGER NOT NULL, primary_url TEXT, payload TEXT NOT NULL
    ) WITHOUT ROWID;
    CREATE INDEX line_sets_work_position ON line_sets(work_id, position, primary_url);
    CREATE TABLE catalog_revision (revision INTEGER NOT NULL);
    INSERT INTO catalog_revision VALUES (0);
    CREATE TRIGGER line_sets_primary_insert AFTER INSERT ON line_sets
      WHEN new.primary_url IS NOT NULL BEGIN UPDATE catalog_revision SET revision = revision + 1; END;
    CREATE TRIGGER line_sets_primary_update AFTER UPDATE OF primary_url ON line_sets
      WHEN old.primary_url IS NOT new.primary_url BEGIN UPDATE catalog_revision SET revision = revision + 1; END;
  `);
  store = openDirectSourceStore(file);
  return { writer, store };
}

describe('索引按作品和集号读取', () => {
  it('目录只查询主线，完整线路按精确键读取', () => {
    const { writer, store } = fixture();
    const insert = writer.prepare('INSERT INTO line_sets VALUES (?, ?, ?, ?, ?)');
    const first = 'https://example.test/primary.m3u8';
    const alternate = [{ url: first, label: { zh: '主线', en: 'Main' } },
      { url: 'https://example.test/backup.m3u8', label: { zh: '备用', en: 'Backup' } }];
    insert.run('show-ep-4', 'show', 4, first, JSON.stringify(alternate));
    insert.run('show-ep-8', 'show', 8, first, JSON.stringify(first));
    insert.run('other-ep-4', 'other', 4, first, 'invalid payload');
    expect([...store.primaries('show')]).toEqual([['show-ep-4', first], ['show-ep-8', first]]);
    expect(store.get('show-ep-4')).toEqual(alternate);
    expect(store.get('show-ep-8')).toBe(first);
    expect(store.get('show-ep-999')).toBeUndefined();
  });

  it('发布事务提交后，旧读取连接能立即看到新线路及版本变化', () => {
    const { writer, store } = fixture();
    const before = store.version;
    writer.exec('BEGIN IMMEDIATE');
    writer.prepare('INSERT INTO line_sets VALUES (?, ?, ?, ?, ?)').run(
      'show-ep-2', 'show', 2, 'https://example.test/new.m3u8', '"https://example.test/new.m3u8"',
    );
    expect(store.get('show-ep-2')).toBeUndefined();
    expect(store.version).toBe(before);
    writer.exec('COMMIT');
    expect(store.version).not.toBe(before);
    expect(store.get('show-ep-2')).toBe('https://example.test/new.m3u8');

    const afterPrimary = store.version;
    const alternate = [{ url: 'https://example.test/new.m3u8', label: { zh: '主线', en: 'Main' } },
      { url: 'https://example.test/backup.m3u8', label: { zh: '备用', en: 'Backup' } }];
    writer.prepare('UPDATE line_sets SET payload = ? WHERE key = ?').run(
      JSON.stringify(alternate), 'show-ep-2',
    );
    expect(store.version).toBe(afterPrimary);
    expect(store.get('show-ep-2')).toEqual(alternate);
  });

  it('兼容没有托管表的旧库，建表后同一连接可按类型和作品读取', () => {
    const { writer, store } = fixture();
    expect(store.managedCatalogue('series').size).toBe(0);
    expect(store.getManagedWork('movie', 'auto-movie')).toBeUndefined();
    const oldVersion = store.version;

    writer.exec(`CREATE TABLE managed_catalogue (
      work_id TEXT PRIMARY KEY, kind TEXT NOT NULL, payload TEXT NOT NULL
    ) WITHOUT ROWID`);
    const insert = writer.prepare('INSERT INTO managed_catalogue VALUES (?, ?, ?)');
    insert.run('auto-series', 'series', '{"id":"auto-series","episodes":[]}');
    insert.run('auto-movie', 'movie', '{"id":"auto-movie"}');
    insert.run('auto-corrupt', 'series', 'invalid JSON');

    expect(store.version).not.toBe(oldVersion);
    expect([...store.managedCatalogue('series')]).toEqual([['auto-series', { id: 'auto-series', episodes: [] }]]);
    expect(store.getManagedWork('movie', 'auto-movie')).toEqual({ id: 'auto-movie' });
    expect(store.getManagedWork('series', 'auto-movie')).toBeUndefined();
    expect(store.getManagedWork('series', 'auto-corrupt')).toBeUndefined();
  });
});
