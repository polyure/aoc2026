import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import aoc


class ClientTests(unittest.TestCase):
    def test_extracts_only_articles_and_preserves_examples(self):
        html = "<nav>noise</nav><article><h2>Title</h2><pre>a\nb &amp; c</pre><p>Done</p></article>"
        text = aoc.article_text(html)
        self.assertIn("a\nb & c", text)
        self.assertNotIn("noise", text)
        self.assertEqual(aoc.completed("Your puzzle answer was x. Your puzzle answer was y."), 2)

    def test_redirect_is_never_followed(self):
        with self.assertRaises(RuntimeError):
            aoc.NoRedirect().redirect_request(None, None, 302, "", {}, "https://example.org")

    def test_session_storage_permissions(self):
        with tempfile.TemporaryDirectory() as directory:
            state = Path(directory) / ".local"
            session = state / "aoc-session"
            with patch.object(aoc, "STATE", state), patch.object(aoc, "SESSION", session), patch.dict(aoc.os.environ, {}, clear=True):
                aoc.save_private(session, "testcookie")
                self.assertEqual(session.stat().st_mode & 0o777, 0o600)
                self.assertEqual(aoc.token(), "testcookie")
                session.chmod(0o644)
                with self.assertRaises(RuntimeError):
                    aoc.token()

    def test_completed_part_never_submits(self):
        with patch.object(aoc, "puzzle", return_value="Your puzzle answer was 42"), patch.object(aoc, "request") as request:
            aoc.submit(1, 1)
            request.assert_not_called()

    def test_matching_answers_and_duplicate_protection(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            day = root / "days/day01"
            day.mkdir(parents=True)
            (day / "input.txt").write_text("input")
            with patch.object(aoc, "ROOT", root), patch.object(aoc, "STATE", root / ".local"), patch.object(aoc, "puzzle", return_value=""), patch.object(aoc, "command", return_value="Part 1: 42\n"), patch.object(aoc, "request", return_value="<article>That's the right answer!</article>") as request:
                aoc.submit(1, 1)
                request.assert_called_once()
                with self.assertRaises(RuntimeError):
                    aoc.submit(1, 1)
                request.assert_called_once()
                self.assertIn("1:1:42", json.loads((root / ".local/submissions.json").read_text()))

    def test_disagreeing_solvers_never_submit(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            day = root / "days/day01"
            day.mkdir(parents=True)
            (day / "input.txt").write_text("input")
            with patch.object(aoc, "ROOT", root), patch.object(aoc, "puzzle", return_value=""), patch.object(aoc, "command", side_effect=["", "", "", "Part 1: 42\n", "Part 1: 43\n"]), patch.object(aoc, "request") as request:
                with self.assertRaises(RuntimeError):
                    aoc.submit(1, 1)
                request.assert_not_called()


if __name__ == "__main__":
    unittest.main()
