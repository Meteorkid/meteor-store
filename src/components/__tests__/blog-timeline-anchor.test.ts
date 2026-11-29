import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * 架构约束：博客右侧时间轴必须锚定正文列，不能贴视口右缘。
 *
 * 它曾写死 `fixed right-4`：窗口越宽越往外漂，1440 时离正文 256px、
 * 2560 时 816px、3840 时 1456px，北斗把手还会被视口裁掉半截——
 * 表现就是「窗口一放大，右侧那条导航就看不见了」。
 *
 * 正文列最宽 896px 且居中，右缘恒在 50% + 448px，所以时间轴固定落在
 * 它右侧 124px（50% - 572px），任何宽度下间距一致。改回去 CI 会红。
 */

const source = readFileSync(join(process.cwd(), 'src/components/BlogTimeline.tsx'), 'utf8');

describe('博客时间轴贴住正文右缘', () => {
  it('容器不再用贴视口的 right-4', () => {
    const classLine = source.match(/className="([^"]*\bfixed\b[^"]*)"/g) ?? [];
    expect(classLine.some(line => line.includes('right-4'))).toBe(false);
  });

  it('横向偏移锚定正文列，并保留窄屏 1rem 兜底', () => {
    expect(source).toContain("right: 'max(1rem, calc(50% - 572px))'");
  });

  it('宽度不足时隐藏，避免把手和日期标签压到正文或视口外', () => {
    expect(source).toContain('min-[1200px]:block');
  });
});
