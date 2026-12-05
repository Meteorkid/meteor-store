import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { tvRankings } from '@/data/tv-rankings';
import { loadTvRankings } from '../tv-rankings';

let directory: string | null = null;

afterEach(async () => {
  vi.unstubAllEnvs();
  if (directory) await rm(directory, { recursive: true, force: true });
  directory = null;
});

describe('loadTvRankings', () => {
  it('reads a runtime snapshot written outside the build', async () => {
    directory = await mkdtemp(join(tmpdir(), 'tv-rankings-'));
    const file = join(directory, 'tv-rankings.json');
    const runtime = structuredClone(tvRankings);
    runtime.sources.all.updatedLabel = { zh: '自动更新测试', en: 'Auto test' };
    await writeFile(file, JSON.stringify(runtime), 'utf8');
    vi.stubEnv('TV_RANKINGS_FILE', file);

    await expect(loadTvRankings()).resolves.toMatchObject({
      sources: { all: { updatedLabel: { zh: '自动更新测试' } } },
    });
  });

  it('falls back to the bundled snapshot when the runtime file is missing', async () => {
    vi.stubEnv('TV_RANKINGS_FILE', '/tmp/does-not-exist-tv-rankings.json');
    await expect(loadTvRankings()).resolves.toBe(tvRankings);
  });
});
