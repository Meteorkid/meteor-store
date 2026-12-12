/**
 * TV 路由自己的加载态：黑屏等待，不能继承站点的 PageSkeleton。
 *
 * 这里必须保留一个可被电视 APK 识别的 `[data-tv-app="1"]` 外壳和
 * `[data-tv-rail="tabs"]`，否则 APK 在 30 秒内看不到 main/tabs 会切到
 * /tv-lite，用户就会以为“电视端没有渲染完整页面”。骨架只负责占位，
 * 真实内容会由 MeteorTv 在数据就绪后替换。
 */
export default function MeteorTvLoading() {
  const tabs = ['观看', '电视台', '片库', '排行榜', '历史', '搜索'];

  return (
    <div
      data-tv-app="1"
      style={{
        minHeight: '100vh',
        background: '#000',
        color: '#fff',
        overflow: 'hidden',
      }}
      aria-busy="true"
      aria-label="Meteor TV 正在加载"
    >
      <header
        style={{
          display: 'flex',
          height: 96,
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          padding: '0 clamp(24px, 4.4vw, 84px)',
          borderBottom: '1px solid rgb(255 255 255 / .08)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 20, fontWeight: 700, letterSpacing: '.02em' }}>
          <span aria-hidden="true" style={{ width: 22, height: 14, border: '2px solid #fff', borderRadius: 4 }} />
          METEOR TV
        </span>
        <nav
          data-tv-rail="tabs"
          aria-label="电视导航"
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 4, borderRadius: 999, background: 'rgb(255 255 255 / .06)' }}
        >
          {tabs.map((tab, index) => (
            <span
              key={tab}
              data-tv-tab
              style={{
                display: 'inline-flex',
                minHeight: 48,
                alignItems: 'center',
                padding: '0 22px',
                borderRadius: 999,
                background: index === 0 ? '#fff' : 'transparent',
                color: index === 0 ? '#000' : 'rgb(255 255 255 / .56)',
                fontSize: 18,
                fontWeight: 600,
                whiteSpace: 'nowrap',
              }}
            >
              {tab}
            </span>
          ))}
        </nav>
        <span style={{ color: 'rgb(255 255 255 / .4)', fontSize: 13 }}>正在加载</span>
      </header>

      <main style={{ padding: 'clamp(48px, 9vh, 96px) clamp(24px, 4.4vw, 84px)' }}>
        <p style={{ margin: 0, color: 'rgb(255 255 255 / .4)', fontSize: 13, letterSpacing: '.12em' }}>METEOR TV</p>
        <div
          aria-hidden="true"
          style={{
            width: 'min(760px, 54vw)',
            height: 'clamp(48px, 7vh, 78px)',
            marginTop: 18,
            borderRadius: 14,
            background: 'linear-gradient(90deg, rgb(255 255 255 / .14), rgb(255 255 255 / .05))',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            width: 'min(520px, 40vw)',
            height: 18,
            marginTop: 22,
            borderRadius: 8,
            background: 'rgb(255 255 255 / .08)',
          }}
        />
        <div style={{ display: 'flex', gap: 18, marginTop: 'clamp(40px, 8vh, 80px)' }} aria-hidden="true">
          {[0, 1, 2, 3, 4].map(index => (
            <div
              key={index}
              style={{
                width: 'clamp(150px, 15vw, 240px)',
                aspectRatio: '16 / 9',
                borderRadius: 16,
                background: 'linear-gradient(180deg, rgb(255 255 255 / .1), rgb(255 255 255 / .03))',
              }}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
