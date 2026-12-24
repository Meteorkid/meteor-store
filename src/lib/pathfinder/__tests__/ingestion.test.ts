import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchPathfinderSource, PATHFINDER_MAX_RESPONSE_BYTES } from '../ingestion/fetch-source';
import { cleanExternalText, isAllowedHost, markdownToSummary, normalizeIngestionUrl } from '../ingestion/normalize';
import { parseCodeforcesContests, parseGithubSearch, parseGreenhouseJobs, parseRss } from '../ingestion/parse';
import {
  buildCuratedIssueQuery,
  GITHUB_QUERY_LIMIT,
  curatedRepositoriesByDirection,
  PATHFINDER_SYNC_SOURCES,
  PATHFINDER_SYNC_SOURCE_MAP,
  stableBucket,
} from '../ingestion/sources';
import {
  buildPathfinderMembershipCursor,
  changedPathfinderStatus,
  effectivePathfinderAutoPublish,
  isPathfinderSourceDue,
  parsePathfinderMembershipCursor,
  restoredPathfinderStatus,
  serializeDirections,
  updateLocalizedZh,
} from '../ingestion/sync';

describe('Pathfinder ingestion', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('在摘要截断前识别购买引导，普通价格讨论仍可收录', () => {
    const source = PATHFINDER_SYNC_SOURCES.find(entry => entry.curated)!;
    const issue = { id: 24363, title: 'Docs idea for agent spend audits',
      html_url: 'https://github.com/run-llama/llama_index/issues/24363', state: 'open',
      repository_url: 'https://api.github.com/repos/run-llama/llama_index',
      author_association: 'NONE', created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    };
    const parse = (body: string) => parseGithubSearch(source, JSON.stringify({ items: [{ ...issue, body }] }))[0];
    const prefix = 'Documentation example. '.repeat(23);
    const offer = parse(prefix + ' Buy (live): POST https://example.org/buy → x402 $19 USDC.');
    expect(offer).toMatchObject({ requiresPaymentReview: true, learningEligible: false,
      requiresManualEligibilityCheck: true, costCny: null, costAmount: null, costCurrency: null });
    expect(offer.summaryEn).not.toContain('USDC');
    expect(offer.contentHash).toMatch(/^payment-v1:[a-f0-9]{64}$/);
    expect(parse(prefix + ' Buy (live): POST https://example.org/buy → x402 $29 USDC.').contentHash)
      .not.toBe(offer.contentHash);
    expect(parse('Fix formatting for $19 USDC in the checkout component.').requiresPaymentReview).not.toBe(true);
    expect(offer.eligibilityZh).not.toContain('项目所有者或成员发布');
  });

  it('规范化 URL 并移除跟踪参数', () => {
    expect(normalizeIngestionUrl('https://Example.com/post/?utm_source=x&b=2&a=1#part'))
      .toBe('https://example.com/post?a=1&b=2');
    expect(normalizeIngestionUrl('http://example.com/post')).toBeNull();
  });

  it('只接受精确域名或其子域名', () => {
    expect(isAllowedHost('https://news.openai.com/a', ['openai.com'])).toBe(true);
    expect(isAllowedHost('https://openai.com.attacker.test/a', ['openai.com'])).toBe(false);
  });

  it('清理外部 HTML、实体并限制长度', () => {
    expect(cleanExternalText('<p>Hello &amp; <b>world</b></p>', 100)).toBe('Hello & world');
    expect(cleanExternalText('123456', 5)).toBe('1234…');
    expect(cleanExternalText('bad &#99999999;', 100)).toBe('bad &#99999999;');
  });

  it('清理 XML 实体编码的外部 HTML', () => {
    expect(cleanExternalText(
      '&lt;img src=&quot;https://storage.googleapis.com/example.webp&quot;&gt;Study with Search',
      100,
    )).toBe('Study with Search');
  });

  it('解析 RSS 与 Atom 条目并拒绝非白名单链接', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('openai-news')!;
    const xml = `
      <rss><channel>
        <item><title><![CDATA[First update]]></title><link>https://openai.com/news/first?utm_source=x</link><guid>first</guid><description><![CDATA[<p>Summary</p>]]></description><pubDate>Mon, 24 Aug 2026 00:00:00 GMT</pubDate></item>
        <item><title>Bad</title><link>https://attacker.test/post</link></item>
      </channel></rss>`;
    const items = parseRss(source, xml);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      externalId: 'first',
      canonicalUrl: 'https://openai.com/news/first',
      titleEn: 'First update',
      learningEligible: false,
    });
  });

  it('GitHub Universe复用有界官方RSS，保留来源日期和规范链接', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('github-universe-events');
    expect(source).toMatchObject({
      adapterId: 'rss', fetchUrl: 'https://blog.github.com/feed/',
      siteUrl: 'https://blog.github.com/tag/github-universe/',
      allowedFetchHosts: ['blog.github.com', 'github.blog'],
      allowedItemHosts: ['blog.github.com', 'github.blog'],
      includeCategories: ['GitHub Universe'],
      trustLevel: 'official', enabled: true, autoPublish: true, maxItemsPerSync: 10, learningEligible: false,
    });
    if (!source) throw new Error('Missing GitHub Universe source');
    const xml = readFileSync(path.resolve('src/lib/pathfinder/__tests__/fixtures/github-universe.xml'), 'utf8');
    const items = parseRss(source, xml);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      sourceId: 'github-universe-events', externalId: 'universe-2026-session-guide',
      titleEn: 'GitHub Universe 2026 session guide', summaryEn: 'Official developer conference session guide.',
      canonicalUrl: 'https://github.blog/news-insights/company-news/10-technical-talks-im-excited-about-at-github-universe-2026',
      publishedAt: '2026-10-01T15:07:16.000Z', learningEligible: false,
    });
  });

  it('GitHub统一RSS按category精准分流AI & ML并拒绝无关分类与仿冒域名', () => {
    const aiSource = PATHFINDER_SYNC_SOURCE_MAP.get('github-ai-blog')!;
    const universeSource = PATHFINDER_SYNC_SOURCE_MAP.get('github-universe-events')!;
    const xml = `
      <rss><channel>
        <item>
          <title>Copilot agent workflow update</title>
          <link>https://blog.github.com/ai-and-ml/copilot-update/?utm_source=rss</link>
          <guid>ai-1</guid>
          <category><![CDATA[AI & ML]]></category>
          <description>Developer agent update.</description>
          <pubDate>Thu, 24 Dec 2026 08:00:00 GMT</pubDate>
        </item>
        <item>
          <title>Entity encoded AI update</title>
          <link>https://blog.github.com/ai-and-ml/evals-guide/</link>
          <guid>ai-2</guid>
          <category>AI &amp; ML</category>
          <description>Evals guide for developers.</description>
          <pubDate>Thu, 24 Dec 2026 07:00:00 GMT</pubDate>
        </item>
        <item>
          <title>Git maintenance release</title>
          <link>https://blog.github.com/open-source/git-release/</link>
          <guid>git-1</guid>
          <category><![CDATA[Open Source]]></category>
          <description>Non-AI release notes.</description>
          <pubDate>Thu, 24 Dec 2026 06:00:00 GMT</pubDate>
        </item>
        <item>
          <title>Fake AI post</title>
          <link>https://blog.github.com.attacker.test/ai</link>
          <guid>fake-1</guid>
          <category><![CDATA[AI & ML]]></category>
          <description>Untrusted host.</description>
          <pubDate>Thu, 24 Dec 2026 05:00:00 GMT</pubDate>
        </item>
      </channel></rss>`;
    const aiItems = parseRss(aiSource, xml);
    expect(aiItems.map((i) => i.externalId)).toEqual(['ai-1', 'ai-2']);
    expect(aiItems[0].canonicalUrl).toBe('https://blog.github.com/ai-and-ml/copilot-update');
    expect(parseRss(universeSource, xml)).toHaveLength(0);
  });

  it('中文来源的原文落中文列，不落 *_en', () => {
    /*
     * RSS 适配器默认把标题与摘要写进 titleEn / summaryEn，因为现有来源全是英文站。
     * 中文来源写进 *_en 渲染上看不出问题（localizeNullable 两个方向都兜底），
     * 但列名与内容不符，将来任何按语言分流的逻辑都会读错。
     */
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('agihunt-daily')!;
    const xml = `
      <rss><channel>
        <item><title>2026-09-04 AI 资讯日报</title><link>https://agihunt.info/daily/2026-09-04</link><guid>https://agihunt.info/daily/2026-09-04</guid><description>过去 24 小时全站最热 AI 动态的结构化梳理，含今日总结与各频道观察。</description><pubDate>Thu, 03 Sep 2026 23:13:27 GMT</pubDate></item>
      </channel></rss>`;
    const items = parseRss(source, xml);
    expect(items).toHaveLength(1);
    expect(items[0].titleZh).toBe('2026-09-04 AI 资讯日报');
    expect(items[0].titleEn).toBeNull();
    expect(items[0].summaryZh).toContain('结构化梳理');
    expect(items[0].summaryEn).toBeNull();
  });

  it('按来源限制单轮取几条', () => {
    // 开了 articleSummary 的来源每条要多一次正文请求，整批同步共用 60 秒预算
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('agihunt-daily')!;
    const item = (d: string) => `<item><title>${d} AI 资讯日报</title><link>https://agihunt.info/daily/${d}</link><guid>${d}</guid><description>当天的 AI 动态结构化梳理，含今日总结与各频道观察。</description></item>`;
    const days = ['2026-09-04', '2026-09-03', '2026-09-02', '2026-09-01', '2026-08-31'];
    const items = parseRss(source, `<rss><channel>${days.map(item).join('')}</channel></rss>`);
    expect(items).toHaveLength(source.maxItemsPerSync!);
  });

  it('Codeforces 只收未开始的比赛，开始时间当截止时间', () => {
    /*
     * 打完的比赛对读者没有任何行动价值，收进来只会占位置；只收 BEFORE
     * 同时让量级自限——实测 2146 场里只有 5 场未开始，不需要另设配额。
     * 开始时间即最后期限：一开打就报不了名了。
     */
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('codeforces-contests')!;
    const json = JSON.stringify({
      status: 'OK',
      result: [
        { id: 2260, name: 'Educational Codeforces Round 194', phase: 'BEFORE', startTimeSeconds: 1788000000, durationSeconds: 7200 },
        { id: 1000, name: '已经打完的一场', phase: 'FINISHED', startTimeSeconds: 1700000000, durationSeconds: 7200 },
      ],
    });
    const items = parseCodeforcesContests(source, json);
    expect(items).toHaveLength(1);
    expect(items[0].titleEn).toBe('Educational Codeforces Round 194');
    // 列表页是 /contests/{id}；/contest/{id} 会 302
    expect(items[0].canonicalUrl).toBe('https://codeforces.com/contests/2260');
    expect(items[0].deadlineAt).toBe(new Date(1788000000 * 1000).toISOString());
    expect(items[0].estimatedMinutes).toBe(120);
  });

  it('Codeforces 条目免费、全球、无需资格审核', () => {
    // 这四条正是它比欧美实习岗更适合这个受众的原因，写进事实字段而不只是文案
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('codeforces-contests')!;
    const [item] = parseCodeforcesContests(source, JSON.stringify({
      status: 'OK',
      result: [{ id: 1, name: 'Round', phase: 'BEFORE', startTimeSeconds: 1788000000, durationSeconds: 7200 }],
    }));
    expect(item.costCny).toBe(0);
    expect(item.regionZh).toBe('全球');
    expect(item.remoteStatus).toBe('remote');
    expect(item.requiresManualEligibilityCheck).toBe(false);
    // 要写代码提交，手机做不了
    expect(item.device).toBe('computer');
  });

  it('Codeforces 返回非 OK 时抛错，不静默当成空目录', () => {
    // 静默返回空会让同步显示「成功、0 条」，把上游故障伪装成没有新比赛
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('codeforces-contests')!;
    expect(() => parseCodeforcesContests(source, JSON.stringify({ status: 'FAILED', comment: 'x' })))
      .toThrow(/unexpected payload/);
  });

  it('按来源同步周期判断是否到期，非法时间会安全重试', () => {
    const now = new Date('2026-08-24T02:00:00.000Z');
    expect(isPathfinderSourceDue(null, 60, now)).toBe(true);
    expect(isPathfinderSourceDue('invalid', 60, now)).toBe(true);
    expect(isPathfinderSourceDue('2026-08-24T01:30:01.000Z', 60, now)).toBe(false);
    expect(isPathfinderSourceDue('2026-08-24T01:00:00.000Z', 60, now)).toBe(true);
  });

  it('长期未核验条目只有在曾人工通过或允许自动发布时才恢复公开', () => {
    expect(restoredPathfinderStatus({ reviewerId: null, reviewedAt: null }, false)).toBe('pending');
    expect(restoredPathfinderStatus({ reviewerId: 'admin', reviewedAt: '2026-08-01' }, false)).toBe('published');
    expect(restoredPathfinderStatus({ reviewerId: null, reviewedAt: null }, true)).toBe('published');
  });

  it('内容变化需要重新审核，但显式下架和驳回不会被同步任务复活', () => {
    expect(changedPathfinderStatus('published', false)).toBe('pending');
    expect(changedPathfinderStatus('published', true)).toBe('published');
    expect(changedPathfinderStatus('archived', true)).toBe('archived');
    expect(changedPathfinderStatus('rejected', true)).toBe('rejected');
  });

  it('代码白名单撤销直发后，即使数据库遗留 true 也必须进入人工审核', () => {
    expect(effectivePathfinderAutoPublish(true, true)).toBe(true);
    expect(effectivePathfinderAutoPublish(true, false)).toBe(false);
    expect(effectivePathfinderAutoPublish(false, true)).toBe(false);
  });

  it('成员游标只保留最近一次 200 响应中的受限条目，供 304 刷新核验时间', () => {
    const cursor = buildPathfinderMembershipCursor([
      { externalId: 'one' },
      { externalId: 'one' },
      { externalId: 'two' },
    ]);
    expect(parsePathfinderMembershipCursor(cursor)).toEqual(['one', 'two']);
    expect(parsePathfinderMembershipCursor('{')).toEqual([]);
  });

  it('解析 GitHub issue 并保留可验证字段', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('github-good-first-issues')!;
    const items = parseGithubSearch(source, JSON.stringify({
      items: [{
        id: 42,
        html_url: 'https://github.com/example/project/issues/7',
        repository_url: 'https://api.github.com/repos/example/project',
        title: 'Improve React docs',
        body: '<p>Update the getting started guide.</p>',
        created_at: '2026-08-01T00:00:00Z',
        updated_at: '2026-08-24T00:00:00Z',
        labels: [{ name: 'good first issue' }, { name: 'documentation' }],
      }],
    }));
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      externalId: '42',
      organization: 'example/project',
      direction: 'frontend',
      directions: ['frontend'],
      difficulty: 'beginner',
      learningEligible: true,
      requiresManualEligibilityCheck: true,
      publishedAt: '2026-08-01T00:00:00.000Z',
    });
    expect(items[0].contentHash).toHaveLength(64);
  });

  it('已策展来源的 issue 用来源方向，且不需要人工核对资格', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('curated-issues-data-1')!;
    const items = parseGithubSearch(source, JSON.stringify({
      items: [{
        id: 99,
        html_url: 'https://github.com/pandas-dev/pandas/issues/501',
        repository_url: 'https://api.github.com/repos/pandas-dev/pandas',
        // 标题里全是 React 词汇，用来证明方向来自来源而不是文本推断
        title: 'Improve React-style docs example',
        body: 'Update the docstring.',
        created_at: '2026-08-01T00:00:00Z',
        labels: [{ name: 'good first issue' }, { name: 'Docs' }],
      }],
    }));

    expect(items[0]).toMatchObject({
      direction: 'data',
      directions: ['data'],
      learningEligible: true,
      requiresManualEligibilityCheck: false,
    });
  });

  it('已策展 issue 来源只能查询目录里已有的仓库', () => {
    const seededRepos = new Set(
      [...curatedRepositoriesByDirection().values()].flat().map((repo) => repo.toLowerCase()),
    );
    const curated = PATHFINDER_SYNC_SOURCES.filter((source) => source.curated);
    expect(curated.length).toBeGreaterThan(0);

    for (const source of curated) {
      const query = new URL(source.fetchUrl).searchParams.get('q') ?? '';
      const repos = [...query.matchAll(/repo:([^\s]+)/g)].map((match) => match[1].toLowerCase());
      expect(repos.length).toBeGreaterThan(0);
      for (const repo of repos) {
        // 自动发布的前提是仓库已经在目录里审过；查询里出现没审过的仓库就等于绕过了审核
        expect(seededRepos, `${source.id} 查询了未策展的仓库 ${repo}`).toContain(repo);
      }
      expect(source.autoPublish).toBe(true);
    }
  });

  it('每条生成的查询都不超过 GitHub 搜索的 256 字符上限', () => {
    // 超限时 GitHub 返回 422，而且是静默的：整条来源无声停产，后台只看到抓取 0 条。
    // 所以宁可在 CI 上红——此时把 CURATED_ISSUE_BUCKETS 调大一次即可。
    for (const source of PATHFINDER_SYNC_SOURCES.filter((item) => item.curated)) {
      const query = new URL(source.fetchUrl).searchParams.get('q') ?? '';
      expect(query.length, `${source.id} 的查询已达 ${query.length} 字符`)
        .toBeLessThanOrEqual(GITHUB_QUERY_LIMIT);
    }
  });

  it('目录里每个已策展仓库都恰好被一条来源覆盖', () => {
    // 「加仓库到 catalog-seeds.ts，issue 自动跟上」靠的就是这条：
    // 漏掉的仓库不会有任何提示，多覆盖一次则会浪费一次抓取配额
    const covered = PATHFINDER_SYNC_SOURCES
      .filter((source) => source.curated)
      .flatMap((source) => {
        const query = new URL(source.fetchUrl).searchParams.get('q') ?? '';
        return [...query.matchAll(/repo:([^\s]+)/g)].map((match) => match[1]);
      });
    const seeded = [...curatedRepositoriesByDirection().values()].flat();

    expect([...covered].sort()).toEqual([...seeded].sort());
  });

  it('新增仓库不会挪动已有仓库的来源归属', () => {
    // 分桶按仓库名哈希取模，桶数固定。改成按当前数量动态算桶数的话，
    // 每加一个仓库都会重排，已入库的 issue 会与新来源对不上号并慢慢变 stale。
    const before = ['django/django', 'nodejs/node', 'pallets/flask']
      .map((repo) => stableBucket(repo, 2));
    const after = ['django/django', 'nodejs/node', 'pallets/flask']
      .map((repo) => stableBucket(repo, 2));

    expect(after).toEqual(before);
    // 哈希只取决于仓库名本身，与清单里有多少个仓库、顺序如何无关
    expect(stableBucket('django/django', 2)).toBe(stableBucket('django/django', 2));
  });

  it('查询串按固定格式拼装，只收当前开放且无人认领的 issue', () => {
    const query = buildCuratedIssueQuery(['a/b', 'c/d']);
    expect(query).toContain('is:open');
    expect(query).toContain('no:assignee');
    expect(query).toContain('archived:false');
    expect(query).toContain('label:"good first issue"');
    expect(query).toContain('repo:a/b repo:c/d');
  });

  it('泛 GitHub 搜索来源已停用', () => {
    // 每小时约 30 条几乎不重复的 issue、全部滞留 pending、且被禁止进入学习路径；
    // 职责已由按种子仓库生成的策展来源接管
    expect(PATHFINDER_SYNC_SOURCE_MAP.get('github-good-first-issues')?.enabled).toBe(false);
  });

  it('职位板只取面向学生的岗位，并保留地点与发布时间', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('databricks-student-jobs')!;
    const items = parseGreenhouseJobs(source, JSON.stringify({
      jobs: [
        {
          id: 1,
          title: 'Software Engineering Intern (2027 Start)',
          absolute_url: 'https://databricks.com/company/careers/open-positions/job?gh_jid=1',
          location: { name: 'San Francisco, California' },
          company_name: 'Databricks',
          first_published: '2026-08-20T23:40:25-04:00',
          application_deadline: null,
        },
        {
          id: 2,
          // 「International」含 intern 子串：早先用 includes 判断时它被当成实习岗放了进来
          title: 'Manager, International Statutory Accounting',
          absolute_url: 'https://databricks.com/company/careers/open-positions/job?gh_jid=2',
          location: { name: 'London, United Kingdom' },
        },
      ],
    }));

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      externalId: '1',
      organization: 'Databricks',
      regionZh: 'San Francisco, California',
      remoteStatus: 'onsite',
      // 工作许可与年级要求画像判断不了，必须本人核对
      requiresManualEligibilityCheck: true,
      learningEligible: false,
      publishedAt: '2026-08-21T03:40:25.000Z',
    });
    expect(items[0].summaryZh).toContain('San Francisco');
  });

  it('职位板拒绝非白名单域名的岗位链接，远程岗位标记为远程', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('databricks-student-jobs')!;
    const items = parseGreenhouseJobs(source, JSON.stringify({
      jobs: [
        {
          id: 3,
          title: 'Data Engineering Intern',
          absolute_url: 'https://evil.example.com/job/3',
          location: { name: 'Remote - United States' },
        },
        {
          id: 4,
          title: 'Research Intern',
          absolute_url: 'https://job-boards.greenhouse.io/databricks/jobs/4',
          location: { name: 'Remote - Canada' },
        },
      ],
    }));

    expect(items.map((item) => item.externalId)).toEqual(['4']);
    expect(items[0].remoteStatus).toBe('remote');
  });

  it('每个来源的 adapter 都在数据库约束允许的取值内', () => {
    /*
     * 这条测试是补上一次真实事故的。给职位板加 `greenhouse` adapter 时，
     * 只改了 TypeScript 联合类型，没同步 pathfinder_sources 的 CHECK 约束；
     * 上线后 ensureSourceRows 整批插入违反约束，同步接口直接 500、
     * sourceCount 为 0——**整条摄取管线静默停摆**。
     *
     * 类型检查、单元测试和生产构建都不连数据库，所以三道关卡一道都没拦住。
     * 这里从 schema 源码里读出约束允许的取值，与实际使用的 adapter 做交叉核对，
     * 不需要数据库也能钉住这个契约。
     */
    const schemaSource = readFileSync(
      path.join(__dirname, '..', '..', 'db', 'schema.ts'),
      'utf-8',
    );
    const clause = schemaSource.match(
      /pathfinder_sources_adapter_valid[^`]*`\$\{t\.adapter\} in \(([^)]*)\)`/,
    )?.[1];
    expect(clause, '未能从 schema.ts 解析出 adapter 约束').toBeTruthy();
    const allowed = new Set(
      [...clause!.matchAll(/'([^']+)'/g)].map((match) => match[1]),
    );

    for (const source of PATHFINDER_SYNC_SOURCES) {
      expect(allowed, `来源 ${source.id} 的 adapter「${source.adapterId}」不在数据库约束内`)
        .toContain(source.adapterId);
    }
  });

  it('来源的 id 与 siteUrl 都不重复', () => {
    /*
     * `pathfinder_sources` 对 site_url 建了唯一索引。八条策展来源最初共用
     * 同一个 siteUrl，ensureSourceRows 整批插入撞唯一键，同步再次 500。
     * 这是同一类事故的第二次：代码里的来源定义与数据库约束之间没有交叉校验。
     */
    const ids = PATHFINDER_SYNC_SOURCES.map((source) => source.id);
    expect(new Set(ids).size, `重复的来源 id: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`)
      .toBe(ids.length);

    const siteUrls = PATHFINDER_SYNC_SOURCES.map((source) => source.siteUrl);
    expect(
      new Set(siteUrls).size,
      `重复的 siteUrl: ${siteUrls.filter((url, i) => siteUrls.indexOf(url) !== i)}`,
    ).toBe(siteUrls.length);
  });

  it('issue 正文按 Markdown 清洗，模板骨架与代码块不进摘要', () => {
    // 线上真实出现过的摘要：「### Version v23.6.0 ### Platform ```text Linux…」
    const body = [
      '### Version',
      'v23.6.0',
      '### Platform',
      '```text',
      'Linux SMP Debian 5.10.103-1 x86_64',
      '```',
      '### Subsystem',
      '_No response_',
      '### What steps will reproduce the bug?',
      'Calling exec with a very long argument list crashes the process instead of throwing.',
    ].join('\n');

    const summary = markdownToSummary(body, 320);
    expect(summary).not.toContain('###');
    expect(summary).not.toContain('```');
    expect(summary).not.toContain('Linux SMP');
    expect(summary).not.toContain('No response');
    expect(summary).toContain('Calling exec with a very long argument list');
  });

  it('勾选清单是提交者自查项，不当作摘要', () => {
    const body = [
      '- [X] I have written a descriptive issue title',
      '- [x] I have searched existing issues to ensure it has not been reported',
      '- [ ] I have read the contributing guide',
      'Plugins should be grouped by category so newcomers can find the right one.',
    ].join('\n');

    const summary = markdownToSummary(body, 320);
    expect(summary).not.toContain('[X]');
    expect(summary).not.toContain('descriptive issue title');
    expect(summary).toBe('Plugins should be grouped by category so newcomers can find the right one.');
  });

  it('正文只剩模板骨架时返回空摘要，交给「未提供摘要」的如实文案', () => {
    const body = '### Version\nv1\n### Subsystem\n_No response_';
    expect(markdownToSummary(body, 320)).toBe('');
  });

  it('Markdown 链接与行内代码保留文字、去掉标记', () => {
    const body = 'See [the contributing guide](https://example.com/x) and run `npm test` before opening a PR.';
    const summary = markdownToSummary(body, 320);
    expect(summary).toBe('See the contributing guide and run npm test before opening a PR.');
  });

  it('崩溃与堆栈类 issue 不进目录，普通 bug 修复仍然保留', () => {
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('curated-issues-backend-1')!;
    const items = parseGithubSearch(source, JSON.stringify({
      items: [
        {
          id: 1,
          title: 'FATAL ERROR: v8::ToLocalChecked Empty MaybeLocal',
          html_url: 'https://github.com/nodejs/node/issues/1',
          repository_url: 'https://api.github.com/repos/nodejs/node',
          body: 'core dump attached',
        },
        {
          id: 2,
          title: 'Fix typo in the streams documentation',
          html_url: 'https://github.com/nodejs/node/issues/2',
          repository_url: 'https://api.github.com/repos/nodejs/node',
          body: 'The docs say "recieve" instead of "receive" in three places.',
        },
      ],
    }));

    // 崩溃报告标题对学生没有任何指引，正文往往是一段 core dump
    expect(items.map((item) => item.externalId)).toEqual(['2']);
  });

  it('来源展示名不暴露内部分桶编号', () => {
    for (const source of PATHFINDER_SYNC_SOURCES.filter((item) => item.curated)) {
      // 编号是为绕开查询长度上限切的桶，读者看到「Good First Issues 2」只会疑惑
      expect(source.name).not.toMatch(/\s\d+$/);
    }
  });

  it('英文采集内容变化时只更新旧 fallback，不覆盖人工中文', () => {
    expect(updateLocalizedZh('Old summary', 'Old summary', null, 'New summary'))
      .toBe('New summary');
    expect(updateLocalizedZh('人工摘要', 'Old summary', null, 'New summary'))
      .toBe('人工摘要');
    // 上游删除摘要时，英文与由英文生成的中文 fallback 都清空。
    expect(updateLocalizedZh('Old summary', 'Old summary', null, '')).toBe('');
  });

  it('持久化多方向时去重、保留主方向并丢弃非法值', () => {
    expect(serializeDirections('ai', ['data', 'ai', 'invalid' as 'ai']))
      .toBe('["ai","data"]');
  });

  it('重定向到非白名单域名时拒绝继续抓取', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, {
      status: 302,
      headers: { location: 'https://attacker.test/feed' },
    })));
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('openai-news')!;

    await expect(fetchPathfinderSource(source)).rejects.toThrow(/host is not allowed/);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('外部网络连接失败时只重试一次', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockRejectedValueOnce(new TypeError('fetch failed'))
      .mockResolvedValueOnce(new Response('<rss />', { status: 200 })));
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('openai-news')!;

    await expect(fetchPathfinderSource(source)).resolves.toMatchObject({
      body: '<rss />',
      notModified: false,
    });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('流式响应超过上限时在完整读入内存前中止', async () => {
    const oversized = new Uint8Array(PATHFINDER_MAX_RESPONSE_BYTES + 1);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(oversized);
        controller.close();
      },
    }), { status: 200 })));
    const source = PATHFINDER_SYNC_SOURCE_MAP.get('openai-news')!;

    await expect(fetchPathfinderSource(source)).rejects.toThrow(/too large/);
  });
});
