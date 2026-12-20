#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync, lstatSync, mkdirSync, openSync, closeSync, fstatSync, fsyncSync, readSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';

const maxRowBytes = 4 * 1024 * 1024;
const trailer = /预告|试看|先导|花絮|解说|片花|宣传片|特辑|番外|合集/u;
const coverHosts = {
  'static.tvmaze.com': /^\/uploads\/images\//,
  'image.tmdb.org': /^\/t\/p\//,
  'cdn.myanimelist.net': /^\/images\/anime\//,
  's4.anilist.co': /^\/file\/anilistcdn\//,
  'media.kitsu.app': /^\/anime\/poster_images\//,
  'upload.wikimedia.org': /^\/wikipedia\//,
  'thumb.wikimedia.org': /^\/wikipedia\//,
};
const movieFile = 'tv-direct-movies';
const seriesFile = 'tv-direct-series';
const sha = value => createHash('sha256').update(value).digest('hex');
const parse = file => JSON.parse(readFileSync(file, 'utf8'));
const norm = title => typeof title === 'string'
  ? title.normalize('NFKC').trim().toLowerCase().replace(/\s+/gu, ' ') : '';
const stringYear = value => /^(18|19|20)\d\d(?:年)?$/u.test(String(value ?? '').trim())
  ? Number(String(value).trim().replace(/年$/u, '')) : null;
const fingerprint = value => value == null ? null : sha(JSON.stringify(value));

function arrayConstant(text, name) {
  const match = new RegExp(`^export const ${name}:[^\\n]* = \\[`, 'm').exec(text);
  assert(match, '找不到旧目录常量');
  const start = match.index + match[0].length - 1;
  const suffix = text.slice(start);
  const end = /^\];/m.exec(suffix);
  assert(end, '旧目录常量结尾缺失');
  return JSON.parse(suffix.slice(0, end.index + 1));
}

function getCatalogue(root, db) {
  const workById = new Map();
  const read = (file, name) => {
    const json = join(root, 'src/data', file + '.json');
    const ts = join(root, 'src/data', file + '.ts');
    return existsSync(json) ? parse(json) : arrayConstant(readFileSync(ts, 'utf8'), name);
  };
  const origins = new Set(arrayConstant(readFileSync(join(root, 'src/data', movieFile + '.ts'), 'utf8'), 'directMovieOrigins'));
  for (const [kind, list] of [
    ['movie', read(movieFile, 'directMovies')],
    ['series', read(seriesFile, 'directSeriesDefinitions')],
  ]) {
    for (const definition of list) workById.set(definition.id, { kind, definition });
  }
  const staticFingerprint = sha(JSON.stringify([...workById]) + JSON.stringify([...origins]));
  if (db?.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='managed_catalogue'").get()) {
    for (const item of db.prepare('SELECT work_id, kind, payload FROM managed_catalogue ORDER BY work_id').iterate()) {
      const definition = JSON.parse(item.payload);
      const current = workById.get(item.work_id);
      if (!current) {
        if (definition.id === item.work_id && ['series','movie'].includes(item.kind)) {
          workById.set(item.work_id, { kind: item.kind, definition });
        }
      } else if (current.kind === 'series' && item.kind === 'series'
        && definition.year === current.definition.year
        && definition.title?.zh === current.definition.title.zh
        && definition.posterUrl === current.definition.posterUrl) {
        const old = current.definition.episodes;
        const seen = new Set(old.map(x => x.number));
        current.definition = {
          ...current.definition,
          episodes: [...old, ...(definition.episodes ?? []).filter(x => !seen.has(x.number))],
        };
      }
    }
  }
  return { workById, origins, staticFingerprint };
}

function keyForTitle(title, year) {
  return norm(title) && year ? norm(title) + '\0' + year : '';
}
function addCandidate(map, key, item, id) {
  if (!key) return;
  if (!map.has(key)) map.set(key, new Map());
  map.get(key).set(id, item);
}
function prepareSeeds(files, catalogue) {
  const { workById } = catalogue;
  const titles = new Map();
  for (const [id, item] of workById) {
    const d = item.definition;
    for (const name of [d.title.zh, d.title.en]) addCandidate(titles, keyForTitle(name, d.year), item, id);
  }
  const seeds = [], pending=[];
  for (const file of files) {
    const rows = parse(file);
    assert(Array.isArray(rows), '封面证据文件需为 JSON 数组');
    for (const row of rows) {
      if (typeof row.title !== 'string' || !norm(row.title) || !stringYear(row.year)) continue;
      const kind = row.kind === 'movie' ? 'movie' : row.kind === 'series' ? 'series' : null;
      if (!kind || typeof row.versionEvidence !== 'string' || !row.versionEvidence.startsWith('https://')) continue;
      const aliases = [row.title, ...(Array.isArray(row.aliases) ? row.aliases : [])].filter(x => typeof x === 'string');
      const year = stringYear(row.year), keys = [...new Set(aliases.map(alias => keyForTitle(alias, year)).filter(Boolean))];
      if (row.existingId) {
        const item = workById.get(row.existingId);
        if (!item || item.kind !== 'series' || kind !== 'series' || item.definition.year !== year
          || norm(item.definition.title.zh) !== norm(row.title) || !Array.isArray(row.episodes)) continue;
        const episodes = row.episodes.filter(x => Number.isSafeInteger(x) && x > 0 && x <= Number(row.episodeMax));
        if (!episodes.length) continue;
        const existing = item.extensions ?? new Set();
        for (const n of episodes) existing.add(n);
        item.extensions = existing;
        pending.push({keys,item,id:row.existingId});
        seeds.push([row.existingId,year,episodes,row.versionEvidence,keys]);
        continue;
      }
      if (!row.posterFile && !row.posterUrl) continue;
      if (kind === 'series' && !Number.isSafeInteger(row.episodeMax)) continue;
      const cap = kind === 'series' ? row.episodeMax : 0;
      if (cap<0 || cap>10000 || (kind==='series'&&!cap)) continue;
      const identity = row.identityKey ?? row.tvmazeId ?? row.bgmId ?? row.tmdbId ?? row.slug ?? row.key;
      // 同一证据身份在后续批次保持同一作品 ID。无外部 ID 时保留显式版别。
      const id = 'auto-' + kind + '-' + sha(JSON.stringify([kind,year,identity ?? norm(row.title),row.edition ?? ''])).slice(0,24);
      // 证据摘要不得随本批注册改变，否则每次新增作品后都会把扫描位置重置到零。
      seeds.push([id,kind,keys,year,cap,row.posterUrl ?? '',row.posterSha256 ?? '',row.posterFile ?? '',row.versionEvidence]);
      const matched = new Set(keys.flatMap(key => [...(titles.get(key)?.keys() ?? [])]));
      if (matched.size) {
        // 新作品证据不得覆盖已上线的同名同年版本。
        if (matched.size === 1 && matched.has(id)) {
          const item=workById.get(id);
          if(item?.kind==='series' && kind==='series'){
            const already=new Set(item.definition.episodes.map(e=>e.number));
            const extensions=item.extensions??new Set();
            for(let n=1;n<=cap;n++)if(!already.has(n))extensions.add(n);
            item.extensions=extensions;
            pending.push({keys,item,id});
          }
        }
        continue;
      }
      const item = { kind, seed: row, definition: { id, title: { zh: row.title, en: row.titleEn || row.en || row.nameEn || row.title }, year }, cap };
      pending.push({keys,item,id});
    }
  }
  for(const {keys,item,id} of pending)for(const key of keys)addCandidate(titles,key,item,id);
  return { titles, evidence: sha(JSON.stringify(seeds)) };
}

function normalizedUrl(raw, origins) {
  if (typeof raw!=='string'||raw.length>4096||/[\u0000-\u0020\u007f\\]/u.test(raw))return;
  try{
    const url=new URL(raw);
    if(url.protocol==='https:'&&!url.username&&!url.password&&origins.has(url.origin))return url;
  }catch{}
}

function readAt(file, start, length) {
  const fd=openSync(file,'r');
  try {
    const buffer=Buffer.alloc(length);
    return buffer.subarray(0,readSync(fd,buffer,0,length,start));
  } finally { closeSync(fd); }
}
function anchorFor(file,position) {
  const start=Math.max(0,position-256);
  return sha(readAt(file,start,position-start));
}
function sameLedger(first, second) {
  return first.dev === second.dev && first.ino === second.ino && first.size <= second.size;
}

async function* ledgerLines(file, start, end, snapshot) {
  if (start >= end) return;
  const fd = openSync(file, 'r');
  if (!sameLedger(snapshot, fstatSync(fd))) {
    closeSync(fd);
    throw new Error('账本在扫描前被替换');
  }
  let carry = Buffer.alloc(0);
  let position = start;
  const input = createReadStream(file, { fd, start, end: end - 1, highWaterMark: 512 * 1024 });
  for await(const part of input){
    const buf=carry.length?Buffer.concat([carry,part]):part;
    let at=0,n;
    while((n=buf.indexOf(10,at))>=0){
      const raw=buf.subarray(at,n);
      assert(raw.length<=maxRowBytes,'账本单行过长');
      const next=position+raw.length+1;
      yield {raw,next};
      position=next;
      at=n+1;
    }
    carry=buf.subarray(at);
    assert(carry.length<=maxRowBytes,'账本单行过长');
  }
}
function coverUrl(value) {
  if(typeof value!=='string')return;
  try{
    const u=new URL(value);
    if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&coverHosts[u.hostname]?.test(u.pathname))return u;
  }catch{}
}
function safeSource(raw) {
  const value=typeof raw==='string'?raw.trim():'';
  if(/^https?:\/\//iu.test(value)){try{return new URL(value).hostname;}catch{return '';}}
  return /^[\p{L}\p{N}][\p{L}\p{N}\p{P}\s]{0,79}$/u.test(value)?value:'';
}
async function responseBytes(response) {
  const parts=[];let size=0;
  assert(/^image\//iu.test(response.headers.get('content-type')??''),'封面 MIME 无效');
  for await(const part of response.body){
    size+=part.length;
    assert(size<=5*1024*1024,'封面响应过大');
    parts.push(part);
  }
  return Buffer.concat(parts);
}
async function artworkFor(seed, options, context) {
  let source;
  if (seed.posterFile && existsSync(seed.posterFile)) {
    const st=lstatSync(seed.posterFile);
    assert(st.isFile()&&st.size>0&&st.size<=8*1024*1024,'本机封面不是有效普通文件');
    source=readFileSync(seed.posterFile);
    if(seed.posterSha256)assert.equal(sha(source),seed.posterSha256,'本机封面摘要不匹配');
  } else {
    const u=coverUrl(seed.posterUrl);
    if(!u)return;
    const cached=join(options.artCache,sha(u.href)+'.webp');
    if(existsSync(cached)) {
      const cachedStat=lstatSync(cached);
      assert(cachedStat.isFile()&&cachedStat.size>0&&cachedStat.size<=5*1024*1024,'封面缓存格式无效');
      const data=readFileSync(cached);
      assert(data.subarray(0,4).toString()==='RIFF'&&data.subarray(8,12).toString()==='WEBP','封面缓存格式无效');
      return data;
    }
    if(context.blockedHosts.has(u.hostname)||context.fetches>=options.maxCoverFetches)return;
    context.fetches++;
    const delay=Math.max(0,(context.lastFetch.get(u.hostname)??0)+350-Date.now());
    if(delay) await new Promise(resolve=>setTimeout(resolve,delay));
    context.lastFetch.set(u.hostname,Date.now());
    const response=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(10000),headers:{'User-Agent':'MeteorTV-PublicPosterCatalog/1.0'}});
    if(response.status===429)context.blockedHosts.add(u.hostname);
    if(!response.ok){await response.body?.cancel();return;}
    source=await responseBytes(response);
  }
  context.sharp??=createRequire(join(options.catalog,'package.json'))('sharp');
  const image=context.sharp(source,{failOn:'error',limitInputPixels:18000000});
  const info=await image.metadata();
  if(!['jpeg','png','webp'].includes(info.format)||!info.width||!info.height||info.width<130||info.height<150||info.width>info.height*1.32)return;
  const data=await image.rotate().resize({width:420,height:630,fit:'inside',withoutEnlargement:true}).webp({quality:82}).toBuffer();
  const target=coverUrl(seed.posterUrl);
  if(target){
    const cache=join(options.artCache,sha(target.href)+'.webp');
    if(!existsSync(cache))writeFileSync(cache,data,{flag:'wx',mode:0o600});
  }
  return data;
}
function localPoster(root,poster) {
  if(typeof poster!=='string'||!poster.startsWith('/tv/')||poster.split('/').includes('..'))return false;
  try{return lstatSync(join(root,'public',poster)).isFile();}catch{return false;}
}
function asUrls(payload){
  const entity=JSON.parse(payload);
  return typeof entity==='string'?[entity]:Array.isArray(entity)?entity.map(value=>value?.url):[];
}

function findReusedUrls(db, seenUrls, origins) {
  const conflicts = new Set();
  if (!db || !seenUrls.size) return conflicts;
  for (const row of db.prepare('SELECT key,payload FROM line_sets').iterate()) {
    for (const raw of asUrls(row.payload)) {
      const canonical = normalizedUrl(raw, origins)?.href;
      const selected = seenUrls.get(canonical);
      if (selected && selected !== row.key) conflicts.add(canonical);
    }
  }
  return conflicts;
}

function noYear(value) {
  return value == null || (typeof value === 'string' && value.trim() === '');
}

function usableCapture(row, options) {
  return !options['require-captured-url'] || (row.status === 'verified' && typeof row.url === 'string' && row.url.length > 0);
}

function anchorInputs(ledger, snapshot, index, catalogueRevision) {
  const members = index ? [index, index + '-wal'].map(path => {
    const info = statSync(path, { throwIfNoEntry: false });
    return info && [info.dev, info.ino, info.size, info.mtimeMs];
  }) : [];
  return fingerprint([snapshot.dev, snapshot.ino, snapshot.size, anchorFor(ledger, snapshot.size),
    catalogueRevision, members]);
}

function yearlessIdentity(row) {
  const source = safeSource(row.source), id = row.sourceWorkId, title = norm(row.title);
  const number = String(row.episode ?? '');
  // 适配器应从明确的正片选集读取集号，不能把线路号、标题中的数字或非正片转成集号。
  if (!source || !title || typeof id !== 'string' || !/^[^\s\p{C}]{1,256}$/u.test(id)
    || !/^\d{1,5}$/u.test(number) || Number(number) < 1 || Number(number) > 10000
    || trailer.test(String(row.episode_label ?? ''))
    || (row.entry_kind && row.entry_kind !== 'main')) return;
  return { group: norm(source) + '\0' + id, title, episode: Number(number) };
}

function intakeEligibility(db) {
  if (!db) return () => true;
  db.exec("PRAGMA busy_timeout = 8000");
  const current = db.prepare(`
    SELECT l.work_url, w.title, w.kind, l.episode_number, l.episode_label, l.media_url
    FROM lines l JOIN works w ON w.site = l.site AND w.url = l.work_url
    JOIN media m ON m.url = l.media_url
    WHERE l.rowid = ? AND l.site = ? AND l.entry_kind = 'main' AND m.state <> 'withdrawn'
  `);
  return row => {
    if (!Number.isSafeInteger(row.intakeRowid) || row.intakeRowid < 1 ||
        !/^[a-f0-9]{64}$/u.test(row.intakeFingerprint ?? '') || typeof row.source !== 'string') return false;
    const live = current.get(row.intakeRowid, row.source);
    if (!live) return false;
    const episode = live.kind === 'movie' ? 0 : live.episode_number;
    return live.title === row.title && live.kind === row.kind && episode === row.episode &&
      live.episode_label === row.episode_label && live.media_url === row.url && sha(live.work_url) === row.sourceWorkId;
  };
}

async function yearlessMatches(options, snapshot, catalogue, db, readExisting, eligible) {
  const matches = new Map();
  if (!options['use-yearless-anchors'] || !db) return matches;
  const byTitle = new Map();
  for (const item of catalogue.workById.values()) {
    if (item.kind !== 'series' || !item.definition.episodes?.length) continue;
    const definition = item.definition;
    const episodes = new Map(definition.episodes.map(ep => [ep.number, ep]));
    const names = new Set([norm(definition.title.zh), norm(definition.title.en)].filter(Boolean));
    for (const name of names) {
      const versions = byTitle.get(name) ?? [];
      versions.push({ item, episodes });
      byTitle.set(name, versions);
    }
  }
  const anchorsByUrl = new Map(), usedKeys = new Map();
  // 一个来源的同一作品可以跨批次。锚点从本次冻结的账本快照读取，发布断点仍只推进本批处理范围。
  for await (const { raw } of ledgerLines(options.ledger, 0, snapshot.size, snapshot)) {
    let row;
    try { row = JSON.parse(raw); } catch { continue; }
    if (!row || !usableCapture(row, options) || !noYear(row.year)) continue;
    const identity = yearlessIdentity(row);
    const versions = identity && byTitle.get(identity.title);
    if (!versions) continue;
    const href = normalizedUrl(row.url, catalogue.origins)?.href;
    if (!href || !eligible(row)) continue;
    for (const version of versions) {
      const ep = version.episodes.get(identity.episode);
      if (!ep) continue;
      const key = version.item.definition.id + '-ep-' + identity.episode;
      const old = readExisting(key);
      if (old.origin !== ep.sourceOrigin || !old.urls.has(href)) continue;
      const anchors = anchorsByUrl.get(href) ?? new Map();
      anchors.set(identity.group, { identity, version });
      anchorsByUrl.set(href, anchors);
      if (!usedKeys.has(href)) usedKeys.set(href, key);
    }
  }
  const ambiguousUrls = findReusedUrls(db, usedKeys, catalogue.origins);
  const groups = new Map();
  for (const [href, anchors] of anchorsByUrl) {
    if (ambiguousUrls.has(href)) continue;
    for (const { identity, version } of anchors.values()) {
      const id = version.item.definition.id;
      const versions = groups.get(identity.group) ?? new Map();
      const known = versions.get(id) ?? { item: version.item, episodes: new Set() };
      known.episodes.add(identity.episode);
      versions.set(id, known);
      groups.set(identity.group, versions);
    }
  }
  for (const [group, versions] of groups) {
    if (versions.size !== 1) continue;
    const proof = versions.values().next().value;
    if (proof.episodes.size >= 2) matches.set(group, proof);
  }
  return matches;
}

async function plan(options) {
  mkdirSync(options.out,{mode:0o700}); // Existing output is a valid resumable batch, never replace it here.
  const assets=join(options.out,'assets');mkdirSync(assets,{mode:0o700});
  mkdirSync(options.artCache,{recursive:true,mode:0o700});
  const db=options.index?new DatabaseSync(options.index,{readOnly:true}):null;
  const state=existsSync(options.checkpoint)?parse(options.checkpoint):null;
  const b=statSync(options.ledger);
  assert(b.isFile(),'账本必须是普通文件');
  const device={dev:String(b.dev),ino:String(b.ino)};
  const catalogue=getCatalogue(options.catalog,db);
  const {titles,evidence}=prepareSeeds(options.seed,catalogue);
  const baseRevision = evidence + '\0' + catalogue.staticFingerprint
    + (options['require-captured-url'] ? '\0require-captured-v1' : '');
  const useAnchors = options['use-yearless-anchors'];
  const candidates=new Map(), assetsById=new Map(),seenUrls=new Map(),conflicts=new Set(),seenEpisodes=new Map();
  const caps = new Map(), feedAnchors = new Map();
  const counters={scanned:0,malformed_row:0,missing_year_or_title:0,unmatched:0,ambiguous:0,
    yearless_without_anchor:0,yearless_matched:0,capture_failed:0,intake_changed:0,
    incomplete_edition:0,missing_gap_anchors:0,no_public_artwork:0,invalid_episode:0,unsupported_origin:0,
    already_enrolled:0,invalid_enrolled_primary:0,primary_candidate_absent:0,
    same_key_duplicate:0,cross_key_reuse:0,batch_limited:0};
  const context={blockedHosts:new Set(),lastFetch:new Map(),fetches:0};
  const intake = options['intake-source'] ? new DatabaseSync(options['intake-source'], {readOnly:true}) : null;
  try{
    const intakeRejected = new Map();
    const checkIntake = intakeEligibility(intake);
    const eligible = row => {
      if (checkIntake(row)) return true;
      if (Number.isSafeInteger(row.intakeRowid) && row.intakeRowid > 0 &&
          /^[a-f0-9]{64}$/u.test(row.intakeFingerprint ?? '')) {
        intakeRejected.set(row.intakeRowid + ':' + row.intakeFingerprint, [row.intakeRowid, row.intakeFingerprint]);
      }
      return false;
    };
    const get = db?.prepare('SELECT payload, primary_url FROM line_sets WHERE key = ?');
    const enrolled = new Map();
    const readExisting = key => {
      if (!enrolled.has(key)) {
        if (enrolled.size >= 32768) enrolled.clear();
        const previous = get?.get(key);
        const urls = previous ? asUrls(previous.payload).map(url => normalizedUrl(url, catalogue.origins)?.href).filter(Boolean) : [];
        enrolled.set(key, {
          present: Boolean(previous),
          origin: normalizedUrl(previous?.primary_url, catalogue.origins)?.origin,
          urls: new Set(urls),
        });
      }
      return enrolled.get(key);
    };
    const anchorRevision = useAnchors ? anchorInputs(options.ledger, b, options.index, baseRevision) : null;
    const alreadyAtEnd = useAnchors && state?.offset === b.size && state.yearlessInputs === anchorRevision
      && !(state.coverRetryAfter && Date.now() >= state.coverRetryAfter);
    const yearless = useAnchors && !alreadyAtEnd ? await yearlessMatches(options, b, catalogue, db, readExisting, eligible) : new Map();
    const proof = alreadyAtEnd ? state.yearlessProof : useAnchors
      ? fingerprint([...yearless].map(([group, value]) => [group, value.item.definition.id]).sort()) : null;
    // 新锚点可以让上一轮暂缓的记录具备发布条件，更新证据后从头回放并复用线上去重。
    const revision = sha(useAnchors ? baseRevision + '\0yearless-v1\0' + proof : baseRevision);
    const unchanged=state&&state.dev===device.dev&&state.ino===device.ino&&state.revision===revision
      &&state.offset<=b.size&&anchorFor(options.ledger,state.offset)===state.anchor;
    const retries=unchanged&&state.offset===b.size&&state.coverRetryAfter&&Date.now()>=state.coverRetryAfter;
    const start=unchanged&&!retries?state.offset:0;
    const end=Math.min(start+options.scanBytes,b.size);
    let checkpoint=start;
    for await(const {raw,next} of ledgerLines(options.ledger,start,end,b)){
      checkpoint=next;
      counters.scanned++;
      let row;
      try{row=JSON.parse(raw);}catch{counters.malformed_row++;continue;}
      if(!row||typeof row!=='object'||Array.isArray(row)){counters.malformed_row++;continue;}
      if (!usableCapture(row, options)) { counters.capture_failed++; continue; }
      if (!eligible(row)) { counters.intake_changed++; continue; }
      const key=keyForTitle(row.title,stringYear(row.year));
      let item, anchored;
      if (key) {
        const bucket = titles.get(key);
        if (!bucket) { counters.unmatched++; continue; }
        if (bucket.size !== 1) { counters.ambiguous++; continue; }
        item = bucket.values().next().value;
      } else if (options['use-yearless-anchors'] && noYear(row.year) && norm(row.title)) {
        const identity = yearlessIdentity(row);
        anchored = identity && yearless.get(identity.group);
        const title = anchored?.item.definition.title;
        if (!title || ![norm(title.zh), norm(title.en)].includes(identity.title)) {
          counters.yearless_without_anchor++;
          continue;
        }
        item = anchored.item;
        counters.yearless_matched++;
      } else {
        counters.missing_year_or_title++;
        continue;
      }
      const d = item.definition;
      if(trailer.test(String(row.episode_label??''))){counters.invalid_episode++;continue;}
      const n=Number(row.episode??0);
      if(item.kind==='movie'?n!==0:(!Number.isSafeInteger(n)||n<=0||n>10000)){
        counters.invalid_episode++;continue;
      }
      if (item.kind === 'series' && !seenEpisodes.has(d.id)) {
        const episodes = d.episodes ?? [];
        seenEpisodes.set(d.id, new Map(episodes.map(ep => [ep.number, ep])));
        caps.set(d.id, episodes.reduce((largest, ep) => Math.max(largest, ep.number), 0));
      }
      const known = item.kind === 'series' && seenEpisodes.get(d.id).get(n);
      const declared = item.seed ? n <= item.cap : item.extensions?.has(n);
      // 已有剧只推断现有最高正式集号以下的空缺，超过上界仍需要播出证据。
      const inferredGap = item.kind === 'series' && !known && !declared && !item.seed && n < caps.get(d.id);
      if (item.kind === 'series' && !known && !declared && !inferredGap) {
        counters.incomplete_edition++;
        continue;
      }
      const url=normalizedUrl(row.url,catalogue.origins);
      if(!url){counters.unsupported_origin++;continue;}
      const lineKey = item.kind === 'movie' ? d.id : d.id + '-ep-' + n;
      const old = readExisting(lineKey);
      const declaredOrigin = item.kind === 'movie' ? d.sourceOrigin : known?.sourceOrigin;
      if (old.present && declaredOrigin && old.origin !== declaredOrigin) {
        counters.invalid_enrolled_primary++;
        continue;
      }
      const source = safeSource(row.source);
      const feed = source ? d.id + '\0' + norm(source) : '';
      if (anchored && feed) {
        const knownEpisodes = feedAnchors.get(feed) ?? new Set();
        for (const n of anchored.episodes) knownEpisodes.add(n);
        feedAnchors.set(feed, knownEpisodes);
      }
      if (old.urls.has(url.href)) {
        if (known && feed) {
          const anchored = feedAnchors.get(feed) ?? new Set();
          anchored.add(n);
          feedAnchors.set(feed, anchored);
        }
        counters.already_enrolled++;
        continue;
      }
      let poster=d.posterUrl;
      if(item.seed){
        if(!assetsById.has(d.id)){
          let bytes;
          try{bytes=await artworkFor(item.seed,options,context);}catch{}
          if(!bytes)assetsById.set(d.id,null);
          else{
            const digest=sha(bytes),file=digest+'.webp',dest=join(assets,file);
            if(!existsSync(dest))writeFileSync(dest,bytes,{flag:'wx',mode:0o600});
            assetsById.set(d.id,'/tv/posters/automated/'+file);
          }
        }
        poster=assetsById.get(d.id);
      }
      if(!poster||(!item.seed&&!localPoster(options.catalog,poster)&&!poster.startsWith('/tv/posters/automated/'))){
        counters.no_public_artwork++;continue;
      }
      const token=lineKey+'\0'+url.href;
      if(candidates.has(token)){counters.same_key_duplicate++;continue;}
      if(seenUrls.has(url.href)&&seenUrls.get(url.href)!==lineKey)conflicts.add(url.href);
      else seenUrls.set(url.href,lineKey);
      candidates.set(token, {
        item, known, poster, episode:n, key:lineKey, canonical:url.href, origin:url.origin,
        declaredOrigin, enrolled:old.present, inferredGap, feed, source, url:row.url,
        intakeRowid:row.intakeRowid, intakeFingerprint:row.intakeFingerprint,
        priority:item.kind==='series'&&!item.seed&&!old.present?0:item.kind==='series'?1:2,
      });
      if(candidates.size>=options.maxLines){counters.batch_limited++;break;}
    }
    // A URL already bound to a different episode is not evidence of an independent alternative.
    for (const href of findReusedUrls(db, seenUrls, catalogue.origins)) conflicts.add(href);
    const unambiguous = [...candidates.values()].filter(line => {
      if (!conflicts.has(line.canonical)) return true;
      counters.cross_key_reuse++;
      return false;
    });
    const supportedGaps = new Map();
    for (const item of unambiguous) {
      if (!item.inferredGap || (feedAnchors.get(item.feed)?.size ?? 0) < 2) continue;
      const proof = supportedGaps.get(item.key) ?? {feeds:new Set(),origins:new Set()};
      proof.feeds.add(item.feed);
      proof.origins.add(item.origin);
      supportedGaps.set(item.key,proof);
    }
    const verified = unambiguous.filter(item => {
      if (!item.inferredGap) return true;
      const proof = supportedGaps.get(item.key);
      if (proof?.feeds.size >= 2 && proof.origins.size >= 2 && (feedAnchors.get(item.feed)?.size ?? 0) >= 2) return true;
      counters.missing_gap_anchors++;
      return false;
    });
    const availablePrimary = new Set(verified.filter(line => line.origin === line.declaredOrigin).map(line => line.key));
    const selected = verified.filter(line => {
      // 对已有目录但没有线路的集，导入器不能用备用域名替代目录声明的主线。
      if (line.enrolled || !line.declaredOrigin || availablePrimary.has(line.key)) return true;
      counters.primary_candidate_absent++;
      return false;
    }).sort((a,b)=>a.priority-b.priority||a.item.definition.id.localeCompare(b.item.definition.id,'en')||a.episode-b.episode);
    const definitions=new Map(), input=[], uniqueKeys=new Set();
    let firstEpisodeKeys=0, existingMissingEpisodeKeys=0, newWorks=0;
    for(const line of selected){
      const {item,known,poster,episode,key,source,url,origin}=line,d=item.definition;
      if(!uniqueKeys.has(key)&&item.kind==='series'&&!line.enrolled){
        firstEpisodeKeys++;
        if(!item.seed)existingMissingEpisodeKeys++;
      }
      uniqueKeys.add(key);
      if(item.seed||item.kind==='series'&&!known){
        if(!definitions.has(d.id)){
          const entry={id:d.id,title:d.title,year:d.year,posterUrl:poster};
          if(item.seed){
            newWorks++;
            entry.genres=(item.seed.genres??[]).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='string')
              .map(x=>({zh:x[0],en:x[1]}));
          }
          if(item.kind==='series')entry.episodes=[];
          else entry.sourceOrigin=origin;
          definitions.set(d.id,{kind:item.kind,definition:entry});
        }
        const entry=definitions.get(d.id).definition;
        if(item.kind==='series'&&!entry.episodes.some(e=>e.number===episode))entry.episodes.push({number:episode,sourceOrigin:origin});
      }
      const intakeProof = intake ? {intakeRowid:line.intakeRowid, intakeFingerprint:line.intakeFingerprint} : {};
      input.push({kind:item.kind,key,workId:d.id,title:d.title.zh,year:d.year,poster,episode,url,source,...intakeProof});
    }
    const usedAssets = new Set();
    for (const {definition} of definitions.values()) {
      definition.episodes?.sort((a,b) => a.number-b.number);
      if (definition.posterUrl.startsWith('/tv/posters/automated/')) usedAssets.add(basename(definition.posterUrl));
    }
    for (const file of readdirSync(assets)) {
      if (!usedAssets.has(file)) unlinkSync(join(assets,file));
    }
    assert(sameLedger(b, statSync(options.ledger)), '账本在扫描中被替换');
    if (unchanged && !retries) assert.equal(anchorFor(options.ledger, start), state.anchor, '原账本断点字节发生变化');
    const manifest=gzipSync(input.map(x=>JSON.stringify(x)).join('\n')+(input.length?'\n':''));
    writeFileSync(join(options.out,'definitions.json'),JSON.stringify([...definitions.values()],null,2)+'\n',{mode:0o600});
    writeFileSync(join(options.out,'candidates.ndjson.gz'),manifest,{mode:0o600});
    const retryAfter=counters.no_public_artwork
      ? unchanged&&!retries&&state.coverRetryAfter||Date.now()+3600000
      : unchanged&&!retries?state.coverRetryAfter??null:null;
    const consumed={...device,revision,offset:checkpoint,anchor:anchorFor(options.ledger,checkpoint),
      scannedInPass:(unchanged&&!retries?state.scannedInPass:0)+counters.scanned,coverRetryAfter:retryAfter,
      ...(useAnchors && { yearlessInputs: anchorRevision, yearlessProof: proof })};
    const summary={
      ledgerBytes:b.size,fromOffset:start,toOffset:checkpoint,candidates:input.length,uniqueKeys:uniqueKeys.size,
      newWorks,firstEpisodeKeys,firstEpisodes:firstEpisodeKeys,existingMissingEpisodeKeys,
      updateCount:input.length,scannedToSnapshotEnd:checkpoint>=b.size,posterRequests:context.fetches,
      inputSha256:sha(manifest),previousCheckpointSha256:fingerprint(state),checkpoint:consumed,counters,
    };
    if (intakeRejected.size) {
      writeFileSync(join(options.out, 'intake-rejected.json'), JSON.stringify([...intakeRejected.values()]), {mode:0o600});
    }
    writeFileSync(join(options.out,'summary.json'),JSON.stringify(summary,null,2)+'\n',{mode:0o600});
    return summary;
  } finally { intake?.close(); db?.close(); }
}

function advance(options) {
  const batch=parse(join(options.out,'summary.json'));
  const current=existsSync(options.checkpoint)?parse(options.checkpoint):null;
  if(current?.lastBatch===batch.inputSha256&&current?.offset===batch.toOffset&&current.revision===batch.checkpoint.revision&&current.anchor===batch.checkpoint.anchor)return {offset:current.offset,unchanged:true};
  assert.equal(fingerprint(current),batch.previousCheckpointSha256,'账本断点已变化，拒绝提交过期批次');
  assert.equal(sha(readFileSync(join(options.out,'candidates.ndjson.gz'))),batch.inputSha256,'候选批次摘要不一致');
  if(batch.candidates){
    assert(options.receipt,'非空批次必须提供读回回执');
    const proof=parse(options.receipt);
    assert(proof.mode==='verify'&&proof.completed&&proof.inputSha256===batch.inputSha256
      &&proof.present===batch.candidates&&proof.candidateRowsRead===batch.candidates
      &&!Object.keys(proof.missing??{}).length&&proof.integrity==='ok','生产读回不完整，断点保持原样');
  }
  const saved={...batch.checkpoint,lastBatch:batch.inputSha256};
  mkdirSync(dirname(options.checkpoint),{recursive:true,mode:0o700});
  const pending=join(dirname(options.checkpoint),'.'+basename(options.checkpoint)+'-'+randomUUID());
  const fd = openSync(pending, 'wx', 0o600);
  try {
    writeFileSync(fd, JSON.stringify(saved, null, 2) + '\n');
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(pending, options.checkpoint);
  return {offset:saved.offset,scannedInPass:saved.scannedInPass};
}

function parseCli(argv){
  const mode=argv[0];
  assert(['plan','advance'].includes(mode),'使用方式：meteor-tv-auto-match.mjs plan|advance --out <批目录> --checkpoint <本地状态.json>');
  const {values}=parseArgs({args:argv.slice(1),options:{
    out:{type:'string'},checkpoint:{type:'string'},catalog:{type:'string'},ledger:{type:'string'},index:{type:'string'},
    seed:{type:'string',multiple:true},'art-cache':{type:'string'},receipt:{type:'string'},
    'use-yearless-anchors':{type:'boolean'},'intake-source':{type:'string'},
    'require-captured-url':{type:'boolean'},
    'scan-bytes':{type:'string'},'max-lines':{type:'string'},'max-cover-fetches':{type:'string'},
  }});
  assert(values.out&&values.checkpoint,'--out 和 --checkpoint 是必需参数');
  if(mode==='plan')assert(values.catalog&&values.ledger,'plan 需要 --catalog 和 --ledger');
  const n=(key,fallback,min,max)=>{
    const value=Number(values[key]??fallback);
    assert(Number.isSafeInteger(value)&&value>=min&&value<=max,`--${key} 超出允许范围`);
    return value;
  };
  return {...values,mode,out:resolve(values.out),checkpoint:resolve(values.checkpoint),seed:values.seed??[],
    artCache:resolve(values['art-cache']??join(dirname(resolve(values.checkpoint)),'cover-cache')),
    scanBytes:n('scan-bytes',64*1024*1024,1024,512*1024*1024),maxLines:n('max-lines',12000,1,100000),
    maxCoverFetches:n('max-cover-fetches',40,0,1000)};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  process.umask(0o077);
  try{
    const options=parseCli(process.argv.slice(2));
    console.log(JSON.stringify(options.mode==='plan'?await plan(options):advance(options)));
  }catch(error){
    // 不在定时任务日志里暴露媒体地址、源记录、图库源响应内容。
    console.error(error instanceof assert.AssertionError
      ? '自动匹配验证失败：'+error.message.replace(/https?:\/\/[^\s]+/gu,'[地址]')
      : '自动匹配失败：'+(error?.code??error?.name??'unknown'));
    process.exitCode=1;
  }
}
