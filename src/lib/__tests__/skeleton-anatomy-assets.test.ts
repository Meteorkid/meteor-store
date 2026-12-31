import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SKELETON_MODELS_BASE,
  getSkeletonModelsBaseUrl,
  resolveSkeletonModelsBaseUrl,
} from '@/lib/skeleton-anatomy-assets';

const originalBase = process.env.SKELETON_MODELS_BASE;

afterEach(() => {
  if (originalBase === undefined) delete process.env.SKELETON_MODELS_BASE;
  else process.env.SKELETON_MODELS_BASE = originalBase;
});

describe('skeleton-anatomy-assets', () => {
  it('未配置或为空时回落同源默认路径', () => {
    expect(resolveSkeletonModelsBaseUrl(undefined)).toBe(DEFAULT_SKELETON_MODELS_BASE);
    expect(resolveSkeletonModelsBaseUrl('   ')).toBe(DEFAULT_SKELETON_MODELS_BASE);
  });

  it('允许规范化的 https 地址与同源路径，并移除末尾斜杠', () => {
    expect(
      resolveSkeletonModelsBaseUrl('https://pub-demo.r2.dev/skeleton-anatomy/models/v1///'),
    ).toBe('https://pub-demo.r2.dev/skeleton-anatomy/models/v1');
    expect(resolveSkeletonModelsBaseUrl('/apps/skeleton-anatomy/models/')).toBe(
      '/apps/skeleton-anatomy/models',
    );
  });

  it('拒绝 http、协议相对 URL、javascript 协议与非法字符串', () => {
    for (const bad of [
      'http://pub-demo.r2.dev/models',
      '//evil.example/models',
      'javascript:alert(1)',
      'not-a-url',
    ]) {
      expect(resolveSkeletonModelsBaseUrl(bad)).toBe(DEFAULT_SKELETON_MODELS_BASE);
    }
  });

  it('getSkeletonModelsBaseUrl 从 SKELETON_MODELS_BASE 显式读取', () => {
    delete process.env.SKELETON_MODELS_BASE;
    expect(getSkeletonModelsBaseUrl()).toBe(DEFAULT_SKELETON_MODELS_BASE);

    process.env.SKELETON_MODELS_BASE = 'https://pub-demo.r2.dev/skeleton-anatomy/models/v1';
    expect(getSkeletonModelsBaseUrl()).toBe('https://pub-demo.r2.dev/skeleton-anatomy/models/v1');
  });
});
