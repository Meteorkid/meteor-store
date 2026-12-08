import { describe, expect, it } from 'vitest';
import { resolveTvNavigationState } from '../search-navigation';

describe('Meteor TV 深链导航状态', () => {
  it('带 query 的搜索深链直接打开搜索 tab', () => {
    expect(resolveTvNavigationState('search', '大都会')).toEqual({
      tab: 'search',
      query: '大都会',
      keyboardOpen: false,
    });
  });

  it('从搜索深链回到裸 /tv 时落回 watch，不保留搜索 tab', () => {
    expect(resolveTvNavigationState(undefined)).toEqual({
      tab: 'watch',
      query: '',
      keyboardOpen: true,
    });
  });

  it('没有 query 的搜索深链仍打开搜索 tab 并弹起键盘', () => {
    expect(resolveTvNavigationState('search')).toEqual({
      tab: 'search',
      query: '',
      keyboardOpen: true,
    });
  });
});
