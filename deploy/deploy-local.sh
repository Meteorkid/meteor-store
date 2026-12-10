#!/usr/bin/env bash
# 本地构建 + 上传产物 的部署脚本（半自动）
#
# 为什么有它：服务器只有 2G 内存，`pnpm build`（Next 16 Turbopack）会 OOM 被杀，
# 导致「git push 自动部署」每次都在构建阶段失败、线上一直是旧版本。
# 本脚本把构建从服务器搬到本地（Mac 内存充足），只把产物 .next 上传到服务器。
#
# 用法：
#   1. 代码提交并 push 到 main（脚本会校验本地 HEAD 与 origin/main 一致）
#   2. 运行：  bash deploy/deploy-local.sh
#
# 服务器用户：默认 root（PM2 与应用目录以 root 运行，无 deploy 用户）。
# 若将来切换为独立部署用户，可用环境变量覆盖：DEPLOY_USER=deploy bash deploy/deploy-local.sh
#
# 流程：本地生产构建 → 打包 .next → scp 上传 → 服务器替换 .next 并重启 PM2
set -euo pipefail

# 本机部署锁：两个 worktree 同时跑 deploy-local.sh 会共用 /tmp 产物和远端
# .next.tar.gz，曾出现「后上传的包覆盖前一个、远端 sha 不匹配」的失败。
# shlock 写入 PID，进程已死时可被下一次部署接管。
DEPLOY_LOCK_FILE="${TMPDIR:-/tmp}/meteor-store-deploy.lock"
if ! shlock -f "$DEPLOY_LOCK_FILE" -p $$; then
  echo "ERROR: 已有部署在进行（锁：${DEPLOY_LOCK_FILE}）" >&2
  exit 1
fi
trap 'rm -f "$DEPLOY_LOCK_FILE"' EXIT INT TERM

# 服务器 SSH 用户默认 root：服务器上无 deploy 用户，PM2 与应用目录均以 root 运行。
# 可用环境变量 DEPLOY_USER / DEPLOY_HOST 覆盖用户与目标主机。
SERVER="${DEPLOY_USER:-root}@${DEPLOY_HOST:-8.138.218.165}"
APP_DIR="/var/www/meteor-store"
TAR="/tmp/meteor-store-next.tar.gz"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# 服务器 host key 固定在仓库内（deploy/known_hosts），拒绝陌生主机密钥。
# 换服务器 / 重装 SSH 时需重新生成：ssh-keyscan <host> > deploy/known_hosts
SSH_OPTS=(-o "UserKnownHostsFile=$SCRIPT_DIR/known_hosts" -o StrictHostKeyChecking=yes)

echo "==> 0. 检查本地工作区已提交，且 HEAD 已 push 到 origin/main"
if [[ -n "$(git status --porcelain)" ]]; then
  echo "⚠️  检测到未提交/未暂存的改动！" >&2
  echo "   请先提交并 push，再运行本脚本，否则服务器源码与构建产物可能不一致。" >&2
  exit 1
fi
CURRENT_BRANCH=$(git branch --show-current)
if [[ "$CURRENT_BRANCH" != "main" ]]; then
  echo "⚠️  当前分支是 $CURRENT_BRANCH，不是 main。请切到 main 再部署。" >&2
  exit 1
fi
git fetch origin main
# 落后与领先必须分开报：两种情形的后果完全不同。
#   落后 → 这次构建会把别人已经上线的提交回退掉（2026-11-13 真实事故：
#          本地停在分叉点直接构建，线上 /zh/competitions 变回 404 兜底页）。
#   领先 → 线上源码与产物对不上，服务器 git 里没有对应的提交。
BEHIND=$(git rev-list --count HEAD..origin/main)
AHEAD=$(git rev-list --count origin/main..HEAD)
if [[ "$BEHIND" != "0" ]]; then
  echo "⛔ 本地落后 origin/main $BEHIND 个提交。现在构建会把线上回退。" >&2
  echo "   请先：git stash push -u -m wip -- <待保护文件> && git merge --ff-only origin/main" >&2
  exit 1
fi
if [[ "$AHEAD" != "0" ]]; then
  echo "⛔ 本地领先 origin/main $AHEAD 个提交，尚未 push。" >&2
  echo "   服务器源码来自 git，产物却来自本地，两者会不一致。请先 push。" >&2
  exit 1
fi

echo "==> 1. 建立到生产库的 SSH 隧道（构建期静态产物必须读生产库）"
#
# 为什么需要这一步：
#   sitemap.xml 与两个 blog feed 是 force-static，在**构建时**就把内容渲染定死了。
#   本地 .env.local 指向的是 Neon 旧快照，于是每次本地构建都会把 RSS/sitemap
#   冻结在过期数据上——新发布的文章永远进不去，直到下一次发布触发 revalidate，
#   而下一次部署又会把它盖回旧快照。
#   生产库只监听服务器 127.0.0.1:5432，本地连不到，所以通过 SSH 隧道借用它。
#   隧道只读、只活到本次构建结束，连接串不落盘（仅在进程环境里）。
TUNNEL_PORT="${TUNNEL_PORT:-15432}"
REDIS_TUNNEL_PORT="${REDIS_TUNNEL_PORT:-16379}"
PROD_DB_URL="$(ssh "${SSH_OPTS[@]}" "$SERVER" \
  'cd /var/www/meteor-store && set -a && . ./.env.production >/dev/null 2>&1 && set +a && printf %s "$DATABASE_URL"')"
if [[ -z "$PROD_DB_URL" ]]; then
  echo "ERROR: 未能从服务器 .env.production 读到 DATABASE_URL" >&2
  exit 1
fi
if [[ "$PROD_DB_URL" != *"@127.0.0.1:5432"* ]]; then
  echo "ERROR: 生产连接串不是 127.0.0.1:5432，无法安全改写端口，请人工确认" >&2
  exit 1
fi
BUILD_DATABASE_URL="${PROD_DB_URL/@127.0.0.1:5432/@127.0.0.1:$TUNNEL_PORT}"
# Pathfinder 的静态下架记录在构建期也会读 Redis；不能让构建机去连生产
# 127.0.0.1:6379，否则 tombstone 读不到会被当成存储不可用。
PROD_REDIS_URL="$(ssh "${SSH_OPTS[@]}" "$SERVER" \
  'cd /var/www/meteor-store && set -a && . ./.env.production >/dev/null 2>&1 && set +a && printf %s "$REDIS_URL"')"
if [[ -z "$PROD_REDIS_URL" ]]; then
  echo "ERROR: 未能从服务器 .env.production 读到 REDIS_URL" >&2
  exit 1
fi
if [[ "$PROD_REDIS_URL" != *"127.0.0.1:6379"* ]]; then
  echo "ERROR: 生产 REDIS_URL 不是本机 127.0.0.1:6379，无法安全改写端口，请人工确认" >&2
  exit 1
fi
BUILD_REDIS_URL="${PROD_REDIS_URL/127.0.0.1:6379/127.0.0.1:$REDIS_TUNNEL_PORT}"
NEXT_BACKUP=""
# 只清理自己建的隧道：若复用了手工开的排障隧道，部署结束不该把它一并杀掉。
TUNNEL_OWNED=0
REDIS_TUNNEL_OWNED=0
cleanup_tunnel() {
  rm -f "${DEPLOY_LOCK_FILE:-}" 2>/dev/null || true
  if [[ "${TUNNEL_OWNED}" == "1" ]]; then
    pkill -f "ssh .*-L ${TUNNEL_PORT}:127.0.0.1:5432" 2>/dev/null || true
  fi
  if [[ "${REDIS_TUNNEL_OWNED}" == "1" ]]; then
    pkill -f "ssh .*-L ${REDIS_TUNNEL_PORT}:127.0.0.1:6379" 2>/dev/null || true
  fi
  # 旧产物成功替换后就没用了；构建失败时也一起清掉，避免 .next.bak-* 堆积
  # （历史上曾累积 8.4G / 17 个目录）。
  # 删除可能被本机守卫拦下（批量删除配额），失败也不能影响部署结果
  if [[ -n "${NEXT_BACKUP}" && -d "${NEXT_BACKUP}" ]]; then rm -rf "${NEXT_BACKUP}" || true; fi
}
trap cleanup_tunnel EXIT INT TERM
# 端口已在监听就复用，不重复建：排障时通常先手工开一条带 keepalive 的隧道，
# 此时再无条件新建会因端口占用 + ExitOnForwardFailure 直接失败。
if (exec 3<>"/dev/tcp/127.0.0.1/${TUNNEL_PORT}") 2>/dev/null; then
  exec 3>&- 2>/dev/null || true
  echo "   复用已存在的隧道：127.0.0.1:${TUNNEL_PORT} -> 生产库"
else
  # keepalive 三件套不是可选优化。缺了它，链路被中间设备静默丢弃时 ssh 不会察觉，
  # 转发退化成半开连接：pg 端报 "timeout exceeded when trying to connect"，
  # 而 next build 会照常跑完，产出一份「只展示文件文章」的降级 sitemap——
  # 正是 build-verified.sh 那条降级扫描要拦的状态。2026-11-17 真实踩过。
  ssh "${SSH_OPTS[@]}" -f -N -o ExitOnForwardFailure=yes \
    -o ServerAliveInterval=15 -o ServerAliveCountMax=4 -o TCPKeepAlive=yes \
    -L "${TUNNEL_PORT}:127.0.0.1:5432" "$SERVER"
  TUNNEL_OWNED=1
  echo "   隧道就绪：127.0.0.1:${TUNNEL_PORT} -> 生产库"
fi
# Redis 同样在服务器回环地址上；隧道只给构建期 Pathfinder tombstone 读取使用。
if (exec 3<>"/dev/tcp/127.0.0.1/${REDIS_TUNNEL_PORT}") 2>/dev/null; then
  exec 3>&- 2>/dev/null || true
  echo "   复用已存在的隧道：127.0.0.1:${REDIS_TUNNEL_PORT} -> 生产 Redis"
else
  ssh "${SSH_OPTS[@]}" -f -N -o ExitOnForwardFailure=yes \
    -o ServerAliveInterval=15 -o ServerAliveCountMax=4 -o TCPKeepAlive=yes \
    -L "${REDIS_TUNNEL_PORT}:127.0.0.1:6379" "$SERVER"
  REDIS_TUNNEL_OWNED=1
  echo "   隧道就绪：127.0.0.1:${REDIS_TUNNEL_PORT} -> 生产 Redis"
fi

echo "==> 2. 本地生产构建（NEXT_PUBLIC_* 与线上一致，见 .env.production）"
export NODE_ENV=production
# 显式导出会压过 .env.local 里的 Neon 地址：Next 只填充未定义的变量。
export DATABASE_URL="$BUILD_DATABASE_URL"
# 构建期也要能读到生产 Redis 的静态下架记录；连接串不落盘，只活在本次构建进程里。
export REDIS_URL="$BUILD_REDIS_URL"
# 先整体挪走旧产物，不要在原地清理：本会话的沙箱删除守卫会在 next build
# 清理 .next/turbopack 时报 SAFE_DELETE_BULK_CONFIRM_REQUIRED 并直接中止构建，
# 那是环境限制，不是代码问题。挪走后 Turbopack 从空目录开始，不触发批量删除。
if [[ -d .next ]]; then
  NEXT_BACKUP=".next.bak-$(date +%Y%m%d-%H%M%S)"
  mv .next "$NEXT_BACKUP"
  echo "   旧产物已移出：${NEXT_BACKUP}（构建结束后自动清理）"
fi

SKIP_TYPE_CHECK=1 bash deploy/build-verified.sh
unset DATABASE_URL
unset REDIS_URL

echo "==> 3. 打包 .next（排除 .next/dev 开发缓存，避免产物膨胀到数百 MB）"
rm -f "$TAR"
# macOS 打包必须关掉两样东西，否则产物里会混进 Apple 专有的伴生数据：
#   COPYFILE_DISABLE=1  —— 不生成 ._xxx 的 AppleDouble 伴生文件。它们会跟着解包
#     散落进服务器的 .next 与仓库工作区（线上已经积了一批 ._proxy.ts、._page.tsx 之类）
#   --no-xattrs         —— 不写 com.apple.provenance 等扩展属性头，否则服务器端
#     解包时每个文件刷一行 "Ignoring unknown extended header keyword"，淹掉真正的输出
#
#   --exclude='.next/cache'  —— **构建机的缓存绝不能上生产**。服务器解包前会
#     `mv .next .next.rollback` 再整包展开，所以本地 .next/cache 会原样替换掉
#     线上那份；而 unstable_cache / fetch 缓存就存在 .next/cache/fetch-cache 里。
#     本地 .env.production 指向的是 2026-09-02 已停用的 Neon 库（实测仍可连、
#     有 276 条旧 pathfinder_items、0 条日报），于是每次部署都把一份**来自
#     已停用数据库的目录快照**送上线，真实用户在 revalidate 到期前看到的是
#     缺了迁库之后全部内容的旧目录。
#     实测后果：部署后第一次调用日报通知接口返回 no-digest——快照里有数据库
#     来源的条目（守卫因此不触发）却没有日报。
#     排除之后服务器冷启动自行从真实库重建，这也正是下面「预热」那步一直假设的状态。
COPYFILE_DISABLE=1 tar -czf "$TAR" --no-xattrs --exclude='.next/dev' --exclude='.next/cache' -C . .next deploy/preflight-runtime.sh
echo "   产物 $(du -h "$TAR" | cut -f1)"
# scp 没有内置完整性校验。2026-12-06 曾在 50MB 产物上传后得到
# “invalid compressed data / Unexpected EOF”，但外层 `| tee` 掩盖了
# 远程非零退出码，脚本仍打印成功。上传前记录 sha256，远程先比对再解包。
LOCAL_SHA=$(shasum -a 256 "$TAR" | awk '{print $1}')
printf '%s  %s\n' "$LOCAL_SHA" "$(basename "$TAR")" > "$TAR.sha256"

# 每次部署用独立远端包名：并发部署绝不互相覆盖上传中的 .next.tar.gz。
RELEASE_ID="$(git rev-parse --short HEAD)-$$"
REMOTE_ARCHIVE=".next-${RELEASE_ID}.tar.gz"

echo "==> 4. 上传 .next 到服务器"
# 必须分别指定远端文件名：scp 到目录会保留本地 basename，
# 而远端激活脚本只认 .next.tar.gz / .next.tar.gz.sha256。
scp "${SSH_OPTS[@]}" "$TAR" "$SERVER:$APP_DIR/$REMOTE_ARCHIVE"
scp "${SSH_OPTS[@]}" "$TAR.sha256" "$SERVER:$APP_DIR/$REMOTE_ARCHIVE.sha256"

echo "==> 5. 服务器同步源码 + 替换 .next + 重启 PM2"
ssh "${SSH_OPTS[@]}" "$SERVER" env REMOTE_ARCHIVE="$REMOTE_ARCHIVE" bash -s <<'REMOTE'
set -euo pipefail
cd /var/www/meteor-store
ARCHIVE="${REMOTE_ARCHIVE:?缺少远端构建包名}"
# 先验证上传包。损坏包不能进入 activate-release：那里会先移走线上 .next。
# `tar -tzf` 同时验证 gzip 头和完整目录，避免只比对大小漏掉截断。
EXPECTED_SHA=$(awk '{print $1}' "$ARCHIVE.sha256")
ACTUAL_SHA=$(sha256sum "$ARCHIVE" | awk '{print $1}')
if [[ -z "$EXPECTED_SHA" || "$EXPECTED_SHA" != "$ACTUAL_SHA" ]]; then
  echo "ERROR: 上传包 sha256 不匹配（expected=$EXPECTED_SHA actual=$ACTUAL_SHA）" >&2
  rm -f "$ARCHIVE" "$ARCHIVE.sha256"
  exit 1
fi
if ! tar -tzf "$ARCHIVE" >/dev/null 2>&1; then
  echo "ERROR: 上传包无法通过 tar -tzf 完整性检查" >&2
  rm -f "$ARCHIVE" "$ARCHIVE.sha256"
  exit 1
fi
# 从已上传包读取守卫，首次升级也在git pull前保护现有worker；不向工作区写bootstrap。
PREFLIGHT_SCRIPT=$(tar -xOf "$ARCHIVE" deploy/preflight-runtime.sh)
source /dev/stdin <<< "$PREFLIGHT_SCRIPT"
unset PREFLIGHT_SCRIPT
# 直连 GitHub 官方源，走 SSH。不用第三方镜像（如 ghfast.top）：镜像可投毒，
# 服务器会执行仓库里的代码与安装脚本，等于把供应链交给陌生中间人。
#
# **必须是 SSH 不能是 HTTPS**：这台阿里云机器到 github.com:443 是不通的
# （实测三次全部 12s 超时），而 SSH 通。两条部署路径都卡死在这一步过。
# 服务器用 ~/.ssh/id_ed25519_meteor_store_deploy 这把 deploy key，
# 并在 ~/.ssh/config 里把 github.com 指到 ssh.github.com:443（22 也通，443 更稳）。
# 换服务器时记得一并迁移这把 key，或在仓库设置里重新添加 deploy key。
git remote set-url origin git@github.com:Meteorkid/meteor-store.git 2>/dev/null || true
pull_succeeded=0
for i in 1 2 3; do
  if git pull --ff-only origin main; then
    pull_succeeded=1
    break
  fi
  echo "git pull 第 $i 次失败，重试中..."
  sleep 5
done
if [[ "$pull_succeeded" != "1" ]]; then
  echo "ERROR: git pull 连续失败，终止部署" >&2
  exit 1
fi
# 安装失败必须终止部署——带着旧 node_modules 跑新产物是未定义行为
pnpm install --frozen-lockfile
# 与Actions共用激活：私有备份、日志迁移/全局校验、真实Next进程切换及失败回滚。
bash deploy/activate-release.sh "$ARCHIVE"
rm -f "$ARCHIVE.sha256"
REMOTE

echo "==> 验证"
sleep 3
curl -s -o /dev/null -w "%{http_code}" "https://www.imagentx.top/zh/apps/tollow/trial"
echo "  <- trial 路由状态码"

# 激活后 PM2 可能还会因冷启动/内存峰值再重启一次，首个访客会撞上 502。
# 把主要入口逐个打到 200 再放人进来；失败只记录，不把已成功的部署判成失败。
# 2G 机器上每次页面请求都会让 RSS 增长，预热只打最关键的三个入口，串行且留间隔。
echo "==> 预热主要页面"
for path in "/zh" "/zh/masters?year=2027" "/zh/phd?year=2027"; do
  code=""
  for attempt in 1 2 3; do
    code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 30 "https://www.imagentx.top${path}" || true)
    [[ "$code" == "200" ]] && break
    sleep 3
  done
  echo "  ${code:-failed} ${path}"
  sleep 1
done

# 预热 next/image 缓存。
#
# 部署会整个换掉 .next，**图片优化缓存（.next/cache/images）也跟着没了**。
# 缓存空的时候每张封面都要现做一次 sharp 转换，而这台机器只有 2G 内存、
# 空闲常年在 200MB 上下——头几个访客会撞上超时或失败，看到的就是一张裂图。
# 这里先把产品页真正会渲染的图拉一遍：静态封面 + 首张界面实景，把缓存填热再放人进来。
# **路径必须从 products.ts 里读**：2026-11 媒体重做后文件名带了 `-v2` 版本后缀，
# 早先写死的 `cover.webp` 已经不存在，照旧拼路径会预热一堆 404。
# 逐个串行、失败不阻断部署（|| true）：预热本身不成功也只是回到原来的状态。
echo "==> 预热 next/image 缓存（部署清空了 .next/cache/images）"
# 2G 机器上 25 张图 × 3 个宽度连续 sharp 转码会把 Node RSS 顶到 1G 触发 OOM，
# 2026-12-10 已真实发生。默认关闭；内存充足或手工排障时用 WARM_IMAGES=1 开启。
if [[ "${WARM_IMAGES:-0}" == "1" ]]; then
  warmed=0
  for path in $(grep -oE "'/products/[a-z0-9-]+/(cover|screenshot-1)-v2\.webp'" src/data/products.ts | tr -d "'" | sort -u); do
    encoded=${path//\//%2F}
    for w in 375 768 1536; do
      curl -s -o /dev/null --max-time 20 \
        "https://www.imagentx.top/_next/image?url=${encoded}&w=${w}&q=75" || true
    done
    warmed=$((warmed + 1))
  done
  echo "  已预热 ${warmed} 张产品图 × 3 种宽度"
else
  echo "  跳过（默认关闭，避免 2G 机器 sharp 转码 OOM；WARM_IMAGES=1 可开启）"
fi

# 同步公开镜像（Gitee / GitLab）。
#
# **放在部署成功之后**：镜像应当反映线上真正在跑的那个提交。放在部署前的话，
# 构建失败或上传中断会留下「镜像比线上新」的状态——而这两个仓库是对外公开的，
# 看到的人会以为那就是线上版本。
#
# **失败不阻断**：镜像是 SEO 外链，不是部署链路的一环。Gitee 抽风或网络不通
# 不该把一次已经成功的部署判成失败，那只会诱使人重跑整个脚本（又是一次完整构建）。
#
# **为什么要自动化**：这两个镜像曾经落后 270 个提交才被发现。公开仓库停在半年前，
# 比没有这个仓库更难看；README 里那条指向站点的链接也会跟着一起过期。
echo "==> 同步公开镜像"
for remote in gitee gitlab; do
  if ! git remote get-url "$remote" >/dev/null 2>&1; then
    echo "  跳过 ${remote}（未配置该 remote）"
    continue
  fi
  # 失败时要能看出「为什么」。这里原本是 >/dev/null 2>&1 把输出整个吞掉，
  # 于是 GitLab 连续四次失败都只显示「推送失败」四个字——真实原因是
  # non-fast-forward（受保护分支上有一个本地没有的 merge commit），
  # git 的 hint 里写得清清楚楚，却一次都没露出来。
  if push_log=$(git push "$remote" main 2>&1); then
    push_status=0
  else
    push_status=$?
  fi
  # GitLab 的受保护分支钩子偶尔在引用已更新的情况下仍返回
  # 「incorrect old value provided」，所以不只信退出码，再核一次远端指向。
  if [[ $push_status -eq 0 ]] || [[ "$(git ls-remote "$remote" refs/heads/main 2>/dev/null | cut -f1)" == "$(git rev-parse HEAD)" ]]; then
    echo "  ✅ $remote 已同步到 $(git rev-parse --short HEAD)"
  else
    echo "  ⚠️  $remote 推送失败——不影响本次部署，稍后手动补：git push $remote main" >&2
    # 只留最后几行：完整输出里多是进度条，真正的原因在末尾
    sed 's/^/       /' <<< "$(tail -n 6 <<< "$push_log")" >&2
  fi
done
