# 软件激活码与 7 天试用接入说明

## 定版规则

- 不做兑换码。卖家交付的是对应软件的激活码，买家直接在软件内激活；可绑定官网账号查看激活码与解绑设备。
- 全部软件试用 7 天。试用起点按产品与设备在服务端登记，重装不重置。
- 后台赠送/节假期限免体验支持内部档位 `trial_7d`（7 天）与 `trial_14d`（14 天），仅用于 `POST /api/admin/software-licenses` 发放、不可直接下单购买；签发 `MSL1` 离线租约时统一映射为 `monthly` 并携带真实 `entitlementExpiresAt`，兼容既有桌面客户端。
- 每款软件每份授权最多激活 3 台设备；用户可在账户页查看激活码并解绑设备，管理员可在后台发码与解绑。
- XIsland ¥12.9 买断；XNook ¥9.9 买断；Mac 桌面效率包 ¥9.9/年、¥16.9 买断（XIsland + XNook，SelectWrite 免费附赠，含安装配置、更新与售后）；Meteor Pass ¥6.9/月、¥23.9/年、¥43 买断。
- SelectWrite 为 Apache-2.0 免费开源。其它开源产品如有付费项，收费的是官方构建、授权、安装配置、更新与售后，源码仍按其开源许可证提供，不锁源码。
- 全站限免状态保存在数据库 `site_settings`，默认关闭。管理员在 `/admin/commerce` 开启/结束；每次实际切换自动发布中英文公告并写审计日志。开启时付费软件可免费领取永久激活码；关闭后服务端拒绝免费领取。已发码权益不回收。

## 统一授权底座覆盖产品（15）

`omnicrawl`, `ex-memory`, `skeleton-anatomy`, `ui-design-system`, `statux`, `xisland`, `tollow`, `xnook`, `chakra-visualizer`, `webgl-fluid-sim`, `claude-phone-control`, `cursor-source-analyzer`, `duocast`, `maclike`, `selection-translator`。

网站侧接口（均受 `SOFTWARE_LICENSE_ENABLED` 控制）：

- `POST /api/software-licenses/trial`：开始/恢复 7 天试用。
- `POST /api/software-licenses/activate`：用对应产品激活码激活设备。
- `POST /api/software-licenses/refresh`：刷新离线租约。
- `POST /api/software-licenses/deactivate`：本机解绑。
- `GET /api/software-licenses`：已验证用户查看自己的激活码与设备。
- `PATCH /api/software-licenses`：用户解绑设备。
- `GET/POST/PATCH /api/admin/software-licenses`：管理员查看、发码、解绑。

请求体字段以 `src/lib/software-licenses/http.ts` 的 zod schema 为准；客户端必须校验服务端签名的离线租约，不能只信任本地日期。

## 待各客户端接入清单

本仓库只完成网站授权 API、发码、账户查看/解绑与文档。以下产品客户端不在本仓库内完成锁定与激活 UI，需在各自仓库接入 trial/activate/refresh/deactivate 后再宣称已启用激活码：

- OmniCrawl、Ex-Memory、Skeleton Anatomy、UI Design System、Statux、Tollow、Chakra Visualizer、Floatlight、Claude Phone Control、Cursor Source Analyzer、DuoCast、MacLike、SelectWrite。
- XIsland / XNook 已有客户端授权链路的历史基础，但 7 天试用与新价格仍需随客户端版本发布核对。

站内 Web 产品继续使用账号权益判断；组合包权益展开为 XIsland/XNook，年付到期后不再放行，买断永久。

## 部署前确认

1. 执行 Drizzle migration `0065_commerce_pricing_free_toggle.sql`。
2. 确认 `NEXT_PUBLIC_SHOW_PRICING` 与 `SOFTWARE_LICENSE_ENABLED` 的生产取值；本 PR 不擅自改变其语义。
3. 支付商户未实际开通时，只能保证下单代码链路与服务端价格校验，不能宣称线上可收款。
