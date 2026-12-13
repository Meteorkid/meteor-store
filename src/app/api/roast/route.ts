import { NextRequest, NextResponse } from 'next/server';
import { ROAST_AREA_LABEL, type RoastArea } from '@/data/roast/types';
import { buildRoastDeck, ROAST_SERVER_BATCH_SIZE } from '@/lib/roast';

const ROAST_AREAS = new Set(Object.keys(ROAST_AREA_LABEL));

/**
 * 锐评弹幕的文案批次。
 *
 * 中英文各 1000 条，全部打进客户端 bundle 会让首屏多背约 90KB，所以按需发一批。
 * `exclude` 传已看过的 id（逗号分隔，最多约 120 个），避免刷新后重复。
 * `lang=en` 取英文牌堆，其他值一律按中文处理。
 * `area` 是当前页面的区域（product/blog/docs…）；不传则保持原来的全站混排。
 * 当前月份的季节包会额外混入三份，让牌堆跟着考试周/寒暑假有一点时间感。
 * 只读公开接口，不需要登录；内容本身是站方预置的，不涉及用户数据。
 */
export async function GET(request: NextRequest) {
  const excludeParam = request.nextUrl.searchParams.get('exclude') ?? '';
  const exclude = new Set(excludeParam.split(',').filter(Boolean));
  const locale = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'zh';
  const areaParam = request.nextUrl.searchParams.get('area');
  const area = areaParam && ROAST_AREAS.has(areaParam) ? (areaParam as RoastArea) : undefined;
  const deck = buildRoastDeck(locale, Math.random, area, { seasonal: true }).filter(line => !exclude.has(line.id));

  return NextResponse.json(
    { lines: deck.slice(0, ROAST_SERVER_BATCH_SIZE), area: area ?? null },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
