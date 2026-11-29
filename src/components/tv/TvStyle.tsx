/* eslint-disable @next/next/no-css-tags -- 外链只作为读取 public CSS 失败时的兜底。 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * 把电视样式直接内联进 HTML。
 *
 * 为什么不用 <link>：这台电视的 WebView 版本未知，实测出现过整页只剩
 * 未样式化 HTML 的情况。外链样式一旦被旧内核忽略，页面就退化成白底
 * 方块；内联 <style> 不依赖额外的网络请求，也不依赖 <link> 放在 head
 * 还是 body，老内核同样能解析。
 *
 * 关键规则再单独放一份：即使读取 public 下的完整 CSS 失败，页面至少
 * 还是黑底、铺满、可滚动，不会变成一张白纸。
 */
const CRITICAL_CSS = [
  'html,body{margin:0;padding:0;width:100%;height:100%;background:#05060a;color:#f5f5f7;overflow:hidden}',
  '.tv-root{position:fixed;top:0;right:0;bottom:0;left:0;overflow-x:hidden;overflow-y:auto;background:#05060a;color:#f5f5f7;',
  'font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei","Noto Sans CJK SC","Helvetica Neue",Arial,sans-serif}',
  '.tv-root,.tv-root *{box-sizing:border-box}',
].join('');

let cachedCss: string | null = null;

function readTvCss(): string {
  if (cachedCss !== null && process.env.NODE_ENV === 'production') return cachedCss;
  try {
    cachedCss = readFileSync(path.join(process.cwd(), 'public', 'tv-lite', 'tv.css'), 'utf8');
  } catch {
    cachedCss = '';
  }
  return cachedCss;
}

export default function TvStyle() {
  const css = readTvCss();
  return (
    <>
      <style id="tv-lite-critical" dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
      {css ? (
        <style id="tv-lite-css" dangerouslySetInnerHTML={{ __html: css }} />
      ) : (
        <link rel="stylesheet" href="/tv-lite/tv.css" />
      )}
    </>
  );
}
