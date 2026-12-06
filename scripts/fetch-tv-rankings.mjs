#!/usr/bin/env node
/**
 * 生成 Meteor TV 的豆瓣榜单快照。
 *
 * 使用：
 *   node scripts/fetch-tv-rankings.mjs [输出文件]
 *   TV_RANKINGS_FILE=... TV_RANKINGS_POSTER_DIR=... node scripts/fetch-tv-rankings.mjs
 *
 * 默认写入 src/data/tv-rankings.json；生产定时任务通过环境变量写到
 * /var/www/meteor-store/data/tv-rankings.json，页面下一次请求直接读取。
 * 豆瓣页面结构变化时优先修这里的解析器，不要在浏览器里直接请求豆瓣。
 */
import { access, mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const OUT = process.argv[2] || process.env.TV_RANKINGS_FILE || 'src/data/tv-rankings.json';
const POSTER_DIR = process.env.TV_RANKINGS_POSTER_DIR || 'public/tv/rankings';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchText(url, referer = 'https://m.douban.com/') {
  const response = await fetch(url, {
    headers: {
      'User-Agent': UA,
      Referer: referer,
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    },
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

async function fetchJson(url) {
  return JSON.parse(await fetchText(url));
}

function text(value) {
  return String(value ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function number(value) {
  const n = Number(String(value ?? '').replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function yearOf(value) {
  const match = String(value ?? '').match(/\b(19|20)\d{2}\b/);
  return match ? Number(match[0]) : null;
}

async function writeFileAtomic(path, content) {
  await mkdir(dirname(path), { recursive: true });
  const temporary = `${path}.${process.pid}.tmp`;
  await writeFile(temporary, content);
  await rename(temporary, path);
}

async function cachePoster(item) {
  if (!item.poster) return;
  const localPath = `/tv/rankings/${item.id}.jpg`;
  const remote = item.poster.replace('/s_ratio_poster/', '/m/');
  const target = join(POSTER_DIR, `${item.id}.jpg`);
  try {
    await access(target);
    item.poster = localPath;
    return;
  } catch {
    // 新条目才下载海报；已缓存的每日刷新不重复打豆瓣图片接口。
  }
  try {
    const response = await fetch(remote, {
      headers: { 'User-Agent': UA, Referer: 'https://movie.douban.com/' },
    });
    const type = response.headers.get('content-type') || '';
    if (!response.ok || !type.startsWith('image/')) throw new Error(`${response.status} ${type}`);
    const temporary = join(POSTER_DIR, `.${item.id}.${process.pid}.tmp`);
    await writeFile(temporary, Buffer.from(await response.arrayBuffer()));
    await rename(temporary, target);
    item.poster = localPath;
  } catch (error) {
    console.warn(`poster failed: ${item.id} (${error.message})`);
    item.poster = '';
  }
}

async function collection(id) {
  const data = await fetchJson(`https://m.douban.com/rexxar/api/v2/subject_collection/${id}/items?start=0&count=30`);
  const updatedAt = data.subject_collection?.updated_at ?? '';
  const items = (data.subject_collection_items ?? []).map(item => {
    const rating = item.rating ?? {};
    const score = Number(rating.value) || null;
    const meta = text(item.card_subtitle);
    return {
      id: `douban-${item.id}`,
      title: text(item.title),
      originalTitle: text(item.original_title),
      year: Number(item.year) || yearOf(meta),
      poster: item.pic?.normal || item.cover?.url || item.cover_url || '',
      score,
      scoreCount: number(rating.count),
      meta,
      summary: text(item.description),
      url: `https://movie.douban.com/subject/${item.id}/`,
      kind: item.type === 'tv'
        ? (item.type_name === '综艺' ? 'variety' : 'series')
        : 'movie',
    };
  });
  return { updatedAt, items };
}

function parseTop250(html) {
  const items = [];
  for (const block of html.split('<div class="item">').slice(1)) {
    const rankMatch = block.match(/<em>(\d+)<\/em>/);
    const hrefMatch = block.match(/href="https:\/\/movie\.douban\.com\/subject\/(\d+)\/"/);
    const ratingMatch = block.match(/<span class="rating_num"[^>]*>([\d.]+)<\/span>/);
    const picMatch = block.match(/<div class="pic">[\s\S]*?<img[^>]*src="([^"]+)"/);
    if (!rankMatch || !hrefMatch || !ratingMatch) continue;

    const titles = [...block.matchAll(/<span class="title">([\s\S]*?)<\/span>/g)]
      .map(match => text(match[1]))
      .filter(Boolean);
    const title = (titles[0] ?? '').replace(/^\d+\s*/, '');
    const originalTitle = (titles[1] ?? '').replace(/^[/\s]+/, '');
    const bd = block.match(/<div class="bd">([\s\S]*?)<\/div>/)?.[1] ?? '';
    // 评分和评价人数在 bd 里另起一个 <div>，只取简介段，避免把“9.7 3370845人评价”混进 meta。
    const bdIntro = bd.split(/<div[^>]*>/i)[0];
    const afterBreak = bdIntro.split(/<br\s*\/?>/i).pop() ?? '';
    const meta = text(afterBreak);
    const quote = text(block.match(/<p class="quote">[\s\S]*?<span>([\s\S]*?)<\/span>/)?.[1] ?? '');
    const count = number(block.match(/([\d,]+)人评价/)?.[1]);

    items.push({
      id: `douban-${hrefMatch[1]}`,
      title,
      originalTitle,
      year: yearOf(meta),
      poster: picMatch?.[1] ?? '',
      score: Number(ratingMatch[1]) || null,
      scoreCount: count,
      meta,
      summary: quote,
      url: `https://movie.douban.com/subject/${hrefMatch[1]}/`,
      kind: 'movie',
    });
  }
  return items;
}

const CLASSICS = {
  'night-of-the-living-dead': { id: 1297996, score: 7.4, count: 12117 },
  metropolis: { id: 1298107, score: 9.0, count: 63737 },
  detour: { id: 1296600, score: 7.4, count: 2044 },
  nosferatu: { id: 1296791, score: 8.1, count: 22603 },
  'carnival-of-souls': { id: 1447032, score: 7.6, count: 2916 },
  'plan-9-from-outer-space': { id: 1401335, score: 5.8, count: 2440 },
  'scarlet-street': { id: 1303953, score: 7.9, count: 3338 },
  'the-stranger': { id: 1296497, score: 6.8, count: 1010 },
  'd-o-a': { id: 1294758, score: 7.3, count: 409 },
  'the-hitch-hiker': { id: 1772129, score: 7.0, count: 525 },
  'the-general': { id: 1292778, score: 9.0, count: 38708 },
  'dementia-13': { id: 1297916, score: 6.0, count: 256 },
  'the-last-man-on-earth': { id: 1950253, score: 7.1, count: 792 },
  'beat-the-devil': { id: 1297377, score: 6.1, count: 200 },
};

function dateLabel(value) {
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return { zh: '实时更新', en: 'Live' };
  return {
    zh: `${Number(match[2])}月${Number(match[3])}日更新`,
    en: `Updated ${match[2]}/${match[3]}`,
  };
}

function localDate(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

function checkedLabel(date) {
  const [, month, day] = localDate(date).split('-').map(Number);
  return { zh: `${month}月${day}日核对`, en: `Checked ${month}/${day}` };
}

async function main() {
  const weekly = await collection('movie_weekly_best');
  await sleep(350);
  const hot = await collection('subject_real_time_hotest');
  if (weekly.items.length === 0 || hot.items.length === 0) {
    throw new Error(`Douban collections empty: week ${weekly.items.length}, hot ${hot.items.length}`);
  }
  const top = [];
  for (let start = 0; start < 250; start += 25) {
    const html = await fetchText(`https://movie.douban.com/top250?start=${start}`, 'https://movie.douban.com/');
    top.push(...parseTop250(html));
    await sleep(250);
  }
  if (top.length < 200) throw new Error(`Top250 parse incomplete: ${top.length}`);

  await mkdir(POSTER_DIR, { recursive: true });
  for (const item of [...weekly.items, ...hot.items, ...top]) {
    await cachePoster(item);
    await sleep(120);
  }

  const classics = [];
  for (const [libraryId, fallback] of Object.entries(CLASSICS)) {
    const item = { libraryId, score: fallback.score, scoreCount: fallback.count, url: `https://movie.douban.com/subject/${fallback.id}/` };
    try {
      const detail = await fetchJson(`https://m.douban.com/rexxar/api/v2/movie/${fallback.id}`);
      item.score = Number(detail.rating?.value) || fallback.score;
      item.scoreCount = Number(detail.rating?.count) || fallback.count;
      await sleep(250);
    } catch (error) {
      console.warn(`classic detail failed: ${libraryId} (${error.message})`);
    }
    classics.push(item);
  }
  classics.sort((a, b) => b.score - a.score || b.scoreCount - a.scoreCount);

  const now = new Date();
  const today = localDate(now);
  const weeklyLabel = dateLabel(weekly.updatedAt);
  const hotLabel = dateLabel(hot.updatedAt);
  const checked = checkedLabel(now);
  const [, month, day] = today.split('-').map(Number);
  const snapshot = { zh: `${month}月${day}日抓取`, en: `Snapshotted ${month}/${day}` };
  const data = {
    generatedAt: now.toISOString(),
    sources: {
      week: {
        name: { zh: '豆瓣一周口碑电影榜', en: 'Douban Weekly' },
        url: 'https://movie.douban.com/subject_collection/movie_weekly_best/',
        updatedAt: weekly.updatedAt,
        updatedLabel: weeklyLabel,
      },
      month: {
        name: { zh: '豆瓣实时热门', en: 'Douban Real-time Hot' },
        url: 'https://movie.douban.com/subject_collection/subject_real_time_hotest/',
        updatedAt: hot.updatedAt,
        updatedLabel: hotLabel,
      },
      classics: {
        name: { zh: '豆瓣评分', en: 'Douban Ratings' },
        url: 'https://movie.douban.com/',
        updatedAt: today,
        updatedLabel: checked,
      },
      all: {
        name: { zh: '豆瓣电影 Top 250', en: 'Douban Top 250' },
        url: 'https://movie.douban.com/top250',
        updatedAt: today,
        updatedLabel: snapshot,
      },
    },
    week: weekly.items,
    month: hot.items,
    classics,
    all: top,
  };

  await writeFileAtomic(OUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`wrote ${OUT}: week ${data.week.length}, month ${data.month.length}, classics ${data.classics.length}, all ${data.all.length}`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
