import { describe, expect, it } from 'vitest';
import { formatSize, isUpToDate, parseVersionInfo, shouldUpdate, versionManifestUrl } from '../app-update';

const valid = {
  versionCode: 2,
  versionName: '1.0.1',
  apkUrl: 'https://cdn.example.com/app/learn-1.0.1.apk',
  size: 3_700_000,
  notes: ['手机端适配'],
};

describe('安装包更新清单解析', () => {
  it('正常清单通过', () => {
    expect(parseVersionInfo(valid)).toMatchObject({ versionCode: 2, versionName: '1.0.1' });
  });

  it('拒绝字段残缺、http 地址与非 apk 链接', () => {
    expect(parseVersionInfo(null)).toBeNull();
    expect(parseVersionInfo({ ...valid, versionCode: 0 })).toBeNull();
    expect(parseVersionInfo({ ...valid, versionCode: 1.5 })).toBeNull();
    expect(parseVersionInfo({ ...valid, versionName: '  ' })).toBeNull();
    expect(parseVersionInfo({ ...valid, apkUrl: 'http://cdn.example.com/a.apk' })).toBeNull();
    expect(parseVersionInfo({ ...valid, apkUrl: 'https://cdn.example.com/a.zip' })).toBeNull();
  });

  it('备注只保留字符串，最多六条', () => {
    const info = parseVersionInfo({ ...valid, notes: ['a', 3, null, 'b', 'c', 'd', 'e', 'f', 'g'] });
    expect(info?.notes).toEqual(['a', 'b', 'c', 'd', 'e', 'f']);
  });
});

describe('是否提示更新', () => {
  const info = parseVersionInfo(valid);

  it('严格大于才提示', () => {
    expect(shouldUpdate(1, info)).toBe(true);
    expect(shouldUpdate(2, info)).toBe(false);
    expect(shouldUpdate(3, info)).toBe(false);
  });

  it('本机版本号不可信时不提示', () => {
    expect(shouldUpdate(0, info)).toBe(false);
    expect(shouldUpdate(Number.NaN, info)).toBe(false);
    expect(shouldUpdate(1, null)).toBe(false);
  });
});

describe('已是最新的判定', () => {
  const info = parseVersionInfo(valid);

  it('有 build 号按数字比', () => {
    expect(isUpToDate(2, '', info)).toBe(true);
    expect(isUpToDate(1, '', info)).toBe(false);
  });

  it('没有 build 号时退回版本名比较', () => {
    expect(isUpToDate(0, '1.0.1', info)).toBe(true);
    expect(isUpToDate(0, '1.0.0', info)).toBe(false);
  });

  it('什么都不知道就说已是最新，不要反复提示', () => {
    expect(isUpToDate(0, '', info)).toBe(true);
    expect(isUpToDate(1, '1.0.0', null)).toBe(true);
  });
});

describe('辅助函数', () => {
  it('体积按 MB/KB 展示', () => {
    expect(formatSize(3_700_000)).toBe('3.5 MB');
    expect(formatSize(2048)).toBe('2 KB');
    expect(formatSize(0)).toBe('');
    expect(formatSize(undefined)).toBe('');
  });

  it('清单地址带时间戳防缓存', () => {
    expect(versionManifestUrl()).toMatch(/^\/app-version\.json\?t=\d+$/);
  });
});
