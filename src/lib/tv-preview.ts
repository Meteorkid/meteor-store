import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const previewItems = [
  { id: 'iron-man', zh: '钢铁侠', en: 'Iron Man', type: 'mp4' },
  { id: 'endgame', zh: '复仇者联盟4：终局之战', en: 'Avengers: Endgame', type: 'hls' },
  { id: 'feng-1', zh: '风生水起 · 第 01 集', en: 'Feng Sheng Shui Qi · Episode 01', type: 'mp4' },
  { id: 'feng-2', zh: '风生水起 · 第 02 集', en: 'Feng Sheng Shui Qi · Episode 02', type: 'mp4' },
  { id: 'feng-3', zh: '风生水起 · 第 03 集', en: 'Feng Sheng Shui Qi · Episode 03', type: 'mp4' },
] as const;

export const previewMp4Origins = [
  'https://findermp.video.qq.com',
  'https://v11-default.365yg.com',
  'https://v26-default.365yg.com',
];

const sourceOrigins = new Set([
  'https://videocut-upload-sz.oss-cn-shenzhen.aliyuncs.com',
  'http://110.42.56.152:10117',
  'https://down-cdn.dingtalk.com',
]);

const previewSourcesFile = join(process.cwd(), '.tv-preview.json');

export function loadPreviewSource(id: string): URL | null {
  const item = previewItems.find((entry) => entry.id === id);
  if (!item) return null;
  try {
    const source = JSON.parse(readFileSync(previewSourcesFile, 'utf8'))[item.id];
    if (typeof source !== 'string') return null;
    const url = new URL(source);
    if (url.username || url.password) return null;
    if (item.type === 'mp4' ? previewMp4Origins.includes(url.origin) :
      url.origin === 'https://videocut-upload-sz.oss-cn-shenzhen.aliyuncs.com') return url;
  } catch {
    return null;
  }
  return null;
}

export function isPreviewHlsUpstream(url: URL) {
  return !url.username && !url.password && sourceOrigins.has(url.origin);
}

export function parsePreviewPlaylist(text: string, url: URL) {
  const lines = text.trim().split(/\r?\n/);
  if (lines[0] !== '#EXTM3U' || !lines.includes('#EXT-X-ENDLIST')) throw new Error('Invalid playlist');
  const segments: URL[] = [];
  const playlist = lines.map((line) => {
    if (!line) return line;
    if (line.startsWith('#')) {
      if (!/^#(?:EXTM3U$|EXT-X-(?:TARGETDURATION|VERSION|MEDIA-SEQUENCE):\d+$|EXT-X-ENDLIST$|EXTINF:\d+(?:\.\d+)?,[^\r\n]*$)/.test(line)) {
        throw new Error('Unsupported playlist directive');
      }
      // 只保留时长，避免上游注释混入页面或响应。
      return line.startsWith('#EXTINF:') ? line.split(',')[0] + ',' : line;
    }
    const segment = new URL(line, url);
    if (!isPreviewHlsUpstream(segment)) throw new Error('Invalid playlist origin');
    const index = segments.push(segment) - 1;
    return '/api/tv/preview?id=endgame&segment=' + index;
  }).join('\n') + '\n';
  if (!segments.length || segments.length > 3000) throw new Error('Invalid segment count');
  return { playlist, segments };
}
