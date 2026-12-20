#!/usr/bin/env python3
"""从私有候选账本续跑封面匹配、批次生产发布与回读。"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import fcntl
import hashlib
import json
import os
import re
import secrets
import shlex
import shutil
import sqlite3
import subprocess
import tarfile
import time
import unicodedata
from pathlib import Path

PRIVATE = 0o600
POSTER_NAME = re.compile(r"[a-f0-9]{64}\.webp")


def read_json(path: Path, default=None):
    return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else default


def atomic(path: Path, value) -> None:
    tmp = path.with_name(f".{path.name}.{os.getpid()}.pending")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.chmod(tmp, PRIVATE)
    tmp.replace(path)


def run(argv: list[str], *, payload: bytes | None = None, timeout: int = 1800) -> bytes:
    result = subprocess.run(argv, input=payload, capture_output=True, timeout=timeout, check=False)
    if result.returncode:
        error = result.stderr.decode("utf-8", "replace")
        error = re.sub(r"https?://[^\s]+|sk-[A-Za-z0-9_-]{12,}", "[REDACTED]", error)
        raise RuntimeError(f"{Path(argv[0]).name} 退出 {result.returncode}\n{error[-900:]}")
    return result.stdout


def file_hash(file: Path) -> str:
    with file.open("rb") as body:
        return hashlib.file_digest(body, "sha256").hexdigest()


def write_package(batch: Path) -> Path:
    path = batch / "assets.tar.gz"
    if path.is_file():
        return path
    temp = path.with_suffix(".pending")
    with tarfile.open(temp, "w:gz") as pack:
        for poster in sorted((batch / "assets").glob("*")):
            if not POSTER_NAME.fullmatch(poster.name) or not poster.is_file() or poster.is_symlink():
                raise ValueError(f"封面包存在无效文件 {poster.name}")
            pack.add(poster, arcname=poster.name)
    os.chmod(temp, PRIVATE)
    temp.replace(path)
    return path


def publish(config: dict, batch: Path) -> dict:
    contract = read_json(batch / "production-proof.json")
    if contract:
        return contract
    artwork = write_package(batch)
    files = [batch / "candidates.ndjson.gz", batch / "definitions.json", artwork]
    digests = [file_hash(file) for file in files]
    ident = secrets.token_hex(16)
    remote = f"/var/tmp/meteor-tv-auto-{ident}"
    args = [
        "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", "-o", "ServerAliveInterval=15",
        "-o", "ServerAliveCountMax=4", "-o", "StrictHostKeyChecking=yes",
        "-o", f"UserKnownHostsFile={config['knownHosts']}",
    ]
    host = config["server"]
    ssh = ["/usr/bin/ssh", *args, host]
    shell = shlex.quote(remote)
    run([*ssh, f"set -eu; umask 077; mkdir -m 700 -- {shell}; test ! -L {shell}; test \"$(stat -c '%u %a' {shell})\" = '0 700'"], timeout=25)
    run(["/usr/bin/scp", "-q", *args, *map(str, files), f"{host}:{remote}/"], timeout=300)
    invoke = shlex.join(["bash", "-s", "--", remote, *digests])
    result = run([*ssh, invoke], payload=Path(config["remoteImporter"]).read_bytes())
    contract = json.loads(result)
    proof = contract["verified"]
    if (
        not proof["completed"] or proof["missing"] or proof["integrity"] != "ok"
        or proof["inputSha256"] != digests[0]
        or proof["present"] != read_json(batch / "summary.json")["candidates"]
    ):
        raise RuntimeError("生产回读与批次记录不一致")
    atomic(batch / "production-proof.json", contract)
    return contract


def mirror_batch(config: dict, batch: Path, proof: dict) -> None:
    marker = batch / "local-mirror-verified.json"
    if marker.is_file():
        return
    catalog = Path(config["catalog"])
    dest = catalog / "public" / "tv" / "posters" / "automated"
    dest.mkdir(exist_ok=True, parents=True)
    for asset in (batch / "assets").glob("*.webp"):
        if not POSTER_NAME.fullmatch(asset.name):
            raise ValueError("封面不使用摘要命名")
        target = dest / asset.name
        if not target.is_file() or file_hash(target) != asset.stem:
            pending = dest / f".{asset.name}.{os.getpid()}.pending"
            shutil.copyfile(asset, pending)
            if file_hash(pending) != asset.stem:
                pending.unlink()
                raise ValueError("本机封面镜像校验失败")
            pending.replace(target)
    cli = [config["node"], config["lineIndex"]]
    common = ["--catalog", str(catalog), "--db", config["index"]]
    run([*cli, "register", *common, "--input", str(batch / "definitions.json")])
    candidates = ["--input", str(batch / "candidates.ndjson.gz"), "--batch-size", "4000"]
    run([*cli, "import", *common, *candidates])
    checked = json.loads(run([*cli, "verify", *common, *candidates]))
    if checked["missing"] or checked["present"] != proof["present"]:
        raise RuntimeError("本机索引镜像回读与生产不一致")
    atomic(marker, checked)


def raw_remaining(config: dict, defs: list, root: Path) -> int:
    # 旧的 1,940 万口径只扣可回连到原始快照且新确认封面的作品组。
    audit = root / "raw-backlog.sqlite3"
    if audit.is_symlink():
        raise RuntimeError("原始账本统计索引不能是软链接")
    with sqlite3.connect(audit) as db:
        db.executescript("""
          CREATE TABLE IF NOT EXISTS raw_titles(title TEXT, year INTEGER, rows INTEGER, PRIMARY KEY(title,year));
          CREATE TABLE IF NOT EXISTS resolved(title TEXT, year INTEGER, PRIMARY KEY(title,year));
          CREATE TABLE IF NOT EXISTS audit_state(key TEXT PRIMARY KEY);
        """)
        normalize = lambda value: unicodedata.normalize("NFKC",value).casefold().strip()
        if not db.execute("SELECT 1 FROM audit_state WHERE key='baseline'").fetchone():
            counts = {}
            with Path(config["unmatchedSnapshot"]).open(encoding="utf-8-sig", newline="") as inputs:
                for row in csv.DictReader(inputs):
                    if row["source"] == "cms" and row["year"].isdigit():
                        key = normalize(row["title"]), int(row["year"])
                        counts[key] = counts.get(key, 0) + int(row["count"])
            db.executemany("INSERT INTO raw_titles VALUES(?,?,?)", ((k[0], k[1], n) for k, n in counts.items()))
            db.execute("INSERT INTO audit_state VALUES('baseline')")
        for item in defs:
            definition = item["definition"]
            if definition["id"].startswith("auto-"):
                db.execute("INSERT OR IGNORE INTO resolved(title,year) VALUES(?,?)",
                           (normalize(definition["title"]["zh"]), definition["year"]))
        matched, = db.execute("SELECT coalesce(sum(rows),0) FROM raw_titles JOIN resolved USING(title,year)").fetchone()
    os.chmod(audit, PRIVATE)
    return config["rawRemainingAtStart"] - matched


def report(config: dict, root: Path, batch: Path, proof: dict) -> None:
    remaining = raw_remaining(config, read_json(batch / "definitions.json"), root)
    checked = proof["verified"]
    registered = proof["registered"]
    totals = proof["totals"]
    phase = read_json(batch / "summary.json")
    report_value = {
        "batch": batch.name, "at": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
        "oldSeriesMissingEpisodesAdded": phase.get("existingMissingEpisodeKeys", 0),
        "firstKeys": checked["firstKeys"], "newWorksRegistered": registered.get("newWorks", 0),
        "addedLines": checked["addedLines"], "readbackKeys": checked["readbackKeys"],
        "cumulativeLines": totals["lines"], "rawOnFrozenSnapshotStillUnmatched": remaining,
        "ledgerThrough": phase["toOffset"], "release": proof["release"],
    }
    atomic(batch / "published-summary.json", report_value)
    atomic(root / "latest.json", report_value)
    with (root / "latest.md").open("w", encoding="utf-8") as out:
        out.write('# Meteor TV 最近一批自动发布\n\n')
        out.write(f'{report_value["at"]} 完成生产回读。候选以同集地址去重，原始快照统计包含重复行。\n\n')
        out.write("| 统计 | 数量 |\n|---|---:|\n")
        for title, field in [
            ("已有剧缺集", "oldSeriesMissingEpisodesAdded"), ("首次配置线路的分集或电影", "firstKeys"),
            ("新建作品", "newWorksRegistered"), ("新增上线线路", "addedLines"), ("回读作品或分集键", "readbackKeys"),
            ("累计上线线路", "cumulativeLines"), ("旧快照仍待匹配原始行", "rawOnFrozenSnapshotStillUnmatched"),
        ]:
            out.write(f'| {title} | {report_value[field]:,} |\n')
        out.write("\nSQLite 完整性检查通过。按安排跳过实播复验。\n")
    print(json.dumps(report_value, ensure_ascii=False), flush=True)


def tick(config: dict, root: Path, state_path: Path, state: dict) -> None:
    cli = [config["node"], config["matcher"]]
    active_seed = root / "seed-active.json"
    next_seed = root / "seed-next.json"
    checker = root / "checkpoint.json"
    backlog = root / "batches"
    backlog.mkdir(exist_ok=True, mode=0o700)
    pending = state.get("pendingBatch")
    if pending:
        batch = backlog / pending
    else:
        if not active_seed.exists() or state.get("atSnapshotEnd") or not next_seed.exists():
            run([config["node"], config["artwork"], "--source", config["metadataReferences"],
                 "--catalog", config["catalog"], "--dependencies", config["dependencies"],
                 "--cache", str(root / "artwork-cache"), "--output", str(next_seed), "--limit", "40",
                 "--movies", config["movieMetadataReferences"]], timeout=900)
            if not active_seed.exists() or file_hash(active_seed) != file_hash(next_seed):
                atomic(active_seed, read_json(next_seed))
        name = dt.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
        batch = backlog / name
        extra = ["--seed", config["extensionsSeed"]] if Path(config.get("extensionsSeed", "/dev/null")).is_file() else []
        run([*cli, "plan", "--catalog", config["catalog"], "--index", config["index"],
             "--ledger", config["ledger"], "--out", str(batch), "--checkpoint", str(checker),
             "--seed", str(active_seed), *extra, "--scan-bytes", "536870912", "--max-lines", "8000",
             "--max-cover-fetches", "0"], timeout=1200)
        state.update({"pendingBatch": name, "atSnapshotEnd": False})
        atomic(state_path, state)

    summary = read_json(batch / "summary.json")
    target = [*cli, "advance", "--out", str(batch), "--checkpoint", str(checker)]
    if summary["candidates"]:
        published = publish(config, batch)
        mirror_batch(config, batch, published["verified"])
        receipt = batch / "verified.json"
        atomic(receipt, published["verified"])
        run([*target, "--receipt", str(receipt)])
        report(config, root, batch, published)
    else:
        run(target)
        status = {
            "batch": batch.name, "addedLines": 0, "ledgerThrough": summary["toOffset"],
            "scanned": summary["counters"].get("scanned", 0), "held": summary.get("counters", {}),
        }
        atomic(root / "scan-progress.json", status)
        print(json.dumps(status, ensure_ascii=False), flush=True)
    state.update({"pendingBatch": None, "atSnapshotEnd": summary["scannedToSnapshotEnd"], "failures": 0, "retryAt": 0})
    atomic(state_path, state)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", required=True, type=Path)
    args = parser.parse_args()
    os.umask(0o077)
    root = args.config.resolve().parent
    config = read_json(args.config)
    state_path = root / "state.json"
    try:
        with (root / "runner.lock").open("a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            state = read_json(state_path, {})
            if state.get("retryAt", 0) > time.time():
                return
            try:
                tick(config, root, state_path, state)
            except Exception as error:
                state = read_json(state_path, state)
                delay = min(900, 60 * (2 ** min(state.get("failures", 0), 4)))
                state["retryAt"] = int(time.time() + delay)
                state["failures"] = state.get("failures", 0) + 1
                atomic(state_path, state)
                print(f"保留当前批次，{delay} 秒后重试。{error}", flush=True)
    except BlockingIOError:
        return


if __name__ == "__main__":
    main()
