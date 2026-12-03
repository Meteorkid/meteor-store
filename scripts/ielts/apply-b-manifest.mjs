#!/usr/bin/env node
/**
 * 把站点听力清单（audio-manifest.json）中指定套题切到平台 B 版音频。
 *
 * 数据来源是 ielts-audio 工作区的 B 产出：
 *   b-progress.json + 各 Part 的 manifest-entry.json
 * 只替换 key / durationSec / cues / generatedAt，transcriptHash 沿用（原文未变）。
 *
 * 用法：
 *   node scripts/ielts/apply-b-manifest.mjs --tests test-01,test-38,test-52
 *   node scripts/ielts/apply-b-manifest.mjs --all
 *   node scripts/ielts/apply-b-manifest.mjs --tests ... --dry-run
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const REPO = path.resolve(import.meta.dirname, '../..');
const DEFAULT_WORKDIR = '/Users/meteor/Library/Application Support/Doubao/Default/.doubao/agent_mode/workspace/ielts-audio';

const args = process.argv.slice(2);
const flag = name => args.includes(name);
const value = name => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const workdir = value('--workdir') ?? DEFAULT_WORKDIR;
const dryRun = flag('--dry-run');
const all = flag('--all');
const tests = (value('--tests') ?? '').split(',').map(s => s.trim()).filter(Boolean);
if (!all && tests.length === 0) {
  console.error('usage: apply-b-manifest.mjs --tests test-01,test-38 | --all [--workdir <dir>] [--dry-run]');
  process.exit(2);
}

const progress = JSON.parse(readFileSync(path.join(workdir, 'b-progress.json'), 'utf8')).completed;

/** 收集所有 manifest-entry.json，slug -> 条目；part 级 final 优先。 */
function indexEntries() {
  const found = new Map();
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      let st;
      try { st = statSync(full); } catch { continue; }
      if (st.isDirectory()) {
        if (name === 'node_modules' || name.startsWith('.')) continue;
        walk(full);
      } else if (name === 'manifest-entry.json') {
        let data;
        try { data = JSON.parse(readFileSync(full, 'utf8')); } catch { continue; }
        const preferred = full.includes('/final/');
        for (const [slug, entry] of Object.entries(data)) {
          const prev = found.get(slug);
          if (!prev || (preferred && !prev.preferred)) found.set(slug, { entry, file: full, preferred });
        }
      }
    }
  };
  walk(workdir);
  return found;
}

const entries = indexEntries();
const manifestPath = path.join(REPO, 'src/data/ielts-listening/audio-manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const selected = Object.keys(manifest).filter(slug => all || tests.some(t => slug.startsWith(`${t}-part-`)));
if (selected.length === 0) {
  console.error('没有匹配的清单条目');
  process.exit(2);
}

const problems = [];
let changed = 0;
for (const slug of selected) {
  const b = entries.get(slug)?.entry;
  const old = manifest[slug];
  if (!b) { problems.push(`${slug}: 缺少 B manifest-entry`); continue; }
  if (b.transcriptHash !== old.transcriptHash) {
    problems.push(`${slug}: 原文指纹不一致 B=${b.transcriptHash} edge=${old.transcriptHash}`);
    continue;
  }
  if (b.cues.length !== old.cues.length) {
    problems.push(`${slug}: cues 条数不一致 B=${b.cues.length} edge=${old.cues.length}`);
    continue;
  }
  const tail = b.durationSec - b.cues.at(-1)[1];
  if (tail < 1.5) {
    problems.push(`${slug}: 结尾静音 ${tail.toFixed(2)}s < 1.5s`);
    continue;
  }
  const next = {
    key: `ielts-listening-preview/b/${slug}-B-1.3x.mp3`,
    durationSec: b.durationSec,
    transcriptHash: old.transcriptHash,
    cues: b.cues,
    generatedAt: b.generatedAt ?? new Date().toISOString(),
  };
  if (dryRun) {
    console.log(`${slug} -> ${next.key} ${next.durationSec}s cues=${next.cues.length} tail=${tail.toFixed(2)}s`);
  } else {
    manifest[slug] = next;
  }
  changed++;
}

if (problems.length) {
  console.error('存在问题，未写入：');
  for (const p of problems) console.error(' -', p);
  process.exit(1);
}
if (!dryRun) {
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
}
console.log(`${dryRun ? '[dry-run] ' : ''}切换 ${changed} 篇（${all ? '全量' : tests.join(', ')}）`);
