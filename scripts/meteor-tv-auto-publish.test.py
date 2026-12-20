from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import json
import sqlite3
import tempfile
import unittest
from unittest.mock import patch


spec = spec_from_file_location("publisher", Path(__file__).with_name("meteor-tv-auto-publish.py"))
publisher = module_from_spec(spec)
spec.loader.exec_module(publisher)


class SchedulerTests(unittest.TestCase):
    def test_existing_cms_pending_batch_keeps_its_state_and_checkpoint(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            config = {"ledger": str(root / "cms.jsonl"), "node": "node", "matcher": "matcher",
                      "alternateLedgers": [{"id": "public-page", "path": str(root / "public.jsonl"), "format": "ndjson"}]}
            state_path = root / "state.json"
            pending = root / "batches" / "previous-batch"
            pending.mkdir(parents=True)
            publisher.atomic(state_path, {"pendingBatch": pending.name, "failures": 1, "retryAt": 0})
            publisher.atomic(pending / "summary.json", {"candidates": 0, "toOffset": 72,
                                                        "scannedToSnapshotEnd": True})
            with patch.object(publisher, "run") as run:
                publisher.run_next(config, root, state_path)
            run.assert_called_once_with(["node", "matcher", "advance", "--out", str(pending),
                                         "--checkpoint", str(root / "checkpoint.json")])
            state = publisher.read_json(state_path)
            self.assertIsNone(state["pendingBatch"])
            self.assertEqual(publisher.next_source(publisher.configured_sources(config), state, 0), "public-page")

    def test_failed_source_does_not_block_a_ready_source(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            config = {"ledger": str(root / "cms.jsonl"), "alternateLedgers": [
                {"id": "montage", "path": str(root / "montage.jsonl"), "format": "ndjson"},
                {"id": "97dytt", "path": str(root / "intake.sqlite3"), "format": "intake-sqlite"},
            ]}
            state_path = root / "state.json"
            initial = {"lastSource": "cms", "pendingBatch": "cms-batch", "retryAt": 999}
            publisher.atomic(state_path, initial)
            with patch.object(publisher.time, "time", return_value=10), patch.object(publisher, "tick") as tick:
                tick.side_effect = [OSError("账本不在本机"), None]
                publisher.run_next(config, root, state_path)
                publisher.run_next(config, root, state_path)
            self.assertEqual([call.args[-2] for call in tick.call_args_list], ["montage", "97dytt"])
            state = publisher.read_json(state_path)
            self.assertEqual(state["pendingBatch"], "cms-batch")
            self.assertEqual(state["alternateSources"]["montage"]["retryAt"], 70)
            self.assertEqual(state["retryAt"], 999)

    def test_montage_uses_its_own_checkpoint_and_keeps_capture_failures_separate(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            state_path = root / "state.json"
            ledger = root / "montage.jsonl"
            for path in (ledger, root / "seed-active.json", root / "seed-next.json"):
                path.touch()
            config = {"node": "node", "matcher": "matcher", "catalog": "catalog", "index": "index"}

            def fake_run(argv, **options):
                if argv[2] == "plan":
                    batch = Path(argv[argv.index("--out") + 1])
                    batch.mkdir()
                    publisher.atomic(batch / "summary.json", {"candidates": 0, "toOffset": 12,
                        "scannedToSnapshotEnd": True, "counters": {"scanned": 2, "capture_failed": 1, "unmatched": 1}})

            with patch.object(publisher, "run", side_effect=fake_run) as run:
                publisher.tick(config, root, state_path, {}, "montage", {"format": "ndjson", "path": str(ledger)})
            plan, advance = [call.args[0] for call in run.call_args_list]
            checkpoint = str(root / "sources" / "montage" / "checkpoint.json")
            self.assertIn("--require-captured-url", plan)
            self.assertIn(checkpoint, plan)
            self.assertIn(checkpoint, advance)
            result = publisher.read_json(root / "source-progress.json")["montage"]
            self.assertEqual((result["status"], result["scanned"], result["pendingMatchRows"]), ("scanned", 2, 1))


class IntakeTests(unittest.TestCase):
    def test_read_only_spool_resumes_and_filters_non_main_and_withdrawn(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            db_path = root / "intake.sqlite3"
            with sqlite3.connect(db_path) as db:
                db.executescript("""
                    CREATE TABLE lines(site TEXT,work_url TEXT,episode_url TEXT,episode_number INTEGER,
                      episode_label TEXT,line_slot INTEGER,media_url TEXT,entry_kind TEXT);
                    CREATE TABLE works(site TEXT,url TEXT,title TEXT,kind TEXT,PRIMARY KEY(site,url));
                    CREATE TABLE media(url TEXT PRIMARY KEY,state TEXT);
                    INSERT INTO works VALUES('nunu','/show','例剧','series'),('nunu','/movie','例片','movie'),
                                            ('97dytt','/show','另一部剧','series');
                    INSERT INTO media VALUES('a','pending'),('b','withdrawn'),('c','passed'),('d','passed');
                    INSERT INTO lines VALUES ('nunu','/show','/show/1',1,'第1集',1,'a','main'),
                                             ('nunu','/show','/show/2',2,'第2集',1,'b','main'),
                                             ('nunu','/movie','/movie/1',NULL,'预告',1,'c','trailer'),
                                             ('97dytt','/show','/show/1',1,NULL,1,'c','main');
                """)
            refresh = publisher.refresh_intake
            helpers = (publisher.read_json, publisher.atomic)
            ledger = refresh(db_path, "nunu", root, *helpers, limit=1)
            initial = ledger.read_bytes()
            checkpoint = publisher.read_json(root / "intake-checkpoint.json")
            self.assertEqual((checkpoint["rowid"], checkpoint["snapshotLastRowid"]), (1, 4))
            with ledger.open("ab") as tail:
                tail.write(b"interrupted uncommitted bytes")
            with sqlite3.connect(db_path) as db:
                db.execute("INSERT INTO lines VALUES('nunu','/movie','/movie/1',NULL,'正片',1,'d','main')")
            self.assertEqual(refresh(db_path, "nunu", root, *helpers, limit=1), ledger)
            rows = [json.loads(row) for row in ledger.read_text().splitlines()]
            self.assertEqual([(row["url"], row["episode"]) for row in rows], [("a", 1), ("d", 0)])
            self.assertTrue(all(len(row["sourceWorkId"]) == 64 for row in rows))
            self.assertTrue(ledger.read_bytes().startswith(initial))
            self.assertEqual(ledger.stat().st_mode & 0o777, 0o600)
            saved = ledger.read_bytes()
            refresh(db_path, "nunu", root, *helpers)
            self.assertEqual(ledger.read_bytes(), saved)


if __name__ == "__main__":
    unittest.main()
