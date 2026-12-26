import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getBrowserExperience } from '../app-manifest';
import { productCardInfo } from '../product-card';
import { getProductGuide } from '../product-guides';
import { openProjectIds, getProductTrack } from '../product-tracks';
import { localizeProduct, products } from '../products';
import { isSoftwareProductId } from '@/lib/software-licenses/types';
import { productPrice } from '@/lib/pricing/display';

describe('产品使用说明与演示章节', () => {
  it.each(products)('$id 有两种语言的步骤、排错说明与有序时间点', product => {
    const zh = getProductGuide(product.id, 'zh');
    const en = getProductGuide(product.id, 'en');
    expect(zh.goal).not.toEqual(en.goal);
    expect(zh.chapters.map(([time]) => time)).toEqual(en.chapters.map(([time]) => time));
    expect(zh.article).toEqual(en.article);
    for (const guide of [zh, en]) {
      expect(guide.steps).toHaveLength(3);
      expect(guide.goal.trim().length).toBeGreaterThan(4);
      expect(guide.tip.trim().length).toBeGreaterThan(12);
      for (const [title, instruction] of guide.steps) {
        expect(title.trim()).not.toBe('');
        expect(instruction.trim().length).toBeGreaterThan(12);
      }
      expect(guide.chapters[0][0]).toBe(0);
      guide.chapters.forEach(([time, title], i) => {
        expect(title.trim()).not.toBe('');
        if (i > 0) expect(time).toBeGreaterThan(guide.chapters[i - 1][0]);
      });
      if (!product.media?.demo) {
        expect(guide.chapters).toHaveLength(product.media!.screenshots.length);
        expect(guide.note).toBeTruthy();
      }
    }
  });

  it('只显示公开卡片数据，多端独立版本有对应平台，单一版本只出现一次', () => {
    const duo = localizeProduct(products.find(p => p.id === 'duocast')!, 'zh');
    const [mac, windows] = duo.downloads!;
    const info = productCardInfo(duo);
    expect(info.versions).toEqual([`macOS ${mac.version}`, `Windows ${windows.version}`]);
    expect(productCardInfo({ ...duo, downloads: [mac, { ...windows, version: mac.version }] }).versions).toEqual([`v${mac.version}`]);
    expect(info).not.toHaveProperty('downloads');
    expect(info.media).not.toHaveProperty('demo');
    const nook = localizeProduct(products.find(p => p.id === 'xnook')!, 'zh');
    expect(productCardInfo(nook).versions[1]).toContain('预览版');
    const statux = localizeProduct(products.find(p => p.id === 'statux')!, 'en');
    statux.downloads![1].version = '10.0.0';
    expect(productCardInfo(statux).versions).toEqual([`macOS arm64 ${statux.downloads![0].version}`, 'macOS x64 10.0.0']);
  });
});

describe('独立项目只提供入口，不新增商品授权', () => {
  it.each(openProjectIds)('%s 不设订单档位，不参与软件授权', id => {
    const product = products.find(item => item.id === id)!;
    expect(getProductTrack(id)).toBe('lab');
    expect(product.pricing).toEqual([]);
    expect(productPrice(product, null, 'zh')).toEqual({ kind: 'free', label: '免费' });
    expect(isSoftwareProductId(id)).toBe(false);
    expect(product.github).toBe(`https://github.com/Meteorkid/${id}`);
    expect(product.license).toBe('mit');
  });

  it('Node 原生可导入更新 worker，无需启动真实的更新任务', () => {
    execFileSync(process.execPath, [
      '--experimental-strip-types', '--input-type=module', '-e',
      "await import('./src/lib/product-updates/worker.ts')",
    ], { stdio: 'pipe' });
  });

  it('微信工具仅展示操作示意，游戏保留许可并在独立页面启动', () => {
    for (const id of openProjectIds) {
      const product = products.find(p => p.id === id)!;
      if (id.includes('wechat')) {
        expect(getBrowserExperience(product)).toBeNull();
        expect(getProductGuide(id, 'zh').note).toContain('示意');
        continue;
      }
      expect(getBrowserExperience(product)).toEqual({ href: `/play/${id}`, requiresLogin: false });
      const folder = resolve('public/game-assets', id);
      expect(readFileSync(resolve(folder, 'LICENSE.txt'), 'utf8')).toContain('MIT License');
      const html = readFileSync(resolve(folder, 'index.html'), 'utf8');
      expect(html).toContain('Content-Security-Policy');
      expect(html).toContain("default-src 'none'");
      expect(html).not.toMatch(/<script[^>]*src="https?:/);
    }
    expect(products.filter(getBrowserExperience)).toHaveLength(7);
  });
});
