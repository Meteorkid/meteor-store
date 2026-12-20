import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import sharp from 'sharp';
import { onTestFinished, test } from 'vitest';

const index = fileURLToPath(new URL('./meteor-tv-line-index.mjs', import.meta.url));
const matcher = fileURLToPath(new URL('./meteor-tv-auto-match.mjs', import.meta.url));
const primary = 'https://primary.example';
const reserve = 'https://reserve.example';
const poster = '/tv/posters/legacy.webp';
function cli(script,...args){
  return JSON.parse(execFileSync(process.execPath,['--disable-warning=ExperimentalWarning',script,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));
}
const put=(file,body)=>writeFileSync(file,JSON.stringify(body));
const row=(title,year,episode,url,extra={})=>({title,year,episode,url,source:'fixture',...extra});
const ndjson=rows=>rows.map(r=>JSON.stringify(r)).join('\n')+'\n';

test('automatic plans preserve exact editions, publish verified keys and resume a growing ledger without duplicates',async()=>{
  const folder=mkdtempSync(join(tmpdir(),'meteor-tv-auto-match-fixture-'));
  onTestFinished(()=>rmSync(folder,{recursive:true,force:true}));
  const root=join(folder,'catalogue');
  const config=join(root,'src/data');
  const publicPosters=join(root,'public/tv/posters');
  mkdirSync(config,{recursive:true});mkdirSync(join(publicPosters,'automated'),{recursive:true});
  put(join(root,'package.json'),{name:'fixture'});
  // 读取图片时使用真实仓库的依赖，夹具目录没有其他项目源码。
  const actualNodeModules=fileURLToPath(new URL('../node_modules',import.meta.url));
  const {symlinkSync}=await import('node:fs');
  symlinkSync(actualNodeModules,join(root,'node_modules'),'dir');
  await sharp({create:{width:200,height:300,channels:3,background:'#157b74'}}).webp().toFile(join(publicPosters,'legacy.webp'));
  const cover=join(folder,'cover.webp');
  await sharp({create:{width:200,height:300,channels:3,background:'#492f36'}}).webp().toFile(cover);
  const legacy={id:'show',title:{zh:'已编目剧',en:'Fixture Show'},year:2025,posterUrl:poster,episodes:[1,3,4].map(number=>({number,sourceOrigin:primary}))};
  const hole = { id:'hole',title:{zh:'已有播出空缺',en:'Aired Gap'},year:2024,posterUrl:poster,
    episodes:[1,2,4].map(number=>({number,sourceOrigin:primary})) };
  put(join(config,'tv-direct-series.json'),[legacy,hole]);
  put(join(config,'tv-direct-movies.json'),[]);
  writeFileSync(join(config,'tv-direct-movies.ts'),`export const directMovieOrigins: readonly string[] = [\n"${primary}","${reserve}"\n];\n`);
  const database=join(folder,'index.sqlite3'), original=join(folder,'old.json');
  const legacyLines = {'show-ep-1':primary+'/primary.m3u8','show-ep-4':reserve+'/wrong-primary.m3u8'};
  for(const n of [1,2])legacyLines['hole-ep-'+n]=[primary,reserve].map((origin,i)=>({
    url:origin+'/existing-gap-'+n+'.m3u8',label:{zh:'线路'+i,en:'Line '+i},
  }));
  put(original,legacyLines);
  cli(index,'migrate','--db',database,'--json',original);
  const metadata=join(folder,'seed.json');
  const evidence='https://example.test/authoritative/episode-list';
  put(metadata,[
    {kind:'series',existingId:'show',title:'已编目剧',year:2025,episodes:[2],episodeMax:2,versionEvidence:evidence},
    {kind:'series',title:'新剧 原版',titleEn:'New Fixture',year:2026,episodeMax:3,posterFile:cover,versionEvidence:evidence,key:'new'},
    {kind:'movie',title:'同名电影',year:2026,posterFile:cover,versionEvidence:evidence,key:'left'},
    {kind:'movie',title:'同名电影',year:2026,posterFile:cover,versionEvidence:evidence,key:'right'},
  ]);
  const ledger=join(folder,'source.jsonl'),checkpoint=join(folder,'checkpoint.json');
  const firstBatch=join(folder,'batch-1'),secondBatch=join(folder,'batch-2');
  const frozen=ndjson([
    row('已编目剧',2025,1,primary+'/primary.m3u8'),
    row('已有播出空缺',2024,3,primary+'/hole-3.m3u8',{source:'版别源 A'}),
    row('已有播出空缺',2024,3,reserve+'/hole-3.m3u8',{source:'版别源 B'}),
    row('已有播出空缺',2024,3,reserve+'/unanchored-hole-3.m3u8',{source:'不确定源'}),
    row('已有播出空缺',2024,5,primary+'/above-declared.m3u8',{source:'版别源 A'}),
    ...[1,2].flatMap(n=>[row('已有播出空缺',2024,n,primary+'/existing-gap-'+n+'.m3u8',{source:'版别源 A'}),
      row('已有播出空缺',2024,n,reserve+'/existing-gap-'+n+'.m3u8',{source:'版别源 B'})]),
    row('已编目剧',2025,3,reserve+'/alternate-without-primary.m3u8'),
    row('已编目剧',2025,4,primary+'/invalid-enrolled-primary.m3u8'),
    row('已编目剧',2025,2,primary+'/exact-gated.m3u8'),
    row('已编目剧',2025,2,reserve+'/alternate.m3u8'),
    row('新剧 原版',2026,1,primary+'/new-one.m3u8'),
    row('新剧 原版',2025,1,primary+'/wrong-year.m3u8'),
    row('新剧 原版',2026,4,primary+'/beyond.m3u8'),
    row('新剧 原版',2026,2,primary+'/trailer.m3u8',{episode_label:'预告'}),
    row('同名电影',2026,0,primary+'/ambiguous.m3u8'),
    row('已编目剧',2025,1,primary+'/overlap.m3u8'),
    row('新剧 原版',2026,1,primary+'/overlap.m3u8'),
    row('新剧 原版',2026,2,'https://unknown.example/episode.m3u8'),
  ]).replaceAll('\n','\r\n');
  const growing=JSON.stringify(row('新剧 原版',2026,2,primary+'/new-two.m3u8'));
  writeFileSync(ledger,frozen+growing);
  const options=out=>['--catalog',root,'--index',database,'--ledger',ledger,'--seed',metadata,'--out',out,'--checkpoint',checkpoint,'--max-cover-fetches','0'];
  const plan=cli(matcher,'plan',...options(firstBatch));
  assert.equal(plan.candidates,5);
  assert.equal(plan.firstEpisodes,3);
  assert.equal(plan.existingMissingEpisodeKeys,2);
  assert.equal(plan.toOffset,Buffer.byteLength(frozen));
  assert.equal(plan.counters.ambiguous,1);
  assert.equal(plan.counters.cross_key_reuse,2);
  assert.equal(plan.counters.unsupported_origin,1);
  assert.equal(plan.counters.invalid_enrolled_primary,1);
  assert.equal(plan.counters.primary_candidate_absent,1);
  assert.equal(plan.counters.missing_gap_anchors,1);
  assert.equal(plan.scannedToSnapshotEnd,false);
  const publish=out=>{
    for(const file of readdirSync(join(out,'assets')))copyFileSync(join(out,'assets',file),join(publicPosters,'automated',file));
    const args=['--catalog',root,'--db',database];
    cli(index,'register',...args,'--input',join(out,'definitions.json'));
    cli(index,'import',...args,'--input',join(out,'candidates.ndjson.gz'),'--batch-size','2');
    const receipt=join(out,'verified.json');
    cli(index,'verify',...args,'--input',join(out,'candidates.ndjson.gz'),'--receipt',receipt);
    return cli(matcher,'advance','--checkpoint',checkpoint,'--out',out,'--receipt',receipt);
  };
  assert.throws(()=>cli(matcher,'advance','--checkpoint',checkpoint,'--out',firstBatch), /生产读回回执|读回回执/);
  assert.equal(publish(firstBatch).offset,Buffer.byteLength(frozen));
  appendFileSync(ledger,'\n');
  const updated=cli(matcher,'plan',...options(secondBatch));
  assert.equal(updated.fromOffset,Buffer.byteLength(frozen));
  assert.equal(updated.candidates,1);
  assert.equal(updated.newWorks,0);
  assert.equal(updated.scannedToSnapshotEnd,true);
  const secondLine=JSON.parse(gunzipSync(readFileSync(join(secondBatch,'candidates.ndjson.gz'))).toString().trim());
  const firstLines=gunzipSync(readFileSync(join(firstBatch,'candidates.ndjson.gz'))).toString().trim().split('\n').map(JSON.parse);
  assert.deepEqual(firstLines.slice(0,4).map(r=>r.workId),['hole','hole','show','show']);
  assert.equal(secondLine.workId,firstLines.at(-1).workId);
  assert.equal(publish(secondBatch).offset,Buffer.byteLength(frozen+growing+'\n'));
});

test('yearless records need two distinct readback anchors in one source work and one known edition', () => {
  const folder = mkdtempSync(join(tmpdir(), 'meteor-tv-yearless-'));
  onTestFinished(() => rmSync(folder, { recursive: true, force: true }));
  const root = join(folder, 'catalogue');
  const config = join(root, 'src/data');
  const publicPosters = join(root, 'public/tv/posters');
  mkdirSync(config, { recursive: true });
  mkdirSync(publicPosters, { recursive: true });
  writeFileSync(join(publicPosters, 'legacy.webp'), 'existing poster fixture');
  put(join(config, 'tv-direct-series.json'), [
    ['first', '同名剧', 2024], ['remake', '同名剧', 2025], ['other', '另一个作品', 2024],
  ].map(([id, zh, year]) => ({ id, year, title: { zh, en: zh }, posterUrl: poster,
    episodes: [1, 2, 3].map(number => ({ number, sourceOrigin: primary })) })));
  put(join(config, 'tv-direct-movies.json'), []);
  writeFileSync(join(config, 'tv-direct-movies.ts'),
    `export const directMovieOrigins: readonly string[] = [\n"${primary}","${reserve}"\n];\n`);
  const database = join(folder, 'index.sqlite3'), original = join(folder, 'old.json');
  const url = name => primary + '/' + name + '.m3u8';
  put(original, { 'first-ep-1': url('a1'), 'first-ep-2': url('a2'),
    'remake-ep-1': url('b1'), 'remake-ep-2': url('b2'), 'other-ep-2': url('b2') });
  cli(index, 'migrate', '--db', database, '--json', original);
  const ledger = join(folder, 'source.jsonl');
  const proof = (id, n, name, source = 'fixture') => row('同名剧', null, n, url(name), { source, sourceWorkId: id });
  writeFileSync(ledger, ndjson([
    proof('valid', 3, 'selected'),
    proof('single', 3, 'one-episode-only'),
    proof('split', 3, 'two-sources-do-not-combine'),
    proof('conflict', 3, 'two-editions'),
    proof('reused', 3, 'shared-url'),
    proof('valid', 1, 'a1'), proof('valid', 2, 'a2'),
    proof('single', 1, 'a1'), proof('single', 1, 'a1'),
    proof('split', 1, 'a1'), proof('split', 2, 'a2', 'independent-source'),
    proof('conflict', 1, 'a1'), proof('conflict', 2, 'a2'), proof('conflict', 1, 'b1'),
    proof('reused', 1, 'b1'), proof('reused', 2, 'b2'),
    { ...proof('valid', 3, 'explicit-weird-year'), year: '2024 or later' },
    { ...proof('valid', 3, 'trailer'), episode_label: '预告' },
    { ...proof('valid', 3, 'wrong-title'), title: '另一个作品' },
  ]));
  const checkpoint = join(folder, 'checkpoint.json');
  const args = out => ['plan', '--out', out, '--catalog', root, '--index', database, '--ledger', ledger, '--checkpoint', checkpoint];
  assert.equal(cli(matcher, ...args(join(folder, 'disabled'))).candidates, 0);
  const out = join(folder, 'enabled');
  const summary = cli(matcher, ...args(out), '--use-yearless-anchors');
  assert.equal(summary.candidates, 1);
  assert.equal(summary.firstEpisodes, 1);
  assert.equal(summary.counters.yearless_matched, 3);
  const selected = JSON.parse(gunzipSync(readFileSync(join(out, 'candidates.ndjson.gz'))).toString());
  assert.deepEqual([selected.workId, selected.year, selected.episode, selected.url], ['first', 2024, 3, url('selected')]);
  const bounded = cli(matcher, ...args(join(folder, 'bounded')), '--use-yearless-anchors', '--max-lines', '1');
  assert.equal(bounded.candidates, 1);
  assert.ok(bounded.toOffset < summary.toOffset);

  writeFileSync(ledger, ndjson([proof('later', 3, 'replayed'), proof('later', 1, 'a1')]));
  const held = join(folder, 'held');
  const heldSummary = cli(matcher, ...args(held), '--use-yearless-anchors');
  assert.equal(heldSummary.candidates, 0);
  cli(matcher, 'advance', '--checkpoint', checkpoint, '--out', held);
  const idle = cli(matcher, ...args(join(folder, 'idle')), '--use-yearless-anchors');
  assert.equal(idle.fromOffset, heldSummary.toOffset);
  assert.equal(idle.counters.scanned, 0);
  appendFileSync(ledger, ndjson([proof('later', 2, 'a2')]));
  const replayed = cli(matcher, ...args(join(folder, 'replayed')), '--use-yearless-anchors');
  assert.equal(replayed.fromOffset, 0);
  assert.equal(replayed.candidates, 1);

  writeFileSync(ledger, ndjson([
    row('同名剧', 2024, 3, url('known-failure'), { status: 'failed' }),
    row('同名剧', 2024, 3, '', { status: 'verified' }),
    row('同名剧', 2024, 3, url('successful-capture'), { status: 'verified' }),
  ]));
  const captured = cli(matcher, ...args(join(folder, 'captured')), '--require-captured-url');
  assert.equal(captured.counters.capture_failed, 2);
  assert.equal(captured.candidates, 1);
});
