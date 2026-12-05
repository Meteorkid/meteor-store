#!/usr/bin/env bash
# 安装 TV 榜单自动刷新。仅在生产机以 root 运行；不修改 .next，不触发重新部署。
set -euo pipefail
[[ "$(id -u)" == "0" ]] || { echo "ERROR: 需要 root" >&2; exit 1; }
APP_DIR=/var/www/meteor-store
DATA_DIR="$APP_DIR/data"
POSTER_DIR="$APP_DIR/public/tv/rankings"
LOG_DIR=/var/log/meteor-store
install -d -m 755 "$DATA_DIR" "$POSTER_DIR" "$LOG_DIR"
if [[ ! -f "$DATA_DIR/tv-rankings.json" ]]; then
  install -m 644 "$APP_DIR/src/data/tv-rankings.json" "$DATA_DIR/tv-rankings.json"
fi
install -m 644 "$APP_DIR/deploy/tv-rankings.cron" /etc/cron.d/meteor-tv-rankings
chmod 644 /etc/cron.d/meteor-tv-rankings
echo "==> 已安装 TV 榜单定时刷新：每天 04:20 一次"
