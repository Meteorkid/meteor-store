import { describe, expect, it } from 'vitest';
import { buildDanmakuRanking, parseDanmakuContent, type DanmakuFeedbackRow } from '../danmaku-ranking';

const row = (id: string, content: string, createdAt = '2026-12-01T10:00:00.000Z'): DanmakuFeedbackRow => ({
  id,
  content,
  createdAt,
});

describe('parseDanmakuContent', () => {
  it('拆出中文弹幕的编号、原句与补充', () => {
    expect(parseDanmakuContent('【锐评弹幕 r303】原价划线太细。\n\n我的补充：我也没看出在打折')).toEqual({
      code: 'r303',
      quote: '原价划线太细。',
      reply: '我也没看出在打折',
    });
  });

  it('认英文格式，并去掉 My take 前缀', () => {
    expect(parseDanmakuContent('【Roast e042】The strikethrough is too thin.\n\nMy take: Same here')).toEqual({
      code: 'e042',
      quote: 'The strikethrough is too thin.',
      reply: 'Same here',
    });
  });

  it('补充为空也保留（用户只点了发送）', () => {
    expect(parseDanmakuContent('【锐评弹幕 r001】菜单重心是歪的。\n\n我的补充：')).toEqual({
      code: 'r001',
      quote: '菜单重心是歪的。',
      reply: '',
    });
  });

  it('普通反馈不参与聚合', () => {
    expect(parseDanmakuContent('首页在手机上有条线错位了')).toBeNull();
    expect(parseDanmakuContent('【Bug】r001 开头但编号不合法')).toBeNull();
  });

  it('编号与原句都为空时丢弃', () => {
    expect(parseDanmakuContent('【锐评弹幕 r001】\n\n我的补充：')).toBeNull();
  });
});

describe('buildDanmakuRanking', () => {
  it('按编号计数，降序排列', () => {
    const ranking = buildDanmakuRanking([
      row('a', '【锐评弹幕 r010】第一条。\n\n我的补充：A'),
      row('b', '【锐评弹幕 r010】第一条。\n\n我的补充：B'),
      row('c', '【锐评弹幕 r020】第二条。\n\n我的补充：C'),
    ]);
    expect(ranking.map(entry => [entry.code, entry.count])).toEqual([['r010', 2], ['r020', 1]]);
  });

  it('同分时最近回复的排在前面', () => {
    const ranking = buildDanmakuRanking([
      row('old', '【锐评弹幕 r001】旧。\n\n我的补充：旧', '2026-11-01T00:00:00.000Z'),
      row('new', '【Roast e002】New.\n\nMy take: New', '2026-12-01T00:00:00.000Z'),
    ]);
    expect(ranking.map(entry => entry.code)).toEqual(['e002', 'r001']);
  });

  it('原句取最新一条，避免文案改版后显示旧版本', () => {
    const ranking = buildDanmakuRanking([
      row('old', '【锐评弹幕 r005】旧版文案。\n\n我的补充：早', '2026-11-01T00:00:00.000Z'),
      row('new', '【锐评弹幕 r005】新版文案。\n\n我的补充：晚', '2026-12-02T00:00:00.000Z'),
    ]);
    expect(ranking[0]).toMatchObject({
      code: 'r005',
      quote: '新版文案。',
      latestReply: '晚',
      latestFeedbackId: 'new',
      count: 2,
    });
  });

  it('limit 生效，脏数据被跳过', () => {
    const rows = [
      row('a', '普通反馈'),
      row('b', '【锐评弹幕 r001】一。\n\n我的补充：1'),
      row('c', '【锐评弹幕 r002】二。\n\n我的补充：2'),
      row('d', '【锐评弹幕 r003】三。\n\n我的补充：3'),
    ];
    const ranking = buildDanmakuRanking(rows, 2);
    expect(ranking).toHaveLength(2);
    expect(ranking.map(entry => entry.code).sort()).toEqual(['r001', 'r002']);
  });

  it('空输入返回空数组', () => {
    expect(buildDanmakuRanking([])).toEqual([]);
  });
});
