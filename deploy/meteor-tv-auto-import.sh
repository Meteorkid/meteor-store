#!/usr/bin/env bash
# 所有写入串行经过同一把生产部署锁，播放器使用现有 TV 鉴权和媒体域名。
set -euo pipefail
umask 077
cd /var/www/meteor-store
stage=${1:?private package path}
line_sha=${2:?candidate checksum}
definition_sha=${3:?definition checksum}
art_sha=${4:?artwork checksum}
[[ "$stage" =~ ^/var/tmp/meteor-tv-auto-[a-f0-9]{32}$ && -d "$stage" && ! -L "$stage" ]]
test "$(stat -c '%u %a' "$stage")" = '0 700'
for value in "$line_sha" "$definition_sha" "$art_sha"; do [[ "$value" =~ ^[a-f0-9]{64}$ ]]; done
for file in definitions.json candidates.ndjson.gz assets.tar.gz; do
  test -f "$stage/$file" && test ! -L "$stage/$file"
done
test "$(sha256sum "$stage/definitions.json" | cut -d' ' -f1)" = "$definition_sha"
test "$(sha256sum "$stage/candidates.ndjson.gz" | cut -d' ' -f1)" = "$line_sha"
test "$(sha256sum "$stage/assets.tar.gz" | cut -d' ' -f1)" = "$art_sha"

exec 9>/var/lock/meteor-store-deploy.lock
flock -n 9 || { echo '已有生产部署在运行，保留批次稍后续跑' >&2; exit 75; }
test "$(stat -c %a .tv-direct-lines.sqlite3)" = 600
grep -Rqs --include='*.js' managed_catalogue .next/server/chunks ||
  { echo '运行构建尚未加载可自动发布的目录索引' >&2; exit 75; }
/usr/local/bin/node deploy/pm2-runtime.mjs verify >&2

install -d -m 755 public/tv/posters/automated
python3 - "$stage/assets.tar.gz" /var/www/meteor-store/public/tv/posters/automated <<'PY'
from pathlib import Path
import hashlib, os, re, sys, tarfile, tempfile

archive, target = Path(sys.argv[1]), Path(sys.argv[2])
if target.is_symlink():
    raise SystemExit('automatic artwork directory must be regular')
with tarfile.open(str(archive), 'r:gz') as tar:
    for entry in tar:
        if not entry.isfile() or not re.fullmatch(r'[a-f0-9]{64}\.webp', entry.name) or entry.size > 6_000_000:
            raise SystemExit('invalid artwork package member')
        content = tar.extractfile(entry).read()
        if not (content[:4] == b'RIFF' and content[8:12] == b'WEBP'
                and hashlib.sha256(content).hexdigest() == entry.name[:-5]):
            raise SystemExit('artwork archive checksum or format mismatch')
        path = target / entry.name
        if path.is_symlink():
            raise SystemExit('artwork target must not be a symlink')
        if path.is_file():
            if hashlib.sha256(path.read_bytes()).hexdigest() != entry.name[:-5]:
                raise SystemExit('artwork already exists with different content')
            continue
        fd, temp = tempfile.mkstemp(prefix='artwork-', dir=str(target))
        try:
            with os.fdopen(fd, 'wb') as stream:
                stream.write(content)
                stream.flush()
                os.fsync(stream.fileno())
            os.chmod(temp, 0o644)
            os.replace(temp, str(path))
        finally:
            if os.path.exists(temp):
                os.unlink(temp)
PY

writer=scripts/meteor-tv-line-index.mjs
node=/usr/local/bin/node
receipts=/var/lib/meteor-tv-autopublish
if ! test -d "$receipts"; then mkdir -m 700 "$receipts"; fi
test ! -L "$receipts" && test "$(stat -c '%u %a' "$receipts")" = '0 700'
batch_id=$(printf '%s\n' "$line_sha" "$definition_sha" "$art_sha" | sha256sum | cut -d' ' -f1)
remember="$receipts/$batch_id-register.json"
if test -f "$remember"; then
  "$node" "$writer" register --catalog . --db .tv-direct-lines.sqlite3 \
    --input "$stage/definitions.json" --sha256 "$definition_sha" --receipt "$stage/register-repeat.json" >&2
else
  "$node" "$writer" register --catalog . --db .tv-direct-lines.sqlite3 \
    --input "$stage/definitions.json" --sha256 "$definition_sha" --receipt "$remember" >&2
fi
cp -p "$remember" "$stage/register.json"
ionice -c 2 -n 7 nice -n 8 "$node" "$writer" import --catalog . --db .tv-direct-lines.sqlite3 \
  --input "$stage/candidates.ndjson.gz" --sha256 "$line_sha" --batch-size 4000 --receipt "$stage/import.json" >&2
ionice -c 2 -n 7 nice -n 8 "$node" "$writer" verify --catalog . --db .tv-direct-lines.sqlite3 \
  --input "$stage/candidates.ndjson.gz" --sha256 "$line_sha" --receipt "$stage/verify.json" >&2
"$node" --input-type=module - "$stage" <<'JS'
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
const [stage] = process.argv.slice(2);
const load = file => JSON.parse(fs.readFileSync(path.join(stage, file), 'utf8'));
const registered = load('register.json');
const verified = load('verify.json');
assert(verified.completed && verified.integrity === 'ok' && !Object.keys(verified.missing ?? {}).length);
const db = new DatabaseSync('.tv-direct-lines.sqlite3',{readOnly:true});
const totals = db.prepare(`
  SELECT count(*) AS keys, sum(position>0) AS episodeKeys, count(DISTINCT work_id) AS works,
  sum(CASE WHEN json_type(payload)='text' THEN 1 WHEN json_type(payload)='array' THEN json_array_length(payload) ELSE 0 END) AS lines
  FROM line_sets
`).get();
db.close();
const proof = { registered, verified, totals,
  release: JSON.parse(fs.readFileSync('.next/required-server-files.json','utf8')).config.deploymentId };
const file = path.join(stage,'production-proof.json');
fs.writeFileSync(file,JSON.stringify(proof,null,2)+'\n',{mode:0o600});
console.log(JSON.stringify(proof));
JS

# 成功回读后只移除本批远端可重传的传输件，保留发布回执。
rm -f -- "$stage/assets.tar.gz" "$stage/candidates.ndjson.gz" "$stage/definitions.json"
