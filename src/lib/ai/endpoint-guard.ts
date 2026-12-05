import { lookup } from 'node:dns/promises';
import {
  WORD_LOOKUP_CUSTOM_PROVIDER, isPrivateIpAddress, normalizeCustomBaseUrl,
  type WordLookupAiConfig,
} from '@/lib/ielts/word-lookup-config';

/**
 * 自定义 OpenAI 兼容接口的第二道校验。
 *
 * `normalizeCustomBaseUrl` 只能看字面量；域名仍可能解析到 127.0.0.1、
 * 10.x 或云元数据地址。这里在真正发请求前解析一次，任何内网地址都拒绝。
 * 这是公开查词接口不变成 SSRF 跳板的底线；不要为了方便本地调试放开。
 */
export type EndpointCheck =
  | { ok: true; url: string }
  | { ok: false; code: 'provider_error' | 'unavailable'; message: string };

export async function checkCustomEndpoint(ai: WordLookupAiConfig): Promise<EndpointCheck> {
  if (ai.provider !== WORD_LOOKUP_CUSTOM_PROVIDER) return { ok: true, url: '' };

  const normalized = normalizeCustomBaseUrl(ai.baseUrl ?? '');
  if (!normalized.ok) {
    return { ok: false, code: 'provider_error', message: '自定义接口地址不是公网 HTTPS 地址' };
  }

  const host = new URL(normalized.url).hostname.replace(/^\[|\]$/g, '');
  // IP 字面量已经在 normalize 中检查过，这里只处理域名解析结果。
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(host) && !host.includes(':')) {
    let addresses: Array<{ address: string; family: number }>;
    try {
      addresses = await lookup(host, { all: true, verbatim: true });
    } catch {
      return { ok: false, code: 'unavailable', message: '自定义接口地址无法解析' };
    }
    if (addresses.some(entry => isPrivateIpAddress(entry.address))) {
      return { ok: false, code: 'provider_error', message: '自定义接口地址指向内网，已拒绝' };
    }
  }

  return { ok: true, url: normalized.url };
}
