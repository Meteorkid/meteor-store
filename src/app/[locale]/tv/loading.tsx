/**
 * TV 路由自己的加载态：黑屏等待，不能继承站点的 PageSkeleton。
 * 站点骨架里带 `data-site-header`，电视端会在首屏闪出一条完整 Meteor Store Header，
 * 看起来像"网站信息漏出来了"。电视页只在加载完成后出现自己的 masthead。
 */
export default function MeteorTvLoading() {
  return <div className="min-h-screen bg-black" aria-hidden="true" />;
}
