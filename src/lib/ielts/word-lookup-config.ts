import { z } from 'zod';

/**
 * 查词与后台生成的模型由用户自带 API Key（BYOK）。
 *
 * 内置服务商的 base URL 固定在服务端映射表里；列表之外的服务商走
 * `custom`，由用户填写 OpenAI 兼容的 HTTPS 接口地址。自定义地址仍会
 * 经过服务端校验，拒绝内网、本机与云元数据地址，不能把它当成 SSRF 跳板。
 */
export const WORD_LOOKUP_PROVIDERS = {
  deepseek: { baseUrl: 'https://api.deepseek.com', defaultModel: 'deepseek-flash' },
  openai: { baseUrl: 'https://api.openai.com/v1', defaultModel: 'gpt-4.1-mini' },
  moonshot: { baseUrl: 'https://api.moonshot.cn/v1', defaultModel: 'moonshot-v1-8k' },
  zhipu: { baseUrl: 'https://open.bigmodel.cn/api/paas/v4', defaultModel: 'glm-4-flash' },
  siliconflow: { baseUrl: 'https://api.siliconflow.cn/v1', defaultModel: 'Qwen/Qwen2.5-7B-Instruct' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', defaultModel: 'openai/gpt-4.1-mini' },
} as const;

export const WORD_LOOKUP_CUSTOM_PROVIDER = 'custom' as const;

export const WordLookupProviderSchema = z.enum([
  'deepseek', 'openai', 'moonshot', 'zhipu', 'siliconflow', 'openrouter',
  WORD_LOOKUP_CUSTOM_PROVIDER,
]);
export type WordLookupProvider = z.infer<typeof WordLookupProviderSchema>;

const BASE_URL_MAX = 300;
const ENDPOINT_SUFFIX = '/chat/completions';

export type CustomBaseUrlResult =
  | { ok: true; url: string }
  | { ok: false; reason: 'invalid' | 'protocol' | 'credentials' | 'host' };

function ipv4Parts(value: string): number[] | null {
  const parts = value.split('.');
  if (parts.length !== 4) return null;
  const numbers = parts.map(part => (/^\d{1,3}$/.test(part) ? Number(part) : NaN));
  return numbers.every(part => Number.isInteger(part) && part >= 0 && part <= 255) ? numbers : null;
}

function isPrivateIpv4(parts: number[]): boolean {
  const [a, b, c] = parts;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 192 && b === 0 && c === 0) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a === 198 && b === 51 && c === 100) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  return false;
}

function isPrivateIpv6(value: string): boolean {
  if (value === '::' || value === '::1') return true;
  // IPv4 映射地址可能绕过 IPv4 判断，统一按不可用处理。
  if (value.startsWith('::ffff:')) return true;
  if (value.startsWith('fc') || value.startsWith('fd')) return true;
  if (/^fe[89ab]/.test(value)) return true;
  if (value.startsWith('ff')) return true;
  if (value.startsWith('2001:db8')) return true;
  return false;
}

/** DNS 返回的地址与 URL 里的 IP 字面量共用这套判断；非 IP 一律视为不安全。 */
export function isPrivateIpAddress(address: string): boolean {
  const value = address.trim().replace(/^\[|\]$/g, '').toLowerCase();
  const v4 = ipv4Parts(value);
  if (v4) return isPrivateIpv4(v4);
  if (value.includes(':')) return isPrivateIpv6(value);
  return true;
}

function isIpLiteral(host: string): boolean {
  return ipv4Parts(host) !== null || host.includes(':');
}

const BLOCKED_HOSTS = new Set([
  'localhost', 'localhost.localdomain', 'metadata.google.internal',
  'metadata', 'instance-data', 'kubernetes.default.svc',
]);
const BLOCKED_HOST_SUFFIXES = [
  '.localhost', '.local', '.internal', '.home.arpa', '.lan', '.svc', '.cluster.local',
];

/**
 * 自定义接口地址只接受公网 HTTPS：
 * - 不接受 http、账号密码、query/hash；
 * - 不接受内网/回环/链路本地/组播/文档网段的 IP；
 * - 不接受 localhost、.local、.internal 等内部域名；
 * - 只填到 /v1，若用户粘贴了 /chat/completions 会自动去掉。
 *
 * 域名解析后的地址还要在服务端请求前再查一次（见 endpoint-guard），
 * 这里只做不依赖网络的字面量校验。
 */
export function normalizeCustomBaseUrl(input: string): CustomBaseUrlResult {
  const raw = input.trim();
  if (!raw || raw.length > BASE_URL_MAX) return { ok: false, reason: 'invalid' };

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return { ok: false, reason: 'invalid' };
  }
  if (url.protocol !== 'https:') return { ok: false, reason: 'protocol' };
  if (url.username || url.password) return { ok: false, reason: 'credentials' };
  if (url.search || url.hash) return { ok: false, reason: 'invalid' };
  if (url.port === '0') return { ok: false, reason: 'invalid' };

  const host = url.hostname.toLowerCase().replace(/\.$/, '').replace(/^\[|\]$/g, '');
  if (!host) return { ok: false, reason: 'host' };
  if (BLOCKED_HOSTS.has(host)) return { ok: false, reason: 'host' };
  if (BLOCKED_HOST_SUFFIXES.some(suffix => host.endsWith(suffix))) return { ok: false, reason: 'host' };
  if (isIpLiteral(host)) {
    if (isPrivateIpAddress(host)) return { ok: false, reason: 'host' };
  } else if (!host.includes('.')) {
    // 单标签域名只可能来自内部 DNS，公网服务商都有可解析的域名。
    return { ok: false, reason: 'host' };
  }

  let pathname = url.pathname.replace(/\/+$/, '');
  if (pathname.endsWith(ENDPOINT_SUFFIX)) {
    pathname = pathname.slice(0, -ENDPOINT_SUFFIX.length).replace(/\/+$/, '');
  }
  url.pathname = pathname || '/';
  url.search = '';
  url.hash = '';
  return { ok: true, url: url.toString().replace(/\/$/, '') };
}

export const WordLookupAiConfigSchema = z.object({
  provider: WordLookupProviderSchema,
  model: z.string().trim().min(1).max(120).regex(/^[A-Za-z0-9._:/@+-]+$/),
  apiKey: z.string().trim().min(8).max(300).regex(/^\S+$/),
  baseUrl: z.string().trim().min(1).max(BASE_URL_MAX).optional(),
}).strict().superRefine((value, context) => {
  if (value.provider === WORD_LOOKUP_CUSTOM_PROVIDER) {
    if (!value.baseUrl) {
      context.addIssue({ code: 'custom', path: ['baseUrl'], message: '自定义服务商需要填写接口地址' });
      return;
    }
    const normalized = normalizeCustomBaseUrl(value.baseUrl);
    if (!normalized.ok) {
      context.addIssue({ code: 'custom', path: ['baseUrl'], message: '自定义接口地址必须是公网 HTTPS 地址' });
    }
  } else if (value.baseUrl !== undefined) {
    context.addIssue({ code: 'custom', path: ['baseUrl'], message: '内置服务商不能自定义接口地址' });
  }
});
export type WordLookupAiConfig = z.infer<typeof WordLookupAiConfigSchema>;

export const WORD_LOOKUP_CONFIG_STORAGE_KEY = 'meteor.word-lookup.ai.v1';

export function wordLookupBaseUrl(provider: WordLookupProvider, baseUrl?: string): string {
  if (provider === WORD_LOOKUP_CUSTOM_PROVIDER) {
    const normalized = normalizeCustomBaseUrl(baseUrl ?? '');
    if (!normalized.ok) throw new Error('Invalid custom base URL');
    return normalized.url;
  }
  return WORD_LOOKUP_PROVIDERS[provider].baseUrl;
}

export function wordLookupDefaultModel(provider: WordLookupProvider): string {
  if (provider === WORD_LOOKUP_CUSTOM_PROVIDER) return '';
  return WORD_LOOKUP_PROVIDERS[provider].defaultModel;
}
