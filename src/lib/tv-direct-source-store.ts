import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

type ManagedKind = 'movie' | 'series';
type ManagedStatements = {
  byKind: ReturnType<DatabaseSync['prepare']>;
  byId: ReturnType<DatabaseSync['prepare']>;
};

export type DirectSourceStore = {
  readonly version: string;
  get(key: string): unknown;
  primaries(workId: string): Map<string, string>;
  managedCatalogue(kind: ManagedKind): ReadonlyMap<string, unknown>;
  getManagedWork(kind: ManagedKind, workId: string): unknown;
};

type OpenStore = DirectSourceStore & { close(): void };

function parseManagedPayload(value: unknown): unknown {
  if (typeof value !== 'string') return undefined;
  try {
    return JSON.parse(value) as unknown;
  } catch {
    // 单条托管元数据损坏时跳过该条，其他目录和线路仍可用。
    return undefined;
  }
}

export function openDirectSourceStore(file: string, identity = file): OpenStore {
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    db.exec('PRAGMA busy_timeout=250; PRAGMA cache_size=-4096;');
    const schemaVersion = db.prepare('PRAGMA user_version').get()?.user_version;
    if (schemaVersion !== 1) throw new Error('Unsupported Meteor TV line index schema');
    const version = db.prepare('SELECT revision FROM catalog_revision');
    const schema = db.prepare('PRAGMA schema_version');
    const byKey = db.prepare('SELECT payload FROM line_sets WHERE key = ?');
    const byWork = db.prepare(
      'SELECT key, primary_url FROM line_sets WHERE work_id = ? AND primary_url IS NOT NULL ORDER BY position',
    );
    let lastSchema: unknown;
    let managed: ManagedStatements | undefined;
    function managedStatements() {
      const currentSchema = schema.get()?.schema_version;
      if (lastSchema === currentSchema) return managed;
      const present = db.prepare(`SELECT 1 FROM sqlite_master WHERE type='table' AND name='managed_catalogue'`).get();
      managed = present ? {
        byKind: db.prepare('SELECT work_id, payload FROM managed_catalogue WHERE kind = ? ORDER BY work_id'),
        byId: db.prepare('SELECT payload FROM managed_catalogue WHERE work_id = ? AND kind = ?'),
      } : undefined;
      lastSchema = currentSchema;
      return managed;
    }
    return {
      get version() {
        // 旧 SQLite 连接可发现新建托管表。目录修订或主线变化时清除摘要缓存。
        return `${identity}:${schema.get()?.schema_version}:${version.get()?.revision}`;
      },
      get(key) {
        const row = byKey.get(key);
        if (!row || typeof row.payload !== 'string') return undefined;
        return JSON.parse(row.payload) as unknown;
      },
      primaries(workId) {
        const result = new Map<string, string>();
        for (const row of byWork.iterate(workId)) {
          if (typeof row.key === 'string' && typeof row.primary_url === 'string') {
            result.set(row.key, row.primary_url);
          }
        }
        return result;
      },
      managedCatalogue(kind) {
        const result = new Map<string, unknown>();
        const statement = managedStatements()?.byKind;
        if (!statement) return result;
        for (const row of statement.iterate(kind)) {
          const record = parseManagedPayload(row.payload);
          if (typeof row.work_id === 'string' && record !== undefined) result.set(row.work_id, record);
        }
        return result;
      },
      getManagedWork(kind, workId) {
        return parseManagedPayload(managedStatements()?.byId.get(workId, kind)?.payload);
      },
      close() {
        db.close();
      },
    };
  } catch (error) {
    db.close();
    throw error;
  }
}

let connection: { identity: string; store: OpenStore } | undefined;

export function getDirectSourceStore(): DirectSourceStore | null {
  const file = join(process.cwd(), '.tv-direct-lines.sqlite3');
  try {
    const stat = lstatSync(file, { bigint: true });
    if (!stat.isFile()) throw new Error('Invalid Meteor TV line index path');
    const identity = `${file}:${stat.dev}:${stat.ino}`;
    if (connection?.identity === identity) return connection.store;
    connection?.store.close();
    connection = undefined;
    const store = openDirectSourceStore(file, identity);
    connection = { identity, store };
    return store;
  } catch {
    connection?.store.close();
    connection = undefined;
    // 旧 JSON 仅供迁移和回滚，运行时不把整份清单读入内存。
    return null;
  }
}
