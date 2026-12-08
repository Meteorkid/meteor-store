/**
 * 全站搜索直达 TV 时，URL 上的 tab/query 是外部输入，组件内的 tab 是本地状态。
 * 这里只负责把外部输入折算成一次导航状态；从 `?tab=search` 回到裸 `/tv` 时，
 * 必须重新落回 watch，而不是把搜索页留在原地。
 */
export type TvSearchTab = 'watch' | 'search';

export type TvNavigationState = {
  tab: TvSearchTab;
  query: string;
  keyboardOpen: boolean;
};

export function resolveTvNavigationState(
  initialTab: TvSearchTab | undefined,
  initialQuery = '',
): TvNavigationState {
  return {
    tab: initialTab === 'search' ? 'search' : 'watch',
    query: initialQuery,
    keyboardOpen: !initialQuery,
  };
}
