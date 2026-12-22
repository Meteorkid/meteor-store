# Meteor Store 海外收款核对单

**当前状态为待联调。** 测试夹具、页面截图和 CI 均不能证明已收到真实付款。本次使用 Creem 的 Share 链接，不调用 Checkout API，不开启 Creem 许可证生成。

## 1. 负责人和发布顺序

| 负责人 | 必须完成的事 |
|---|---|
| Meteorkid 本人 | 登记生产 webhook，由安全入口设置签名密钥，核对访客收银台。确认后再安排发布和真实交易。 |
| Codex | 在正式店铺复制并核对四条公开付款链接，提交 PR、测试、预览与交接。没有操作生产支付配置、部署或代为付款。 |
| Mac 豆包 | 获得 Meteorkid 确认后，核对 PR 已合并且 CI 通过，执行 GitHub Actions 的 [Deploy to Aliyun (manual)](https://github.com/Meteorkid/meteor-store/actions/workflows/deploy.yml)。 |
| Meteorkid 本人及获准测试的实际买家 | 使用符合平台规则的真实付款方式，确认邮件、激活、退款和最终扣款状态。 |

## 2. 开通前检查

- [ ] 记录服务器磁盘余量、当前提交、可用回滚版本和数据库备份。确认无在途下载同步，再备份私有下载目录与运行配置。0066 已在前一版执行，不重复跑生产迁移。
- [ ] 在 Creem 的 Live 店铺确认下表均是一次性、单件、固定美元标价的商品，关闭平台自带许可证。首批不启用折扣码、加购或订阅，不把试用做成平台自动扣款。
- [ ] 在 Creem Developers 注册 `https://www.imagentx.top/api/webhooks/creem`，订阅 `checkout.completed`、`refund.created`、`dispute.created`。核对域名、HTTPS、无跳转。测试店与正式店分开，测试签名和测试事件不得进入生产发码流程。
- [ ] 用服务器已有安全配置入口设置 `CREEM_WEBHOOK_SECRET`。凭据不放在聊天、仓库、截图、命令参数、构建输出或公开前端变量中。不要把 API key 或测试店签名密钥当成正式端点密钥。
- [ ] 确认软件激活和邮件服务可用。检查 `SOFTWARE_LICENSE_ENABLED`、签名私钥、Resend 发件域和 `ALERT_EMAIL` 告警收件地址，仅检查配置和收件结果，不输出值。检查限免开关，以免给可免费领取的软件引导付款。
- [ ] 首次部署前，在服务器把下表四个变量都显式设为空字符串，确认 Buy 禁用且中文价格不变。变量不存在时会使用内置正式链接。核对一笔获准的真实订单后再开放网站购买按钮。

## 3. 四条链接逐一核对

2026-12-20 已在 Meteor Store 正式后台确认测试模式关闭、四款商品均为活跃的单次购买。逐行使用 Copy link，四条公开地址的产品 ID 与回调白名单一致。下表只确认后台与代码绑定结果，不代表访客收银台已打开或已扣款。

| 商品 | 美元标价 | 正式产品 ID | 可选服务器覆盖项 | 后台取链 |
|---|---:|---|---|---|
| XNook | $4.99 | `prod_77EzXudqd58Jt7kPnURIAZ` | `CREEM_PAYMENT_LINK_XNOOK` | 已核对 |
| XIsland | $5.99 | `prod_4dxMFOdEesfuv45Lb4Rczu` | `CREEM_PAYMENT_LINK_XISLAND` | 已核对 |
| Mac Desktop Efficiency Bundle | $7.99 | `prod_1BKh1AqkaoTrbUZOmPX0RP` | `CREEM_PAYMENT_LINK_MAC_DESKTOP_BUNDLE` | 已核对 |
| Meteor Pass | $9.99 | `prod_2a96xb88Kb3VqtnkrhAJar` | `CREEM_PAYMENT_LINK_METEOR_PASS` | 已核对 |

1. 正式原始链接位于 `src/components/CreemPricing.tsx`。以后换链仍从 Products → Copy link 复制。XIsland 的 `MFO` 末位为大写字母 O。不得按 ID 手拼地址，不用短链、跟踪参数或测试域名。
2. 在新的访客窗口逐一打开，核对商店、产品、USD 原价、数量 1、一次性付款、税费和实际扣款币种。仅在真实交易验收时提交付款。当前只识别官方主域或 www 主域下严格对应产品 ID 的付款路径，格式不匹配时保持禁用并先复核。
3. 真实交易通过后，移除已核准商品的空变量，或在对应变量填入已核准的原始 Share 地址，让应用重新读取配置。检查[英文定价页](https://www.imagentx.top/en/pricing#international)的四个 Buy。无效、串产品、缺少交付配置或相关产品限免时不开放对应付费入口。
4. 对照[中文定价页](https://www.imagentx.top/zh/pricing)，XNook ¥9.9、XIsland ¥12.9、效率包 ¥9.9/年和 ¥16.9 买断、Pass ¥6.9/月、¥23.9/年和 ¥43 买断不变。国内支付宝、微信链路不变。
5. 通过正式验收后，再将已核对的对应链接加入 YouTube 和 TikTok 的产品视频简介。从访客端逐条检查可达性。没有明确对应关系的视频先不改。

## 4. 真实交易验收

- [ ] **先核对样本。** 用脱敏的正式或沙盒事件核对字段层级和币种，保留金额、状态、类型及关联关系。样本不留姓名、邮箱、卡号、收款账户、签名、激活码、凭据或整段请求日志。沙盒仅用于字段对照和隔离测试。
- [ ] **付款。** 在平台允许的前提下，优先以最低标价的 XNook 做一次小额真实购买。由本人或获准的实际买家自行输入付款资料。金额可能另含税，先在结账页确认。不要使用自刷交易、优惠至零或伪造回调。
- [ ] **发码。** 确认平台付款成功、回调 2xx、唯一外部订单号、`payment_provider=creem`、`amount_cny IS NULL`、USD 实付分值和 `delivery_status=emailed`。在真实收件箱检查英文邮件。单品一份应用码；效率包和 Pass 只有一笔订单及一份父授权，当前分别给 XIsland、XNook 发一份应用码。
- [ ] **重发。** 在 Creem 后台对同一 checkout 选择重发。确认订单、父授权、应用码、成功交付邮件的数量均未增加。以订单 ID 去重，不以可能变化的事件 ID 去重。
- [ ] **激活。** 在适用客户端完成激活和刷新，按同一邮箱、同一应用验证 3 台可用、第 4 台被拒，解绑后新设备可用。未做实机验证的项目单独标记。
- [ ] **退款。** 经本人同意后在 Creem 后台发起全额退款，核对到账进度、成功回调、订单和父授权状态、原码失效、无其它有效授权的设备无法再刷新。已经签发的离线租约可能持续到下次联网或最长 7 天，不宣称立即抹除离线授权。
- [ ] **部分退款。** 首笔全退验收不混做部分退款。用隔离样本或另行获准的交易验证部分退款只告警，核对告警实际到达。多次部分退款累计、金额缺失、币种冲突和性质不清的争议均须人工对账。

## 5. 判定、回退与复测

- 缺回调密钥返回 503，错误签名返回 401，签名正确但不符合正式金额、状态或商品约束返回 400。收到 400 不代表已履约，须查看平台重试与待处理订单。
- 商城里的 Creem 订单只显示外部订单号和办理路径。请在 Creem 后台按订单号核对原始实付与已有退款记录，避免重退。商城无需获得发起 Creem 退款的额外权限。若有回调未送达，在平台核对后重投原事件。
- 国内渠道的「核对退款状态」只查询和同步状态，不会向渠道新建或重发退款。明确重试时需再次确认，结果未知时必须先查单并复用原退款号。收到支付宝退款提示后，先登记待核对状态，再以验签后的查单结果为准。
- 退款或争议先到时，验签后只保留核对所需的字段。写入失败返回 503，成功写入后确认收件。付款到达时先核对已保存的记录，再决定能否发码。已确认全退的订单不能补发或重新启用，设备还有其他有效授权时保留会话。未匹配的退款须结合管理员告警在 Creem 后台复核。
- 邮件交付失败、认领尚未完成时返回 503。中断的交付在 10 分钟后可重新认领。优先核对原订单并重发原事件，禁止另建订单重新发码。若有疑问，先将对应变量显式置空并重新加载，再检查按钮是否已停用。删除变量会恢复内置地址。仅关闭站内入口不能阻止已经分享的链接继续收款，有必要时本人在 Creem 暂停相应商品，保留回调处理已付款和退款。
- 本次发布前经确认执行 `0067_creem_reversals.sql`，只新增退款核对表及复合主键，无历史订单改写。先核对迁移账本与备份，再切换应用。回滚时保留新表与账本，关闭购买入口，核对已排队的早到通知后再恢复交付。旧版本无法读取这批通知。
- 部署前核对目标 main 提交、CI、磁盘和已验证备份。由 GitHub Runner 构建，禁止在 2 GB 生产机 build。发布后检查 PM2、健康端点、页面、静态资源和实际生效配置。异常则停开放链接，恢复兼容的应用产物和配置，保留订单、退款状态与 0066、0067 数据。

## 6. 后台价格管理

从管理端「商业 → 价格管理」进入 `/zh/admin/pricing`。首次读取沿用上面的四个美元默认价和原有七个人民币默认价。管理端修改按币种、产品、档位独立生效，历史订单保留原金额。站点继续使用正式 Share 链接，点击 Buy 时 `GET /api/payment/creem` 会重新核对当前金额、链接开关、限免和交付条件。报价变化时返回英文定价页重新确认。

- **人民币**　修改原价或优惠价，按需填写北京时间截止时间。留空则优惠一直有效，清空优惠价恢复原价。保存前检查变更摘要。用户持有旧报价时，支付接口返回 409 并提示刷新。服务端以数据库中的当前价创建支付宝或微信订单。
- **限免**　XIsland、XNook 和效率包的永久档可单独开启免费领码，影响同一产品的两种币种。效率包限免时不再出售它的年付档。全站限免和单品限免任一个开启即生效。关闭限免不撤销已发授权。Pass 不参加此活动。
- **美元**　仅在服务端安全配置 `CREEM_API_KEY`。密钥需能读取并修改正式店铺商品，管理定额优惠还需要相应的创建和撤销权限。它与回调验签密钥用途不同。配置缺失时不能修改美元金额，仍能暂停站内入口。实际开放收款还需要完成上面的交付和真实交易检查。
- **同步**　先保存待核对目标并暂停单个链接，按固定商品 ID 读取 [Creem 商品](https://docs.creem.io/api-reference/endpoint/get-product)，核对正式模式、状态、美元和一次性计费。只有标价变化才[更新价格](https://docs.creem.io/api-reference/endpoint/update-product)并读回。优惠通过[固定金额优惠码](https://docs.creem.io/features/discounts)和 Share 参数生效，限定当前商品。提前更改优惠会撤销本站为该商品创建的上一活动码。已有其他渠道的促销须先人工核对，未经登记的优惠不会自动发码。
- **故障处置**　同步中断会保留旧价和目标价，未确认的新价通知返回 503。等待 45 秒后可重试同一笔同步。目标有误时点击「核对 Creem 现价」，确认后再读一次，金额不一致则拒绝。恢复前还会[核对新旧优惠码](https://docs.creem.io/api-reference/endpoint/get-discount-code)，保留仍然有效的优惠映射。采用现价后保持链接关闭，不改动远端。请先在 Creem 检查未结束的优惠、已分享链接和待处理订单，再重新开放。历史订单依旧按原实付处理，删除历史记录会影响延迟回调核对。
- **回退**　按最近调价记录重新保存正确的原价、优惠价和截止时间。不得只回滚网站代码或覆盖价格记录。切回旧版前先暂停付款，核实两端实际价格，保留能识别历史订单的回调处理能力。

后台改价复用既有 `site_settings` 和 `admin_audit_logs`，不需要新增数据库迁移。隔离测试的授权库应包含软件授权表、退款尝试表、管理员审计表，以及 0065、0066 和 0067 的表结构。

### 字段核对依据

按 [Creem Webhooks](https://docs.creem.io/code/webhooks) 核对原始字节 HMAC、重发与金额。标价使用 `order.amount`，实付按订单原币种的 `order.amount_paid`，核对 `amount_due` 和税额。扣款币种的退款只比较同币种 `refund_amount` 与 `transaction.amount_paid`。跨币种时不能拿美元标价直接比退款。另见 [Checkout Link](https://docs.creem.io/features/checkout/checkout-link)、[One Time Payments](https://docs.creem.io/features/one-time-payment) 和 [Resend 邮件幂等](https://resend.com/docs/dashboard/emails/idempotency-keys)。

### 本地验证

只在无真实服务凭据的隔离环境运行。集成测试需要可用的 PostgreSQL `initdb` 和 `pg_ctl`，自行创建临时 Unix 套接字实例。

```bash
pnpm exec vitest run src/app/api/admin/pricing src/lib/pricing src/app/api/webhooks/creem src/lib/__tests__/creem.test.ts src/components/__tests__/creem-pricing.test.tsx src/lib/__tests__/order-fulfillment.test.ts src/lib/__tests__/email.test.ts src/app/api/payment src/app/api/__tests__/rate-limit-coverage.test.ts
SOFTWARE_LICENSE_INTEGRATION=1 pnpm exec vitest run src/lib/pricing src/lib/software-licenses/__tests__/service.integration.test.ts src/lib/__tests__/payment-refunds.integration.test.ts --maxWorkers=1 --hookTimeout=30000
pnpm exec tsc --noEmit
```
