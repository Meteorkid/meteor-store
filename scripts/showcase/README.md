# 产品封面与演示素材

详情页和卡片共用 `public/products/<id>/showcase.webp` 和同名 MP4。封面短片均为 1280 × 800、24 fps、4.5 秒、无声音，采用 H.264。完整影片在详情页按需播放，另有 WebM 和首帧。操作示意使用合成内容，不能作为设备兼容性、用户数据或实际吞吐量的证据。

## 生成示意画面

安装锁文件指定的依赖。生成机需要本机 Chrome 和带 libx264 的 FFmpeg。在仓库根目录运行以下命令。输出目录由本次运行独占，脚本不向 `public` 写入。

```sh
pnpm install --frozen-lockfile
out=$(mktemp -d)
pnpm exec node scripts/showcase/render.mjs "$out"
```

可以在目录后附一个或多个产品 ID。设置 `POSTERS_ONLY=1` 只生成静帧。输出共包含 15 款界面示意的封面和动画、4 个新作品图标、两款微信工具和手机控制项目的分步插图。两款游戏在此脚本里只生成图标。第一次先看静帧，再用新目录编码，FFmpeg 的 `-n` 会拒绝覆盖已有短片。

生成后检查首尾帧、中文字形、示意数据、授权和尺寸。只复制本次验收通过的文件。首次上架在 `src/data/products.ts` 或 `src/data/open-projects.ts` 声明媒体，在 `product-guides.ts` 对照影片逐秒核对两种语言的章节。影片和示例数据变化时使用新的资源名，避免缓存旧片。

## 2026-12-27 产品页录屏

14 款产品的完整演示在 `public/products/<id>/walkthrough-20261227.{mp4,webm,webp}`。MP4 使用 H.264，WebM 使用 VP9，均为 1600 × 900、25 fps、BT.709、无音轨。WebP 取自同一剪辑。卡片继续使用 `showcase` 短片，`render.mjs` 不生成这些实录。

| 产品与录制版本 | 片中操作与范围 |
| --- | --- |
| XIsland 3.0.0 | 在原生应用的测试模式下审阅计划、查看请求、拒绝、答复。使用示例会话。 |
| XNook 2.0.0 | 使用 Mac 版原生面板和示例曲目，打开日历，写入笔记并重新搜索。 |
| SelectWrite 1.0.6 | 在 Mac 版原生窗口中查询本地词典、收藏并生成任务稿。没有向 Codex 发送任务。 |
| DuoCast macOS 0.1.1 | 播放静音文件，调整两路音量、延迟与均衡器。画面只能说明界面操作，不能验证听感。 |
| MacLike Core 1.20.0 | Windows 11 虚拟机中录取正式发布程序集的 WPF 主窗口。重新体检、创建独立快照、修改预览，未应用到系统。 |
| Statux 0.6.0 | 在真实终端中用同一份示例 JSON 检查保存前后的状态行。 |
| Claude Phone Control `c4743d5dd124` | 在终端检查依赖和命令，用手机横屏尺寸访问本机 AoE 1.31.0 只读测试会话。没有启用公网隧道。 |
| Cursor Source Analyzer `e49f3223245a` | 本地前后端，从架构图进入代码库索引、上下文和工具对比。 |
| Ex-Memory `ac6336d0fca1` | 原版 Web 前端配合本地测试响应。选用内置虚构聊天，停在确认导入前。 |
| UI Design System `126a7dee223e` | 先在隔离的用户目录复制并核对本页技能包，再查看原仓库的风格表和审查示例。未改本机技能目录或运行第三方审计。 |
| Tollow、Floatlight、Chakra Visualizer | 使用商城 `fd331da735d5` 的实际体验页，依次展示跟打与收藏、鼠标绘制、移动版手势教学。使用自动输入和隔离测试账号，未调用摄像头。 |
| Skeleton Anatomy v7 | 使用商城 `7e8a86be46dd` 的体验页，旋转、选中额骨、查看眉间标志点并保存视角。 |

重录时先核对发布版本和演示数据，单独捕获应用窗口或浏览器内容。换片须使用新的文件名并保留旧资源，在 `src/data/products.ts` 关联三种文件，按成片更新 `src/data/product-guides.ts` 双语章节。用 `ffprobe` 核对两个视频的时长、编码和画幅，逐一检查首帧、剪辑切点和最后一个章节。若本地页面仍返回旧文件名，重启预览进程并检查浏览器实际加载的 `currentSrc`。

### Floatlight 手机播放

手机优先使用 `walkthrough-20261227-mobile-hevc.mp4`（HEVC Main，hvc1），其次使用 `walkthrough-20261227-mobile.mp4`（H.264 High）。两版均从同一份画布录屏和字幕轨导出，1280 × 720、25 fps、BT.709、无音轨。保持 558 帧和 22.32 秒，关键帧对齐第 0、5、10、15 秒，MP4 的 `moov` 放在 `mdat` 前。

重录时一起更新 `mobileSources` 和通用源。浏览器在首次加载时根据屏幕和解码支持选择片源。沿用原海报和 `preload="metadata"`，无须脚本在页面加载后替换视频。验收时清空缓存，确认首个视频请求和实际播放地址一致。用 `requestVideoFrameCallback` 记录按下播放到媒体时间首次大于零的间隔。单看 `playing` 事件可能漏掉缓冲等待。

## 真实素材及来源

- **Skeleton Anatomy** 的旋转封面使用仓库内 `ct_derived_human_skeleton.glb`，按真实三维几何重新构取画面、布光、着色并绕垂直轴旋转。原模型 [CT Derived Human Skeleton](https://sketchfab.com/3d-models/ct-derived-human-skeleton-7235c83248574ce986dd9e8b35159afa) 由 Terrie Simmons-Ehrhardt 创作，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。产品页保留署名与链接。
- **Floatlight** 使用 `src/lib/apps/webgl-fluid-sim/fluidSim.js` 的 WebGL 求解器，用两条相对运行的注入路径生成画面，不需要摄像头。保留原始引擎的 MIT 声明。
- **Lantern Vale** 来自 [fca0c6a](https://github.com/Meteorkid/lantern-vale/tree/fca0c6a53a750d9702fe803446d9436de898e6d8)，**Meteor Kart GP** 来自 [7d343ce](https://github.com/Meteorkid/meteor-kart-gp/tree/7d343ce84ac26aef9e929206dcb500b8cc488ca0)。静态游戏和原始截图由 make.fun 以 MIT 发布，各自的 `LICENSE.txt` 在 `public/game-assets` 保留。商城版本增加触控、暂停、状态提示和窄屏适配，并修正赛车低速转向与结算。影片取自游戏 Canvas，包括演示模式。更新后手动检查起跑、过弯、重新开赛、地图与领取灯笼。
- **WeChat Bridge** 和 **Muse WeChat Bridge** 的流程示意依据[项目说明](https://github.com/Meteorkid/wechat-bridge/tree/47373a43edf57f650e28f560bf4c485826663581)与 [Muse 使用说明](https://github.com/Meteorkid/muse-wechat-bridge/tree/9dc66c29e00040b59a6ef7a11898209b6fdd245a)。页面不执行命令、展示真实配对码或调用微信。
- **OmniCrawl** 新片按本地 `omnicrawl convert garden.html` 的输入输出制作，示例在 `public/products/omnicrawl/garden.html`。留意早期版本的 `selectolax.parser` 导入兼容性。本次以 Python 3.12、selectolax 0.4.13 复核。
- **XNook**、**XIsland** 和 **DuoCast** 增补的实景分别来自原仓库的 [XNook 截图](https://github.com/Meteorkid/XNook/tree/main/Assets/screenshots)、[XIsland 截图](https://github.com/Meteorkid/XIsland/tree/main/Assets/screenshots)、[DuoCast 截图](https://github.com/Meteorkid/duocast/tree/main/docs/screenshots)。Tollow 的书库、笔记和收藏画面来自本地隔离账号与内置《论语》，仅展示本机存储。

## 回归检查

```sh
pnpm exec tsc --noEmit
pnpm test src/data/__tests__/product-guides.test.ts src/data/__tests__/product-media.test.ts src/data/__tests__/kart-game.test.ts src/components/__tests__/product-covers.test.tsx
pnpm exec playwright test e2e/product-guides.spec.ts e2e/product-ui-accessibility.spec.ts e2e/product-demo-autoplay.spec.ts --project=chromium-desktop
```

在本地测试配置中运行 Playwright。若使用已启动的隔离预览，设置 `CI=1` 和指向该本机端口的 `E2E_BASE_URL`。不要把验收对准生产数据库。

若封面只显示静帧，先检查系统的减少动态效果、节省流量设置以及是否在视口内。游戏返回 HTML 却没有画面时，核对 `/game-assets/` 下的 JS 响应类型、资源路径与页面的 CSP。后台更新进程使用 Node 原生 TypeScript，目录数据的运行时导入路径要带 `.ts`。
