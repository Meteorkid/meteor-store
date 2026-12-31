/**
 * 人体骨骼 3D 模型（.glb）的静态资产基地址解析。
 *
 * - 生产按需显式配置服务端环境变量 SKELETON_MODELS_BASE（例如 Cloudflare R2 公开前缀
 *   `https://<r2-domain>/skeleton-anatomy/models/v1`），无需重新构建即可通过重启切换；
 * - 未显式配置或取值非法时回落到同源 `/apps/skeleton-anatomy/models`，确保桶 CORS 未配好前
 *   不会破坏线上加载；
 * - 只接受同源绝对路径（`/` 开头，排除 `//` 协议相对 URL）或 `https://` 地址。
 */
export const DEFAULT_SKELETON_MODELS_BASE = '/apps/skeleton-anatomy/models';

export function resolveSkeletonModelsBaseUrl(explicitBase?: string | null): string {
  const cleaned = explicitBase?.trim().replace(/\/+$/, '') ?? '';
  if (!cleaned) return DEFAULT_SKELETON_MODELS_BASE;
  if (cleaned.startsWith('/') && !cleaned.startsWith('//')) return cleaned;
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'https:') {
      return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '');
    }
  } catch {
    // 非法 URL 一律回落同源默认路径
  }
  return DEFAULT_SKELETON_MODELS_BASE;
}

export function getSkeletonModelsBaseUrl(): string {
  return resolveSkeletonModelsBaseUrl(process.env.SKELETON_MODELS_BASE);
}
