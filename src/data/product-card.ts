import type { LocalizedProduct } from './products';

export type ProductCardInfo = Pick<LocalizedProduct, 'id' | 'name' | 'tagline' | 'category' | 'logo' | 'gradient' | 'platforms'> & {
  media?: { cover: string };
  versions: string[];
};

/** 只传卡片需要的公开字段。不同平台独立发版时不能把第一个下载版本当成整个产品的版本。 */
export function productCardInfo(product: LocalizedProduct): ProductCardInfo {
  const { id, name, tagline, category, logo, gradient, platforms, media } = product;
  const files = product.downloads?.filter(file => file.version) ?? [];
  const distinct = new Set(files.map(file => file.version));
  const splitMac = files.filter(file => file.id.startsWith('macos-')).length > 1;
  const versions = distinct.size > 1
    ? files.map(file => `${platformName(file.id, file.label, splitMac)} ${file.version}`)
    : Array.from(distinct, version => `v${version}`);
  return { id, name, tagline, category, logo, gradient, platforms, versions, media: media && { cover: media.cover } };
}

function platformName(id: string, label: string, splitMac: boolean) {
  if (id.endsWith('-preview')) return label;
  if (splitMac && id === 'macos-arm64') return 'macOS arm64';
  if (splitMac && id === 'macos-x64') return 'macOS x64';
  if (id.startsWith('windows-')) return 'Windows';
  if (id === 'dmg' || id.startsWith('macos-')) return 'macOS';
  return label;
}
