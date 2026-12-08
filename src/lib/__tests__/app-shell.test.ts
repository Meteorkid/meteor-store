import { describe, expect, it } from 'vitest';
import { buildAppShellBootstrapScript, appTabForPath, isAppAllowedPath, stripLocale } from '../app-shell';

describe('手机壳路由判定', () => {
  it('去掉语言前缀，根路径归一为 /', () => {
    expect(stripLocale('/zh/study')).toBe('/study');
    expect(stripLocale('/en')).toBe('/');
    expect(stripLocale('/study')).toBe('/study');
    expect(stripLocale('/zh')).toBe('/');
  });

  it('雅思独立成栏，学习栏不再吞掉它', () => {
    expect(appTabForPath('/zh/study/ielts')).toBe('ielts');
    expect(appTabForPath('/zh/study/ielts/listening')).toBe('ielts');
    expect(appTabForPath('/zh/study')).toBe('study');
    expect(appTabForPath('/zh/study/vocabulary')).toBe('study');
  });

  it('发现、申请、我的各自命中', () => {
    expect(appTabForPath('/zh/pathfinder/opportunities')).toBe('discover');
    expect(appTabForPath('/zh/pathfinder/plan')).toBe('discover');
    expect(appTabForPath('/zh/masters')).toBe('apply');
    expect(appTabForPath('/zh/phd')).toBe('apply');
    expect(appTabForPath('/zh/account')).toBe('me');
    expect(appTabForPath('/zh/login?next=/study')).toBe('me');
  });

  it('壳外页面不亮任何一栏', () => {
    expect(appTabForPath('/zh/blog')).toBeNull();
    expect(appTabForPath('/zh/products/xisland')).toBeNull();
    expect(appTabForPath('/zh')).toBeNull();
  });

  it('学习区留在壳内，商店与后台交给系统浏览器', () => {
    expect(isAppAllowedPath('/zh/study/ielts/listening')).toBe(true);
    expect(isAppAllowedPath('/zh/pathfinder/plan')).toBe(true);
    expect(isAppAllowedPath('/zh/daily')).toBe(true);
    expect(isAppAllowedPath('/zh/account')).toBe(true);
    expect(isAppAllowedPath('/zh/blog')).toBe(false);
    expect(isAppAllowedPath('/zh/products/xisland')).toBe(false);
    expect(isAppAllowedPath('/zh/admin/daily')).toBe(false);
    expect(isAppAllowedPath('/')).toBe(false);
    // 前缀必须整段匹配：/study-x 不属于学习区
    expect(isAppAllowedPath('/zh/study-guide')).toBe(false);
  });
});

describe('壳模式引导脚本', () => {
  const script = buildAppShellBootstrapScript();

  it('认查询参数、本地存储与原生环境三种来源', () => {
    expect(script).toContain('shell');
    expect(script).toContain('meteor:app-shell');
    expect(script).toContain('isNativePlatform');
    expect(script).toContain('data-app-shell');
  });

  it('整段包在 try 里，存储被禁用时不能让首屏脚本抛错', () => {
    expect(script.startsWith('(function(){try{')).toBe(true);
    expect(script).toContain('catch(e){}');
  });
});
