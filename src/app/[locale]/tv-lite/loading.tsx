import TvStyle from '@/components/tv/TvStyle';

/**
 * 电视页自己的加载骨架。
 *
 * 父级 `[locale]/loading.tsx` 是给桌面站用的 PageSkeleton，带站点顶栏；
 * 电视 WebView 一旦脚本没跑起来，那个骨架会一直停在屏幕上，看起来就像
 * “网站导航栏 + 一片空白”。这里换成纯电视风格的黑屏加载，至少不会
 * 把站点导航露给电视。
 */
export default function TvLiteLoading() {
  return (
    <div className="tv-root" data-tv-version="1.6.0">
      <TvStyle />
      <div className="tv-loading">
        <p className="tv-loading-brand">METEOR TV</p>
        <p className="tv-loading-text">正在加载…</p>
      </div>
    </div>
  );
}
