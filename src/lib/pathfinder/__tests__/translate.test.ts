import { afterEach, describe, expect, it, vi } from 'vitest';
import { needsTranslation, parseTranslationResponse, translateAll, translateBatch } from '../translate';

describe('该不该翻', () => {
  it('英文要翻，中文不翻', () => {
    expect(needsTranslation('Introducing a new model')).toBe(true);
    // 来源偶尔本来就给中文，重复翻译既费钱又可能把已经通顺的原文改坏
    expect(needsTranslation('发布新模型')).toBe(false);
    expect(needsTranslation('OpenAI 发布新模型')).toBe(false);
  });

  it('空值不翻', () => {
    expect(needsTranslation('')).toBe(false);
    expect(needsTranslation(null)).toBe(false);
    expect(needsTranslation('   ')).toBe(false);
  });
});

describe('解析模型返回', () => {
  it('取出译文并按上限截断', () => {
    const parsed = parseTranslationResponse(JSON.stringify({
      items: [{ id: 'a', title: '  标题  ', summary: '摘要' }],
    }));
    expect(parsed).toEqual([{ id: 'a', titleZh: '标题', summaryZh: '摘要' }]);

    const long = parseTranslationResponse(JSON.stringify({
      items: [{ id: 'a', title: '标'.repeat(300), summary: '要'.repeat(500) }],
    }));
    expect(long[0].titleZh.length).toBe(180);
    expect(long[0].summaryZh.length).toBe(320);
  });

  it('结构不对时返回空数组，由调用方降级为英文', () => {
    // 翻译不了是「不好看」，抓取整批失败是「机会库空了」，不能让前者引发后者
    expect(parseTranslationResponse('不是 json')).toEqual([]);
    expect(parseTranslationResponse('')).toEqual([]);
    expect(parseTranslationResponse(null)).toEqual([]);
    expect(parseTranslationResponse(JSON.stringify({ items: [{ id: 'a' }] }))).toEqual([]);
    expect(parseTranslationResponse(JSON.stringify({ wrong: [] }))).toEqual([]);
  });
});

describe('用户自带模型', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it('没有配置时不发请求，直接降级为英文原文', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const result = await translateAll([{ id: 'a', titleEn: 'Title', summaryEn: 'Summary' }]);
    expect(result.size).toBe(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('使用请求里的用户 Key 和模型，不读站点环境变量', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', 'site-owner-key-must-not-be-used');
    const fetchMock = vi.fn().mockResolvedValue(Response.json({
      choices: [{ message: { content: JSON.stringify({ items: [{ id: 'a', title: '标题', summary: '摘要' }] }) } }],
    }));
    vi.stubGlobal('fetch', fetchMock);
    const ai = { provider: 'deepseek' as const, model: 'deepseek-chat', apiKey: 'sk-user-owned-key' };

    const result = await translateBatch([{ id: 'a', titleEn: 'Title', summaryEn: 'Summary' }], ai);

    expect(result.get('a')).toEqual({ id: 'a', titleZh: '标题', summaryZh: '摘要' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, request] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.deepseek.com/chat/completions');
    expect(request.headers.Authorization).toBe('Bearer sk-user-owned-key');
    expect(JSON.parse(request.body).model).toBe('deepseek-chat');
  });
});
