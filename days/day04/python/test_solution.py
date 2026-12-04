from pathlib import Path
import unittest
from solution import minimum_period, part1, part2
from itertools import product


class Day04Tests(unittest.TestCase):
    def test_sample(self):
        self.assertEqual(part1((Path(__file__).resolve().parent.parent / "sample.txt").read_text()), 16)
        for barcode, expected in [("rgbrgbrgbr", 3), ("?rv", 2), ("o??v???y", 5), ("??bg?v??", 4), ("??b?????", 1), ("???", 1)]:
            self.assertEqual(minimum_period(barcode), expected)

    def test_wildcards_do_not_hide_conflicts(self):
        self.assertEqual(minimum_period("r?g"), 3)
        self.assertEqual(minimum_period("r?r"), 1)
        self.assertEqual(part1("r\r\ng\r\n"), 2)

    def test_invalid(self):
        for barcode in ("", "x", "r g"):
            with self.assertRaises(ValueError):
                minimum_period(barcode)

    def test_part2_sample(self):
        self.assertEqual(part2((Path(__file__).resolve().parent.parent / "sample-part2.txt").read_text()), 16)
        self.assertEqual(part2("r\r\n ?\t g"), 3)

    def test_exhaustive_against_printed_patterns(self):
        for length in range(1, 6):
            for chars in product("rg?", repeat=length):
                barcode = "".join(chars)
                expected = next(size for size in range(1, length + 1) if any(
                    all(color == "?" or color == pattern[i % size] for i, color in enumerate(barcode))
                    for pattern in product("rg", repeat=size)))
                self.assertEqual(minimum_period(barcode), expected)


if __name__ == "__main__":
    unittest.main()
