import gzip
import json
import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path
from unittest.mock import patch

from meteor_tv_legacy_ledger import refresh_intake, remember_intake_rejections, verify_intake_candidates


def read_json(path, default):
    return json.loads(path.read_text()) if path.exists() else default


def atomic(path, value):
    staged = path.with_suffix(".pending")
    staged.write_text(json.dumps(value))
    staged.replace(path)


class IntakeLedgerTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.database = self.root / "input.sqlite3"
        with closing(sqlite3.connect(self.database)) as db, db:
            db.executescript("""
                CREATE TABLE lines(site TEXT,work_url TEXT,episode_url TEXT,episode_number INTEGER,
                  episode_label TEXT,line_slot INTEGER,media_url TEXT,entry_kind TEXT,
                  PRIMARY KEY(site,episode_url,line_slot,media_url));
                CREATE TABLE works(site TEXT,url TEXT,title TEXT,kind TEXT,PRIMARY KEY(site,url));
                CREATE TABLE media(url TEXT PRIMARY KEY,state TEXT);
                INSERT INTO works VALUES('nunu','/show','例剧','series');
                INSERT INTO media VALUES('a','pending'),('b','withdrawn'),('c','passed');
                INSERT INTO lines VALUES ('nunu','/show','/show/1',1,'第1集',1,'a','main'),
                                         ('nunu','/show','/show/2',2,'第2集',1,'b','main'),
                                         ('nunu','/show','/show/3',3,'预告',1,'c','trailer');
            """)

    def refresh(self, write=atomic):
        return refresh_intake(self.database, "nunu", self.root, read_json, write, reconcile_limit=1)

    def rows(self, path):
        return list(map(json.loads, path.read_text().splitlines()))

    def test_rolling_cursor_picks_up_in_place_changes_and_recovery(self):
        ledger = self.refresh()
        original, = self.rows(ledger)
        with closing(sqlite3.connect(self.database)) as db, db:
            db.executescript("""
                UPDATE media SET state='withdrawn' WHERE url='a';
                UPDATE media SET state='passed' WHERE url='b';
                UPDATE lines SET entry_kind='main',episode_label='第3集' WHERE media_url='c';
            """)
        self.assertEqual(self.refresh(), ledger)
        self.assertEqual(self.rows(ledger), [original])
        self.refresh()
        self.refresh()
        self.assertEqual([row["url"] for row in self.rows(ledger)], ["a", "b", "c"])
        with closing(sqlite3.connect(self.database)) as db, db:
            db.execute("UPDATE media SET state='passed' WHERE url='a'")
        self.refresh()
        restored = self.rows(ledger)
        self.assertEqual(restored[-1], original)
        checkpoint = read_json(self.root / "intake-checkpoint.json", {})
        self.assertEqual((checkpoint["rowid"], checkpoint["reconcileRowid"]), (3, 1))
        with closing(sqlite3.connect(self.database)) as db, db:
            db.execute("UPDATE works SET title='改名' WHERE url='/show'")
        for _ in range(3):
            self.refresh()
        rescanned = self.rows(ledger)
        self.assertEqual({(row["title"], row["episode"]) for row in rescanned[-3:]},
                         {("改名", 1), ("改名", 2), ("改名", 3)})
        self.assertNotEqual(rescanned[-1]["intakeFingerprint"], original["intakeFingerprint"])

    def test_publish_check_rejects_withdrawals_changed_metadata_and_missing_proof(self):
        with closing(sqlite3.connect(self.database)) as db, db:
            db.execute("UPDATE media SET state='passed' WHERE url='b'")
            db.execute("UPDATE lines SET entry_kind='main' WHERE media_url='c'")
        exported = self.rows(self.refresh())
        manifest = self.root / "candidates.ndjson.gz"
        with gzip.open(manifest, "wt") as stream:
            for row in exported + [{"episode": 1}]:
                stream.write(json.dumps(row) + "\n")
        initial = verify_intake_candidates(self.database, "nunu", manifest)
        self.assertEqual(initial, {"checked": 4, "invalid": 1, "missingProof": 1, "ineligible": 0, "changed": 0})
        with closing(sqlite3.connect(self.database)) as db, db:
            db.executescript("""
                UPDATE media SET state='withdrawn' WHERE url='a';
                UPDATE lines SET episode_label='更正标签' WHERE media_url='b';
            """)
        checked = verify_intake_candidates(self.database, "nunu", manifest)
        self.assertEqual(checked, {"checked": 4, "invalid": 3, "missingProof": 1, "ineligible": 1, "changed": 1})

    def test_spool_and_dedup_recover_from_interrupted_writes(self):
        ledger = self.refresh()
        original = ledger.read_bytes()
        with closing(sqlite3.connect(self.database)) as db, db:
            db.execute("UPDATE media SET state='passed' WHERE url='b'")
        self.refresh()  # 滚动核对第 1 行。
        with patch("meteor_tv_legacy_ledger.os.fsync", side_effect=OSError("spool write interrupted")):
            with self.assertRaises(OSError):
                self.refresh()
        self.assertGreater(ledger.stat().st_size, len(original))

        def fail_report(*args):
            raise OSError("report write interrupted")

        with self.assertRaises(OSError):
            self.refresh(fail_report)
        self.assertEqual(self.refresh(), ledger)
        self.assertEqual([row["url"] for row in self.rows(ledger)], ["a", "b"])
        self.assertEqual((self.root / "intake-ledger.sqlite3").stat().st_mode & 0o777, 0o600)

    def test_old_spool_is_preserved_as_new_generation_adds_source_proof(self):
        old_generation = "1" * 32
        old_spool = self.root / f"intake-{old_generation}.jsonl"
        old_bytes = b'{"url":"a"}\n'
        old_spool.write_bytes(old_bytes)
        atomic(self.root / "intake-checkpoint.json", {"format": 1, "generation": old_generation,
                                                      "rowid": 3, "bytes": len(old_bytes)})
        ledger = self.refresh()
        fresh, = self.rows(ledger)
        self.assertEqual(old_spool.read_bytes(), old_bytes)
        self.assertNotEqual(ledger, old_spool)
        self.assertEqual(fresh["intakeRowid"], 1)
        self.assertEqual(read_json(self.root / "intake-checkpoint.json", {})["format"], 2)

    def test_matcher_rejection_recovers_same_fingerprint_without_replaying_old_revision(self):
        ledger = self.refresh()
        original, = self.rows(ledger)
        report = self.root / "intake-rejected.json"
        atomic(report, [[original["intakeRowid"], original["intakeFingerprint"]]])
        remember_intake_rejections(self.root, report)
        # 采集器在两次扫描间撤回后又恢复，导出器读到的原记录完全相同。
        self.refresh()
        self.assertEqual(self.rows(ledger), [original, original])
        with closing(sqlite3.connect(self.database)) as db, db:
            db.execute("UPDATE works SET title='更正版' WHERE url='/show'")
        for _ in range(3):
            self.refresh()
        corrected = self.rows(ledger)
        self.assertEqual(len(corrected), 3)
        self.assertEqual(corrected[-1]["title"], "更正版")
        remember_intake_rejections(self.root, report)
        for _ in range(3):
            self.refresh()
        self.assertEqual(self.rows(ledger), corrected)


if __name__ == "__main__":
    unittest.main()
