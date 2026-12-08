import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.join(__dirname, '..', '..', '..', '..');

function source(relative: string): string {
  return readFileSync(path.join(root, relative), 'utf-8');
}

const aiFiles = [
  'src/lib/pathfinder/editorial.ts',
  'src/lib/pathfinder/translate.ts',
  'src/lib/daily/english-generator.ts',
  'src/lib/ielts/generator.ts',
  'src/app/api/admin/pathfinder/notes/route.ts',
  'src/app/api/admin/ielts/route.ts',
  'src/app/api/admin/daily/route.ts',
  'src/app/api/cron/pathfinder-notes/route.ts',
  'src/app/api/cron/daily/route.ts',
];

describe('全站 AI 生成默认不读取站长 Key', () => {
  it.each(aiFiles)('%s 不读取 DEEPSEEK_API_KEY', (file) => {
    expect(source(file)).not.toContain('process.env.DEEPSEEK_API_KEY');
  });

  it('只有两个内部定时任务例外，且各自只由 site-ai 读取站点 Key', () => {
    const daily = source('src/lib/daily/site-ai.ts');
    expect(daily).toContain('DAILY_ENGLISH_API_KEY');
    expect(daily).toContain('DEEPSEEK_API_KEY');
    expect(daily).toContain('process.env');
    expect(source('src/app/api/cron/daily/route.ts')).toContain('dailyEnglishSiteAiConfig');

    const translation = source('src/lib/pathfinder/site-ai.ts');
    expect(translation).toContain('PATHFINDER_TRANSLATE_API_KEY');
    expect(translation).toContain('DEEPSEEK_API_KEY');
    expect(translation).toContain('process.env');
    expect(source('src/lib/pathfinder/ingestion/sync.ts')).toContain('pathfinderTranslationSiteAiConfig');
  });

  it('后台生成接口都要求请求级 ai 配置', () => {
    for (const file of [
      'src/app/api/admin/pathfinder/notes/route.ts',
      'src/app/api/admin/ielts/route.ts',
      'src/app/api/admin/daily/route.ts',
    ]) {
      expect(source(file)).toContain('WordLookupAiConfigSchema');
    }
  });

  it('解读 cron 没有配置时跳过，不再回退站点 Key', () => {
    const route = source('src/app/api/cron/pathfinder-notes/route.ts');
    expect(route).toContain("skipped: 'config_required'");
    expect(route).not.toContain('isEditorialEnabled');
  });
});
