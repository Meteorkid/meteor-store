"""将旧采集 SQLite 的正片索引增量映射为匹配器可读的私有 NDJSON。"""
from __future__ import annotations

import hashlib
import json
import os
import secrets
import sqlite3
from contextlib import closing
from pathlib import Path

SITES = frozenset({"nunu", "97dytt", "handidq"})
FORMAT_VERSION = 1


def cursor_anchor(db: sqlite3.Connection, offset: int) -> str | None:
    if offset == 0:
        return None
    row = db.execute(
        "SELECT site,episode_url,line_slot,media_url FROM lines WHERE rowid=?", (offset,)
    ).fetchone()
    return hashlib.sha256(json.dumps(row).encode()).hexdigest() if row else None


def refresh_intake(path: Path, site: str, directory: Path, read_json, atomic, limit: int = 100_000) -> Path:
    if site not in SITES:
        raise ValueError("未知的旧站索引")
    path = path.resolve(strict=True)
    before = path.stat()
    identity = [before.st_dev, before.st_ino]
    stored = directory / "intake-checkpoint.json"
    previous = read_json(stored, {})
    with closing(sqlite3.connect(path.as_uri() + "?mode=ro", uri=True, timeout=8)) as db:
        db.execute("BEGIN")
        upper, = db.execute("SELECT coalesce(max(rowid),0) FROM lines").fetchone()
        generation = previous.get("generation", "")
        if generation and (len(generation) != 32 or any(c not in "0123456789abcdef" for c in generation)):
            raise ValueError("旧站导出断点标识无效")
        spool = directory / f"intake-{generation}.jsonl"
        offset = previous.get("rowid", 0)
        if (
            previous.get("format") != FORMAT_VERSION or previous.get("file") != identity
            or offset > upper or cursor_anchor(db, offset) != previous.get("anchor")
            or not spool.is_file() or spool.stat().st_size < previous.get("bytes", 0)
        ):
            generation = secrets.token_hex(16)
            spool = directory / f"intake-{generation}.jsonl"
            with spool.open("xb") as handle:
                os.fchmod(handle.fileno(), 0o600)
            offset = 0
            previous = {"format": FORMAT_VERSION, "file": identity, "generation": generation,
                        "rowid": offset, "anchor": None, "bytes": 0}
            atomic(stored, previous)

        # rowid 游标只读新行。CROSS JOIN 固定先走 rowid，避免每批按站点索引重新排序全站。
        rows = db.execute("""
            SELECT l.rowid,l.work_url,w.title,w.kind,l.episode_number,l.episode_label,l.media_url
            FROM lines AS l NOT INDEXED
            CROSS JOIN works AS w ON w.site=l.site AND w.url=l.work_url
            CROSS JOIN media AS m ON m.url=l.media_url
            WHERE l.site=? AND l.rowid>? AND l.rowid<=? AND l.entry_kind='main' AND m.state<>'withdrawn'
            ORDER BY l.rowid LIMIT ?
        """, (site, offset, upper, limit))
        count = 0
        with spool.open("r+b") as handle:
            # 上次写入和断点之间中断时，仅回收本任务自己尚未提交的尾部。
            handle.seek(previous["bytes"])
            handle.truncate()
            for offset, work_url, title, kind, episode, label, url in rows:
                if kind == "movie":
                    episode = 0
                row = {"title": title, "kind": kind, "episode": episode, "episode_label": label, "url": url,
                       "source": site, "sourceWorkId": hashlib.sha256(work_url.encode()).hexdigest()}
                handle.write((json.dumps(row, ensure_ascii=False, separators=(",", ":")) + "\n").encode())
                count += 1
            committed = handle.tell()
            handle.flush()
            os.fsync(handle.fileno())

        after = path.stat()
        if [after.st_dev, after.st_ino] != identity:
            raise RuntimeError("旧站 SQLite 在增量导出期间被替换")
        offset = offset if count == limit else upper
        updated = {**previous, "rowid": offset, "anchor": cursor_anchor(db, offset),
                   "bytes": committed, "snapshotLastRowid": upper}
        if updated != previous:
            atomic(stored, updated)
    return spool
