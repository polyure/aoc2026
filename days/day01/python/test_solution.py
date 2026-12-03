from pathlib import Path
import unittest

from solution import part1, part2


class Day01Tests(unittest.TestCase):
    def test_official_sample(self):
        self.assertEqual(part1(Path(__file__).resolve().parent.parent.joinpath("sample.txt").read_text()), 186276)

    def test_frequency_not_numeric_order(self):
        self.assertEqual(part1("2 2 2 3 3 5 5 999"), 30)

    def test_large_ids_and_whitespace(self):
        self.assertEqual(part1("9007199254740993\r\n2\t3\n"), 54043195528445958)

    def test_invalid_or_ambiguous_input(self):
        for text in ("", "1 1 2", "1 2 nope", "1 2 3 4"):
            with self.subTest(text=text), self.assertRaises(ValueError):
                part1(text)

    def test_part2_sample(self):
        self.assertEqual(part2(Path(__file__).resolve().parent.parent.joinpath("sample.txt").read_text()), 193050)

    def test_part2_frequency_not_numeric_order(self):
        self.assertEqual(part2("2 2 2 3 3 5 5 999"), 14985)

    def test_part2_large_ids_and_whitespace(self):
        self.assertEqual(part2("9007199254740993\r\n2\t3\n"), 54043195528445958)

    def test_part2_invalid_or_ambiguous_input(self):
        for text in ("", "1 1 2", "1 2 nope", "1 2 3 4"):
            with self.subTest(text=text), self.assertRaises(ValueError):
                part2(text)


if __name__ == "__main__":
    unittest.main()
