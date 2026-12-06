# 硕士 / 博士申请工作台

## 定位

`/masters` 与 `/phd` 负责“发现项目 + 看截止日期”；`/masters/workspace` 与 `/phd/workspace` 负责把项目变成可执行决定。轮次是时间表，项目才是用户的决策对象。

- P0 选校：项目级 shortlist，最多 4 个项目横向对比，下一步卡
- P1 匹配：个人条件 + 项目硬性要求 + `meets / gap / unknown` 差距清单
- P2 计划：以最近截止日为锚点的材料、推荐信、考试、提交任务板
- P3 导师：研究型 / PhD 的导师目录、筛选、联系状态
- P4 跟踪：申请阶段、offer、留位费、奖学金与 2–4 个 offer 对比

工作台不会输出录取概率。GPA 标尺不同、项目要求缺失、需要人工判断的项一律显示“待确认”。

## 本地运行

```bash
pnpm db:migrate
pnpm exec tsx --env-file=.env.local scripts/seed-admissions-demo.ts
pnpm build
pnpm start --port 3000
```

演示数据来自 `scripts/seed-admissions-demo.ts`，每条都带 `isDemo: true`，界面显示“本地演示数据，正式使用前须按官网核验”。它只用于预览交互，不是官方招生要求，也不能作为联系导师的依据。

本地演示账号（仅本地库）：`demo@meteor.local` / `Demo12345!`。

## 数据表

- `admissions_profiles`：个人条件，`(user_id, kind)` 主键
- `admissions_shortlist`：项目级选校，最多 20 个
- `admissions_programmes`：项目资料与 `requirements` JSONB
- `admissions_supervisors`：导师目录
- `admissions_supervisor_contacts`：联系状态
- `admissions_plan_tasks`：计划任务，唯一索引 `(user_id, kind, programme_key, task_key)`
- `admissions_applications`：申请跟踪与 offer 信息

迁移文件由 `pnpm db:generate` 生成；正式环境必须先跑迁移，再发布页面。

## API

`GET/POST /api/admissions/[kind]/workspace`，`kind` 只能是 `masters` 或 `phd`。

- GET 返回当前账号的工作区
- POST 使用 discriminated union，支持 `profile.save`、`shortlist.add/remove`、`plan.generate/save/delete`、`application.save/delete`、`supervisor.contact`
- 所有 POST 要求 `X-Admissions-User` 与 session userId 一致，校验同源，限流 60 次/分钟，响应 `no-store`
- 数据库行解析只挑选 schema 字段；不要把 `userId`、`kind`、`createdAt`、`updatedAt` 原样传给严格 schema

## 正式内容运营

`requirements`、学费、导师信息属于内容运营，不是纯开发。上线前需要逐项目从官网核验，并把 `isDemo` 改为 `false`、填写 `verifiedOn` 与 `sourceNote`。没有核验的项目宁可留空显示“待补”，不要用演示值覆盖成官方事实。

## 验证

```bash
pnpm exec tsc --noEmit
pnpm vitest run src/components/masters src/app/[locale]/masters src/app/[locale]/phd src/lib/admissions/__tests__ 'src/app/api/admissions/[kind]/workspace/__tests__'
pnpm build
```

浏览器验收路径：

- `/zh/masters?year=2027`：地区 → 学校 → 专业 → 轮次；项目卡可直接加入选校
- `/zh/masters/workspace?year=2027&tab=shortlist`：选校、对比、下一步
- `?tab=fit`：个人条件与差距
- `?tab=plan`：任务板
- `?tab=applications`：申请跟踪与 offer 对比
- `/zh/phd/workspace?year=2027&tab=supervisors`：导师库
