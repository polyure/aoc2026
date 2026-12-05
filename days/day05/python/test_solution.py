from itertools import product
from pathlib import Path
import unittest
from solution import parse, press, reachable, part1, part2


class Day05Tests(unittest.TestCase):
    def test_examples(self):
        text = (Path(__file__).resolve().parent.parent / "sample.txt").read_text()
        self.assertEqual(part1(text), 4268)
        self.assertEqual(part2(text), 35332647)

    def test_buttons(self):
        for value, button, expected in [(0, "3", 3), (3, "3", 33), (123, "*11", 1353), (118, "/7", 16), (101, "1->8", 808), (0, "0->8", 8), (123, "oct", 173), (173, "oct", 255), (26, "bksp", 2), (0, "bksp", 0), (101, "1->0", 0), (9007199254740993, "*11", 99079191802150923)]:
            self.assertEqual(press(value, button), expected)

    def test_bounded_search(self):
        self.assertEqual(part2("[1]"), 1 + 11 + 111 + 1111)
        self.assertEqual(part2("[9999] [*2]"), 9999)
        self.assertEqual(part2("[0] [*8] [bksp]"), 0)
        self.assertIn(11111, reachable("[1]", 5))

    def test_short_search_against_all_sequences(self):
        text = "[3] [/2] [0->7] [bksp]"
        buttons = parse(text)
        expected = {0}
        for length in range(4):
            for sequence in product(buttons, repeat=length):
                value = 0
                for button in sequence:
                    value = press(value, button)
                expected.add(value)
        self.assertEqual(reachable(text, 3), expected)

    def test_invalid(self):
        for text in ("", "[wat]", "[/0]", "[3]garbage"):
            with self.assertRaises(ValueError):
                parse(text)


if __name__ == "__main__":
    unittest.main()
