"""将旧采集 SQLite 的正片索引增量映射为匹配器可读的私有 NDJSON。"""
from __future__ import annotations

import gzip
import hashlib
import json
import os
import secrets
import sqlite3
from contextlib import closing
from pathlib import Path
from typing import BinaryIO

SITES = frozenset({"nunu", "97dytt", "handidq"})
FORMAT_VERSION = 2
ELIGIBLE_ROWS = """
    SELECT l.rowid,l.work_url,w.title,w.kind,l.episode_number,l.episode_label,l.media_url
    FROM lines AS l NOT INDEXED
    CROSS JOIN works AS w ON w.site=l.site AND w.url=l.work_url
    CROSS JOIN media AS m ON m.url=l.media_url
    WHERE l.site=? AND l.entry_kind='main' AND m.state<>'withdrawn'
"""


def cursor_anchor(db: sqlite3.Connection, offset: int) -> str | None:
    if offset == 0:
        return None
    row = db.execute(
        "SELECT site,episode_url,line_slot,media_url FROM lines WHERE rowid=?", (offset,)
    ).fetchone()
    return hashlib.sha256(json.dumps(row).encode()).hexdigest() if row else None


def encode(value) -> bytes:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode()


def row_fingerprint(row: tuple) -> bytes:
    _, work_url, title, kind, episode, label, url = row
    return hashlib.sha256(encode([work_url, title, kind, 0 if kind == "movie" else episode, label, url])).digest()


def append_changes(
    db: sqlite3.Connection, tracking: sqlite3.Connection, handle: BinaryIO, site: str, start: int, end: int,
) -> None:
    if start >= end:
        return
    prior = dict(tracking.execute("SELECT id,digest FROM seen WHERE id>? AND id<=?", (start, end)))
    rows = db.execute(ELIGIBLE_ROWS + "AND l.rowid>? AND l.rowid<=? ORDER BY l.rowid", (site, start, end))
    for row in rows:
        rowid, work_url, title, kind, episode, label, url = row
        digest = row_fingerprint(row)
        if prior.pop(rowid, None) == digest:
            continue
        payload = {"title": title, "kind": kind, "episode": 0 if kind == "movie" else episode,
                   "episode_label": label, "url": url, "source": site,
                   "sourceWorkId": hashlib.sha256(work_url.encode()).hexdigest(),
                   "intakeRowid": rowid, "intakeFingerprint": digest.hex()}
        handle.write(encode(payload) + b"\n")
        tracking.execute("INSERT OR REPLACE INTO seen VALUES(?,?)", (rowid, digest))
    # 当条目撤回、变为非正片或删除时，清除指纹，使其恢复后能再次入队。
    tracking.executemany("DELETE FROM seen WHERE id=?", ((rowid,) for rowid in prior))


def refresh_intake(
    path: Path, site: str, directory: Path, read_json, atomic, limit: int = 100_000,
    reconcile_limit: int = 25_000,
) -> Path:
    if site not in SITES or limit < 1 or reconcile_limit < 1:
        raise ValueError("旧站索引或扫描范围无效")
    path = path.resolve(strict=True)
    before = path.stat()
    identity = [before.st_dev, before.st_ino]
    checkpoint_report = directory / "intake-checkpoint.json"
    tracker = directory / "intake-ledger.sqlite3"
    if tracker.is_symlink():
        raise ValueError("旧站导出状态库不能是软链接")
    with (
        closing(sqlite3.connect(path.as_uri() + "?mode=ro", uri=True, timeout=8)) as db,
        closing(sqlite3.connect(tracker)) as tracking,
        tracking,
    ):
        os.chmod(tracker, 0o600)
        db.execute("BEGIN")
        upper, = db.execute("SELECT coalesce(max(rowid),0) FROM lines").fetchone()
        tracking.execute("BEGIN IMMEDIATE")
        tracking.execute("CREATE TABLE IF NOT EXISTS checkpoint(id INTEGER PRIMARY KEY, payload TEXT NOT NULL)")
        tracking.execute("CREATE TABLE IF NOT EXISTS seen(id INTEGER PRIMARY KEY, digest BLOB NOT NULL)")
        saved = tracking.execute("SELECT payload FROM checkpoint WHERE id=1").fetchone()
        previous = json.loads(saved[0]) if saved else {}
        generation = previous.get("generation", "")
        if generation and (len(generation) != 32 or any(c not in "0123456789abcdef" for c in generation)):
            raise ValueError("旧站导出断点标识无效")
        spool = directory / f"intake-{generation}.jsonl"
        offset = previous.get("rowid", 0)
        if (
            previous.get("format") != FORMAT_VERSION or previous.get("file") != identity
            or previous.get("site") != site or offset > upper
            or cursor_anchor(db, offset) != previous.get("anchor")
            or not spool.is_file() or spool.stat().st_size < previous.get("bytes", 0)
        ):
            generation = secrets.token_hex(16)
            spool = directory / f"intake-{generation}.jsonl"
            with spool.open("xb") as handle:
                os.fchmod(handle.fileno(), 0o600)
            tracking.execute("DELETE FROM seen")
            offset = 0
            previous = {"format": FORMAT_VERSION, "file": identity, "site": site, "generation": generation,
                        "rowid": 0, "anchor": None, "bytes": 0}

        reconcile_at = previous.get("reconcileRowid", 0)
        reconcile_upper = previous.get("reconcileSnapshotRowid", 0)
        if reconcile_at >= reconcile_upper:
            # 固定每轮旧数据的上界，持续新增时也能完成本轮并回到开头。
            reconcile_at, reconcile_upper = 0, offset
        reconcile_end = min(reconcile_at + reconcile_limit, reconcile_upper)
        forward_end = min(offset + limit, upper)
        with spool.open("r+b") as handle:
            # 指纹和两类游标在同一事务中提交。失败时回收本任务未提交的尾部。
            handle.seek(previous["bytes"])
            handle.truncate()
            append_changes(db, tracking, handle, site, offset, forward_end)
            append_changes(db, tracking, handle, site, reconcile_at, reconcile_end)
            committed = handle.tell()
            if committed != previous["bytes"]:
                handle.flush()
                os.fsync(handle.fileno())

        after = path.stat()
        if [after.st_dev, after.st_ino] != identity:
            raise RuntimeError("旧站 SQLite 在增量导出期间被替换")
        updated = {**previous, "rowid": forward_end, "anchor": cursor_anchor(db, forward_end),
                   "bytes": committed, "snapshotLastRowid": upper,
                   "reconcileRowid": reconcile_end, "reconcileSnapshotRowid": reconcile_upper}
        if updated != previous:
            tracking.execute("INSERT OR REPLACE INTO checkpoint VALUES(1,?)", (encode(updated).decode(),))
    # 保留 JSON 供进度查询。即使这一写入断电，SQLite 内的游标和去重仍可恢复。
    if read_json(checkpoint_report, {}) != updated:
        atomic(checkpoint_report, updated)
    return spool


def verify_intake_candidates(path: Path, site: str, candidates_path: Path) -> dict[str, int]:
    """发布前只读核对正片、媒体状态及原始片名、集号和线路。"""
    if site not in SITES:
        raise ValueError("未知的旧站索引")
    path = path.resolve(strict=True)
    before = path.stat()
    counts = {"checked": 0, "invalid": 0, "missingProof": 0, "ineligible": 0, "changed": 0}
    with (
        closing(sqlite3.connect(path.as_uri() + "?mode=ro", uri=True, timeout=8)) as db,
        gzip.open(candidates_path, "rt", encoding="utf-8") as manifest,
    ):
        db.execute("BEGIN")
        for line in manifest:
            candidate = json.loads(line)
            counts["checked"] += 1
            if not isinstance(candidate, dict):
                counts["missingProof"] += 1
                continue
            rowid = candidate.get("intakeRowid")
            fingerprint = candidate.get("intakeFingerprint")
            if type(rowid) is not int or not 0 < rowid <= (1 << 53) - 1 or not isinstance(fingerprint, str):
                counts["missingProof"] += 1
                continue
            row = db.execute(ELIGIBLE_ROWS + "AND l.rowid=?", (site, rowid)).fetchone()
            if not row:
                counts["ineligible"] += 1
                continue
            _, _, _, kind, episode, _, url = row
            if (candidate.get("source") != site or candidate.get("kind") != kind or candidate.get("url") != url
                or candidate.get("episode") != (0 if kind == "movie" else episode)
                or fingerprint != row_fingerprint(row).hex()):
                counts["changed"] += 1
        after = path.stat()
        if (after.st_dev, after.st_ino) != (before.st_dev, before.st_ino):
            raise RuntimeError("旧站 SQLite 在发布前核对期间被替换")
    counts["invalid"] = counts["missingProof"] + counts["ineligible"] + counts["changed"]
    return counts


def remember_intake_rejections(directory: Path, report_path: Path) -> None:
    """允许已被匹配器跳过、后来原样恢复的源行在滚动核对后重新入队。"""
    if not report_path.is_file():
        return
    rejected = json.loads(report_path.read_text(encoding="utf-8"))
    if not rejected:
        return
    tracker = directory / "intake-ledger.sqlite3"
    if tracker.is_symlink():
        raise ValueError("旧站导出状态库不能是软链接")
    with closing(sqlite3.connect(tracker.as_uri() + "?mode=rw", uri=True)) as tracking, tracking:
        tracking.executemany("DELETE FROM seen WHERE id=? AND digest=?",
                             ((rowid, bytes.fromhex(digest)) for rowid, digest in rejected))
