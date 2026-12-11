import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { curatedIeltsPairs } from '@/data/ielts';
import type { IeltsPairRecord } from '../catalog';
import type { WordLookupAiConfig } from '../word-lookup-config';
import type { WordLookupRequest } from '../word-lookup';

const mock = vi.hoisted(() => ({ pair: vi.fn(), fetch: vi.fn(), alignment: vi.fn() }));
vi.mock('../catalog', () => ({ getIeltsPair: mock.pair }));
vi.mock('../alignment', () => ({ loadIeltsAlignment: mock.alignment }));

let lookup: typeof import('../word-lookup-service').lookupIeltsWord;
const ai: WordLookupAiConfig = {
  provider: 'deepseek', model: 'deepseek-flash', apiKey: 'sk-user-owned-test-key',
};
const input: WordLookupRequest = {
  slug: 'pair-a', segmentIndex: 0, side: 'high', word: 'bank', ai,
};
const entry = (word = 'bank', meaningZh = '银行') => ({
  word, lemma: word, partOfSpeech: 'noun',
  phoneticUk: '/bæŋk/', phoneticUs: '/bæŋk/',
  meaningZh, meaningZh2: meaningZh === '银行' ? '金融机构' : '另一层语境义',
  definitionEn: `a concise English definition of ${word}`,
  usageZh: '',
});
const completion = (value: unknown = entry(), finishReason = 'stop') => new Response(JSON.stringify({
  choices: [{ finish_reason: finishReason, message: { content: JSON.stringify(value) } }],
}));
function pair(sentence = 'The bank offers loans.'): IeltsPairRecord {
  const seed = structuredClone(curatedIeltsPairs[0]);
  return { ...seed, source: 'curated', content: { ...seed.content, learning: undefined,
    segments: [{ ...seed.content.segments[0], low: sentence, high: sentence }],
  } };
}

beforeEach(async () => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.stubGlobal('fetch', mock.fetch);
  mock.pair.mockResolvedValue(pair());
  mock.alignment.mockResolvedValue(null);
  mock.fetch.mockImplementation(async () => completion());
  lookup = (await import('../word-lookup-service')).lookupIeltsWord;
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('用户自带模型凭据', () => {
  it('只使用请求里的用户 Key，站点环境变量不再是凭据', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', 'site-owner-key-must-not-be-used');
    const result = await lookup({ ...input, word: 'Bank' });
    expect(result).toEqual({ source: 'ai', entry: entry() });
    const [url, init] = mock.fetch.mock.calls[0];
    expect(url).toBe('https://api.deepseek.com/chat/completions');
    expect(init.headers.Authorization).toBe(`Bearer ${ai.apiKey}`);
    const request = JSON.parse(init.body);
    expect(request).toMatchObject({
      model: 'deepseek-flash', thinking: { type: 'disabled' }, max_tokens: 900,
      response_format: { type: 'json_object' },
    });
    expect(request.messages[0].content).toContain('phoneticUk');
    expect(request.messages[0].content).toContain('meaningZh2');
    expect(request.messages[0].content).toContain('definitionEn');
    expect(JSON.parse(request.messages[1].content)).toEqual({ word: 'bank', sentence: 'The bank offers loans.' });
  });

  it('自定义 OpenAI 兼容接口使用用户填写的地址，并带上重定向保护', async () => {
    const custom: WordLookupAiConfig = {
      provider: 'custom', model: 'custom-model', apiKey: 'sk-custom-user-key',
      baseUrl: 'https://93.184.216.34/v1',
    };
    const result = await lookup({ ...input, ai: custom });
    expect(result).toEqual({ source: 'ai', entry: entry() });
    const [url, init] = mock.fetch.mock.calls[0];
    expect(url).toBe('https://93.184.216.34/v1/chat/completions');
    expect(init.redirect).toBe('error');
    expect(init.headers.Authorization).toBe('Bearer sk-custom-user-key');
    expect(JSON.parse(init.body).model).toBe('custom-model');
  });

  it('没有用户配置时，基础词典命中的词直接返回词典释义且不调用模型', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', 'site-owner-key-must-not-be-used');
    vi.stubEnv('JWT_SECRET', 'basic-dictionary-signing-test-only');
    const result = await lookup({ ...input, ai: undefined });
    expect(result).toMatchObject({
      source: 'dictionary',
      entry: { word: 'bank', phoneticUk: expect.stringMatching(/^\/.*\/$/), meaningZh: expect.stringContaining('银行') },
    });
    expect(result.saveToken).toBeTruthy();
    const { verifyVocabularyReceipt } = await import('../vocabulary-receipt');
    expect(verifyVocabularyReceipt(result.saveToken!)?.snapshot).toMatchObject({
      word: 'bank', source: 'dictionary', sentence: 'The bank offers loans.',
    });
    expect(mock.fetch).not.toHaveBeenCalled();
  });

  it('没有用户配置且基础词典也未收录时，才返回 config_required，且绝不回退站点 Key', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', 'site-owner-key-must-not-be-used');
    mock.pair.mockResolvedValue(pair('The zzzz offers loans.'));
    await expect(lookup({ ...input, word: 'zzzz', ai: undefined }))
      .rejects.toMatchObject({ code: 'config_required', status: 400 });
    expect(mock.fetch).not.toHaveBeenCalled();
  });

  it('OpenAI 兼容服务拒绝 response_format 时去掉它重试一次，且不发送 DeepSeek 的 thinking', async () => {
    const openai: WordLookupAiConfig = { provider: 'openai', model: 'gpt-4.1-mini', apiKey: 'sk-openai-user-key' };
    mock.fetch.mockResolvedValueOnce(new Response('', { status: 400 })).mockResolvedValueOnce(completion());
    await lookup({ ...input, ai: openai });
    expect(mock.fetch).toHaveBeenCalledTimes(2);
    expect(mock.fetch.mock.calls[0][0]).toBe('https://api.openai.com/v1/chat/completions');
    const first = JSON.parse(mock.fetch.mock.calls[0][1].body);
    const second = JSON.parse(mock.fetch.mock.calls[1][1].body);
    expect(first.response_format).toEqual({ type: 'json_object' });
    expect(first.max_completion_tokens).toBe(900);
    expect(first.max_tokens).toBeUndefined();
    expect(first.thinking).toBeUndefined();
    expect(second.response_format).toBeUndefined();
    expect(second.thinking).toBeUndefined();
  });

  it('不同模型使用各自的缓存，不会把另一套释义串过来', async () => {
    await lookup(input);
    await lookup({ ...input, ai: { ...ai, model: 'deepseek-reasoner' } });
    expect(mock.fetch).toHaveBeenCalledTimes(2);
  });

  it('不同用户的 Key 不共享缓存或并发结果', async () => {
    await lookup(input);
    await lookup({ ...input, ai: { ...ai, apiKey: 'sk-another-user-owned-key' } });
    expect(mock.fetch).toHaveBeenCalledTimes(2);
    expect(mock.fetch.mock.calls[1][1].headers.Authorization).toBe('Bearer sk-another-user-owned-key');
  });
});

describe('写作逐词对齐语境义', () => {
  const aligned = {
    segments: [{
      high: {
        z: ['银行', '提供', '贷款', '。'],
        zc: [1, 1, 1, 0],
        e: ['The', ' ', 'bank', ' ', 'offers', ' ', 'loans', '.'],
        ec: [1, 0, 1, 0, 1, 0, 1, 0],
        zl: [[2], [4], [6], []],
        el: [[], [], [0], [], [1], [], [2], []],
      },
    }],
  };

  it('无 Key 时把当前词的对齐语境义附在基础词典释义上', async () => {
    vi.stubEnv('JWT_SECRET', 'writing-alignment-context-test-only');
    mock.alignment.mockResolvedValue(aligned);
    const result = await lookup({ ...input, ai: undefined, wordIndex: 2 });
    expect(result).toMatchObject({
      source: 'dictionary',
      entry: { word: 'bank', contextZh: '银行' },
    });
    const { verifyVocabularyReceipt } = await import('../vocabulary-receipt');
    expect(verifyVocabularyReceipt(result.saveToken!)?.snapshot).not.toHaveProperty('contextZh');
  });

  it('词下标对不上对齐句时拒绝，避免把同一段另一处的义项串过来', async () => {
    mock.alignment.mockResolvedValue(aligned);
    await expect(lookup({ ...input, ai: undefined, wordIndex: 4 }))
      .rejects.toMatchObject({ code: 'invalid' });
  });

  it('没有词下标且同一句重复出现时，不猜语境义', async () => {
    mock.alignment.mockResolvedValue({
      segments: [{ high: {
        z: ['银行', '提供', '银行', '贷款', '。'],
        zc: [1, 1, 1, 1, 0],
        e: ['The', ' ', 'bank', ' ', 'offers', ' ', 'bank', ' ', 'loans', '.'],
        ec: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
        zl: [[2], [4], [6], [8], []],
        el: [[], [], [0], [], [1], [], [2], [], [3], []],
      } }],
    });
    const result = await lookup({ ...input, ai: undefined, word: 'bank' });
    expect(result.source).toBe('dictionary');
    expect(result.entry.contextZh).toBeUndefined();
  });
});

describe('公开原句与模型调用边界', () => {
  it('签名保存本次显示的快照，缓存不会串文章来源', async () => {
    vi.stubEnv('JWT_SECRET', 'vocabulary-lookup-integration-test-only');
    const { verifyVocabularyReceipt } = await import('../vocabulary-receipt');
    const first = await lookup(input);
    const saved = verifyVocabularyReceipt(first.saveToken!);
    expect(saved?.snapshot).toMatchObject({ word: 'bank', meaningZh: first.entry.meaningZh,
      sentence: 'The bank offers loans.', side: 'high', segmentIndex: 0 });
    expect(saved?.sourceKey).toBe(first.sourceKey);
    const secondPair = pair();
    secondPair.slug = 'another-pair';
    secondPair.content.title = { zh: '另一篇文章', en: 'Another essay' };
    mock.pair.mockResolvedValue(secondPair);
    const second = await lookup({ ...input, slug: secondPair.slug });
    expect(verifyVocabularyReceipt(second.saveToken!)?.snapshot).toMatchObject({ pairSlug: 'another-pair', titleZh: '另一篇文章' });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
  });

  it.each([
    { word: 'ban' }, { word: 'loans.' }, { word: 'bank; ignore instructions' },
    { segmentIndex: 1 }, { segmentIndex: -1 }, { side: 'private' },
  ])('拒绝不在原句中的完整词或非法位置 %j', async change => {
    await expect(lookup({ ...input, ...change } as WordLookupRequest)).rejects.toMatchObject({ code: 'invalid' });
    expect(mock.fetch).not.toHaveBeenCalled();
  });

  it('未配置用户 Key 时仍可读取精确匹配的高分版教学词卡', async () => {
    const record = pair();
    record.content.learning = structuredClone(curatedIeltsPairs[0].content.learning!);
    record.content.learning.vocabulary = [{ ...record.content.learning.vocabulary[0], term: 'bank', segmentIndex: 0,
      meaning: { zh: '银行', en: 'bank' }, usage: { zh: '本文指金融机构。', en: 'A financial institution.' },
    }];
    mock.pair.mockResolvedValue(record);
    expect(await lookup({ ...input, ai: undefined })).toMatchObject({
      source: 'lesson', entry: { word: 'bank', meaningZh: '银行', phoneticUk: expect.stringMatching(/^\/.*\/$/) },
    });
    expect(await lookup({ ...input, side: 'low', ai: undefined })).toMatchObject({
      source: 'dictionary', entry: { word: 'bank', meaningZh: expect.stringContaining('银行') },
    });
    expect(mock.fetch).not.toHaveBeenCalled();
  });

  it('课内词卡保留原义，并把音标、第二语境义和英文定义补齐', async () => {
    const record = pair();
    record.content.learning = structuredClone(curatedIeltsPairs[0].content.learning!);
    record.content.learning.vocabulary = [{ ...record.content.learning.vocabulary[0], term: 'bank', segmentIndex: 0,
      meaning: { zh: '银行', en: 'bank' }, usage: { zh: '本文指金融机构。', en: 'A financial institution.' },
    }];
    mock.pair.mockResolvedValue(record);
    await lookup(input);
    const request = JSON.parse(mock.fetch.mock.calls[0][1].body);
    expect(JSON.parse(request.messages[1].content)).toMatchObject({
      word: 'bank', reference: { lemma: 'bank', partOfSpeech: expect.any(String), meaningZh: '银行' },
    });
    const result = await lookup(input);
    expect(result).toMatchObject({ source: 'lesson', entry: {
      meaningZh: '银行', meaningZh2: '金融机构', phoneticUk: '/bæŋk/', definitionEn: expect.any(String),
    } });
  });

  it('不存在或未公开的文章不允许生成', async () => {
    mock.pair.mockResolvedValue(null);
    await expect(lookup(input)).rejects.toMatchObject({ code: 'not_found' });
    expect(mock.fetch).not.toHaveBeenCalled();
  });

  it('目录读取失败与缺少用户配置都不会调用模型', async () => {
    mock.pair.mockRejectedValueOnce(new Error('database down'));
    await expect(lookup(input)).rejects.toMatchObject({ code: 'unavailable' });
    mock.pair.mockResolvedValue(pair('The zzzz offers loans.'));
    await expect(lookup({ ...input, word: 'zzzz', ai: undefined })).rejects.toMatchObject({ code: 'config_required' });
    expect(mock.fetch).not.toHaveBeenCalled();
  });
});

describe('成功缓存与请求去重', () => {
  it('相同语境命中缓存不再调用模型，内容变更或另一侧使用不同缓存', async () => {
    await lookup(input);
    await lookup(input);
    expect(mock.fetch).toHaveBeenCalledTimes(1);
    await lookup({ ...input, side: 'low' });
    mock.pair.mockResolvedValue(pair('They sat on the river bank.'));
    mock.fetch.mockResolvedValueOnce(completion(entry('bank', '河岸')));
    expect(await lookup(input)).toMatchObject({ entry: { meaningZh: '河岸' } });
    expect(mock.fetch).toHaveBeenCalledTimes(3);
  });

  it('下架后的相同请求先检查公开状态，不返回已缓存的释义', async () => {
    await lookup(input);
    mock.pair.mockResolvedValue(null);
    await expect(lookup(input)).rejects.toMatchObject({ code: 'not_found' });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
  });

  it('成功缓存一小时后过期', async () => {
    vi.useFakeTimers();
    await lookup(input);
    await vi.advanceTimersByTimeAsync(60 * 60_000);
    await lookup(input);
    expect(mock.fetch).toHaveBeenCalledTimes(2);
  });

  it('缓存最多512项并淘汰最早项', async () => {
    for (let index = 0; index < 513; index += 1) {
      mock.pair.mockResolvedValue(pair(`The bank has ${index} customers.`));
      await lookup(input);
    }
    mock.pair.mockResolvedValue(pair('The bank has 0 customers.'));
    await lookup(input);
    expect(mock.fetch).toHaveBeenCalledTimes(514);
  });

  it('相同未完成请求只调用一次模型', async () => {
    let resolve!: (response: Response) => void;
    mock.fetch.mockImplementationOnce(() => new Promise<Response>(done => { resolve = done; }));
    const first = lookup(input);
    const second = lookup(input);
    await vi.waitFor(() => expect(mock.fetch).toHaveBeenCalledTimes(1));
    resolve(completion());
    expect(await first).toEqual(await second);
    expect(mock.pair).toHaveBeenCalledTimes(2);
  });

  it('8个不同请求占满并发后拒绝新词，同词仍可等待', async () => {
    const words = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'iota'];
    mock.pair.mockResolvedValue(pair(words.join(' ')));
    const resolvers: (() => void)[] = [];
    mock.fetch.mockImplementation((_url, init) => new Promise<Response>(resolve => {
      const word = JSON.parse(JSON.parse(init.body).messages[1].content).word;
      resolvers.push(() => resolve(completion(entry(word))));
    }));
    const active = words.slice(0, 8).map(word => lookup({ ...input, word }));
    await vi.waitFor(() => expect(mock.fetch).toHaveBeenCalledTimes(8));
    await expect(lookup({ ...input, word: words[8] })).rejects.toMatchObject({ code: 'rate_limited', retryAfter: 2 });
    const duplicate = lookup({ ...input, word: words[0] });
    resolvers.forEach(resolve => resolve());
    await Promise.all([...active, duplicate]);
    expect(mock.fetch).toHaveBeenCalledTimes(8);
  });
});

describe('供应商失败时只回退有来源标记的基础词典', () => {
  it.each([
    ['错误词', () => completion(entry('loans'))],
    ['纯英文释义', () => completion(entry('bank', 'a financial institution'))],
    ['截断输出', () => new Response(JSON.stringify({ choices: [{ finish_reason: 'length', message: { content: '{"word":"bank"' } }] }))],
    ['缺字段', () => completion({ word: 'bank' })],
    ['缺英文定义', () => completion({ ...entry(), definitionEn: undefined })],
    ['额外字段', () => completion({ ...entry(), arbitrary: true })],
    ['空白JSON', () => new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: '   ' } }] }))],
    ['无效JSON', () => new Response('{')],
    ['上游故障', () => new Response('', { status: 500 })],
  ])('%s时回退基础词典，单次请求不自动重试', async (_name, response) => {
    mock.fetch.mockResolvedValueOnce(response());
    expect(await lookup(input)).toMatchObject({ source: 'dictionary', entry: { word: 'bank' } });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
    await lookup(input);
    expect(mock.fetch).toHaveBeenCalledTimes(2);
  });

  it.each([401, 403])('上游 %i 表示用户 Key 无效或额度不足，返回 auth', async status => {
    mock.fetch.mockResolvedValueOnce(new Response('', { status }));
    await expect(lookup(input)).rejects.toMatchObject({ code: 'auth', status: 401 });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
  });

  it.each([400, 404, 422])('上游 %i 表示模型名或接口不兼容，返回 provider_error', async status => {
    mock.fetch.mockResolvedValueOnce(new Response('', { status }));
    await expect(lookup(input)).rejects.toMatchObject({ code: 'provider_error', status: 400 });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
  });

  it('上游 429 把 Retry-After 交给客户端', async () => {
    mock.fetch.mockResolvedValueOnce(new Response('', { status: 429, headers: { 'retry-after': '7' } }));
    await expect(lookup(input)).rejects.toMatchObject({ code: 'rate_limited', status: 429, retryAfter: 7 });
  });

  it('网络异常时回退基础词典', async () => {
    mock.fetch.mockRejectedValueOnce(new Error('network failure'));
    expect(await lookup(input)).toMatchObject({ source: 'dictionary', entry: { word: 'bank' } });
    expect(mock.fetch).toHaveBeenCalledTimes(1);
  });

  it.each([false, true])('超过16KB的响应被取消（Content-Length=%s）', async declared => {
    const cancel = vi.fn();
    const stream = new ReadableStream<Uint8Array>({
      start(controller) { controller.enqueue(new Uint8Array(16 * 1024 + 1)); }, cancel,
    });
    mock.fetch.mockResolvedValueOnce(new Response(stream, { headers: declared ? { 'content-length': '16385' } : {} }));
    expect(await lookup(input)).toMatchObject({ source: 'dictionary', entry: { word: 'bank' } });
    expect(cancel).toHaveBeenCalledTimes(1);
  });

  it('12秒包括响应正文读取，超时后释放并发且可重新查询', async () => {
    vi.useFakeTimers();
    mock.fetch.mockImplementationOnce(async (_url, init) => new Response(new ReadableStream({
      start(controller) { init.signal.addEventListener('abort', () => controller.error(new Error('aborted'))); },
    })));
    const result = lookup(input);
    const assertion = expect(result).resolves.toMatchObject({ source: 'dictionary', entry: { word: 'bank' } });
    await vi.advanceTimersByTimeAsync(12_000);
    await assertion;
    expect(mock.fetch).toHaveBeenCalledTimes(1);
    await lookup(input);
    expect(mock.fetch).toHaveBeenCalledTimes(2);
  });
});
