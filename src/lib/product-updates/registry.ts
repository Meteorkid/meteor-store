import type { CurrentProduct, ReleaseAsset, UpdateTarget } from './types';

export interface AssetRule {
  fileId: string;
  architecture: ReleaseAsset['architecture'];
  name: (version: string) => string;
}

export interface GitHubSource extends UpdateTarget {
  repository: string;
  assets: AssetRule[];
  tagSuffix?: '-windows';
  checksums?: (version: string) => string;
}

// 发现、下载复核和目录读取共用同一套产品、文件名与架构约束。
export const githubSources: GitHubSource[] = [
  { productId: 'xisland', repository: 'XIsland', assets: [{ fileId: 'dmg', architecture: 'macos-arm64', name: version => `XIsland-${version}.dmg` }] },
  { productId: 'xnook', repository: 'XNook', assets: [{ fileId: 'dmg', architecture: 'macos-arm64', name: version => `XNook-${version}.dmg` }] },
  { productId: 'statux', repository: 'statux', assets: [
    { fileId: 'macos-arm64', architecture: 'macos-arm64', name: () => 'statux-darwin-arm64' },
    { fileId: 'macos-x64', architecture: 'macos-x64', name: () => 'statux-darwin-x64' },
  ] },
  { productId: 'duocast', repository: 'duocast', platform: 'macos', assets: [
    { fileId: 'macos-arm64', architecture: 'macos-arm64', name: version => `DuoCast-${version}-macOS-arm64.zip` },
  ] },
  {
    productId: 'duocast', repository: 'duocast', platform: 'windows', tagSuffix: '-windows',
    checksums: () => 'SHA256SUMS.txt',
    assets: [{ fileId: 'windows-x64', architecture: 'windows-x64', name: version => `DuoCast-v${version}-win-x64-portable.zip` }],
  },
  {
    productId: 'selection-translator', repository: 'SelectWrite',
    checksums: version => `SelectWrite-${version}-SHA256SUMS.txt`,
    assets: [{ fileId: 'macos-arm64', architecture: 'macos-arm64', name: version => `SelectWrite-${version}.zip` }],
  },
  {
    productId: 'maclike', repository: 'MacLike', checksums: () => 'SHA256SUMS.txt',
    assets: [{ fileId: 'windows-x64', architecture: 'windows-x64', name: version => `MacLike-Core-v${version}.zip` }],
  },
];

export function updateKey(target: UpdateTarget): string {
  // 旧任务只同步过 DuoCast macOS。
  const platform = target.platform ?? (target.productId === 'duocast' ? 'macos' : undefined);
  return platform ? `${target.productId}:${platform}` : target.productId;
}

export function githubSource(target: UpdateTarget): GitHubSource | undefined {
  const key = updateKey(target);
  return githubSources.find(source => source.productId === target.productId && updateKey(source) === key);
}

export function registeredFiles(productId: string): AssetRule[] {
  return githubSources.filter(source => source.productId === productId).flatMap(source => source.assets);
}

export function updateTargets(products: CurrentProduct[]): CurrentProduct[] {
  return products.flatMap(product => {
    if (product.platform) return [product];
    const targets: CurrentProduct[] = [];
    for (const source of githubSources) {
      if (source.productId !== product.productId || !source.platform) continue;
      const downloads = product.downloads.filter(file => source.assets.some(rule => rule.fileId === file.id));
      if (!downloads.length) continue;
      const platform = source.platform === 'windows' ? 'Windows' : 'macOS';
      targets.push({ ...product, platform: source.platform, name: `${product.name} · ${platform}`, downloads });
    }
    return targets.length ? targets : [product];
  });
}
