import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export type DirectSourceStore = {
  readonly version: string;
  get(key: string): unknown;
  primaries(workId: string): Map<string, string>;
};

type OpenStore = DirectSourceStore & { close(): void };

export function openDirectSourceStore(file: string, identity = file): OpenStore {
  const db = new DatabaseSync(file, { readOnly: true });
  try {
    db.exec('PRAGMA busy_timeout=250; PRAGMA cache_size=-4096;');
    const schemaVersion = db.prepare('PRAGMA user_version').get()?.user_version;
    if (schemaVersion !== 1) throw new Error('Unsupported Meteor TV line index schema');
    const version = db.prepare('SELECT revision FROM catalog_revision');
    const byKey = db.prepare('SELECT payload FROM line_sets WHERE key = ?');
    const byWork = db.prepare(
      'SELECT key, primary_url FROM line_sets WHERE work_id = ? AND primary_url IS NOT NULL ORDER BY position',
    );
    return {
      get version() {
        // 只在主线或集号变化时刷新目录。备用线路提交后可直接按集读取。
        return `${identity}:${version.get()?.revision}`;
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
