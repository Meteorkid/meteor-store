/**
 * 拉丁词搜索的边界规则。
 *
 * 长词（4 个字符以上）允许从词首扩展，`omni` 仍能命中 `OmniCrawl`；
 * 短词（1–3 个字符）只接受原词和复数，避免 `api` 命中 `apiece`、`go` 命中 `google`。
 * 两种规则都不允许从词中间开始，因此 `scope` 不会命中 `telescope`。
 *
 * 返回值直接作为 PostgreSQL `~*` 的 pattern，也可以交给 `new RegExp(..., 'i')`。
 */
export function latinSearchSuffix(term: string): string {
  return term.length <= 3 ? '(s|es)?' : '[a-z0-9]*';
}

export function latinSearchPatternSource(term: string): string {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return `(^|[^a-z0-9])${escaped}${latinSearchSuffix(term)}($|[^a-z0-9])`;
}
