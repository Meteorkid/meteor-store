/**
 * 学习 App 外壳专用的 Service Worker：让「已经看过」的内容在断网时还能打开。
 *
 * 和站点那个 /sw.js 是两套东西：
 * - /sw.js 只做断网兜底页，刻意不缓存任何内容（浏览器里「被 SW 卡在旧版本」的坑太多）。
 * - 这个只在 Capacitor 壳里注册（AppShell 里判断 data-app-shell 之后才 register），
 *   缓存的是**用户自己看过**的页面与静态资源，网络优先、离线回退。
 *
 * ## 缓存什么、不缓存什么
 * - 页面导航（HTML）与 Next 的 RSC 负载：网络优先；断网时读缓存；连缓存都没有就给离线页。
 * - /_next/static/*：内容哈希命名，构建后就不可变，cache-first。
 * - 图片/字体/样式：cache-first，运行时按需写入。
 * - `/api/` 开头的请求一律不缓存：会话、词汇复习、学习进度都靠它，缓存住会给出假数据。
 *
 * ## 登录态
 * 缓存里是带着个人学习数据的页面。登录/登出成功时直接清空缓存，避免换账号后
 * 断网还看到上一个账号的内容。
 */

const VERSION = 'v1';
const PAGE_CACHE = `meteor-app-pages-${VERSION}`;
const ASSET_CACHE = `meteor-app-assets-${VERSION}`;
const PAGE_LIMIT = 160;
const ASSET_LIMIT = 400;
const OFFLINE_URL = '/app-offline.html';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== PAGE_CACHE && key !== ASSET_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

/** 只保留最近写入的 N 条，避免缓存无限涨（缓存键的顺序就是写入顺序）。 */
async function trim(cacheName, limit) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= limit) return;
  await Promise.all(keys.slice(0, keys.length - limit).map((key) => cache.delete(key)));
}

function cacheable(response) {
  return response && response.ok && response.type === 'basic' && !response.redirected;
}

async function put(cacheName, request, response, limit) {
  if (!cacheable(response)) return;
  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
  await trim(cacheName, limit);
}

async function networkFirst(request, cacheName, limit, fallbackUrl) {
  try {
    const response = await fetch(request);
    // 必须 await：respondWith 的 promise 一 settle，Service Worker 就可能被回收，
    // 没被 await 的 cache.put 会被直接掐断，表现为「注册成功、缓存永远是 0 条」。
    await put(cacheName, request, response, limit).catch(() => {});
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate' && fallbackUrl) {
      const offline = await caches.match(fallbackUrl);
      if (offline) return offline;
    }
    throw new Error('offline');
  }
}

async function cacheFirst(request, cacheName, limit) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  await put(cacheName, request, response, limit).catch(() => {});
  return response;
}

/** 登录/登出会换人，缓存里的页面要跟着作废。 */
function isSessionBoundary(url) {
  return url.pathname === '/api/auth/login' || url.pathname === '/api/auth/logout' || url.pathname === '/api/auth/register';
}

async function clearAll() {
  const keys = await caches.keys();
  await Promise.all(keys.map((key) => caches.delete(key)));
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) {
    if (isSessionBoundary(url)) {
      event.respondWith(fetch(request).then((response) => {
        if (response.ok) clearAll().catch(() => {});
        return response;
      }).catch((error) => { throw error; }));
    }
    return;
  }

  // Next 的客户端路由请求：地址带 _rsc，或带 RSC 头。
  const isRsc = request.headers.get('RSC') === '1' || url.searchParams.has('_rsc');
  if (request.mode === 'navigate' || isRsc) {
    event.respondWith(networkFirst(request, PAGE_CACHE, PAGE_LIMIT, OFFLINE_URL));
    return;
  }

  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(cacheFirst(request, ASSET_CACHE, ASSET_LIMIT));
    return;
  }

  if (['style', 'script', 'image', 'font'].includes(request.destination)) {
    event.respondWith(cacheFirst(request, ASSET_CACHE, ASSET_LIMIT).catch(() => fetch(request)));
  }
});
