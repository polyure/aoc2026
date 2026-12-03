from itertools import product
from pathlib import Path
import unittest

from solution import part1, part2


class Day02Tests(unittest.TestCase):
    def test_examples(self):
        self.assertEqual(part1(Path(__file__).resolve().parent.parent.joinpath("sample.txt").read_text()), 16)
        for program, expected in [("roygbv", 11), ("vbgyor", 30), ("vvvvvv", 35)]:
            self.assertEqual(part1(program), expected)
        for program, expected in [("rybryb", 32), ("vrvbvg", 33), ("groovyyoyo", 55), ("roygbv" * 3, 103)]:
            self.assertEqual(part2(program), expected)

    def test_boundaries(self):
        for solve in (part1, part2):
            for program, expected in [("", 0), ("r", 6), ("rr", 12), ("o\r\n", 1), ("vvvvvv", 35)]:
                self.assertEqual(solve(program), expected)
            for program in ("x", "R", "r o"):
                with self.assertRaises(ValueError):
                    solve(program)

    def test_exhaustive_short_programs_against_simulation(self):
        colors = "roygbv"
        for length in range(5):
            for sequence in product(colors, repeat=length):
                program = "".join(sequence)
                position = 0
                for color in program:
                    position += 1
                    while colors[position % 6] != color:
                        position += 1
                self.assertEqual(part1(program), position)
                remaining = list(program)
                position = 0
                while remaining:
                    for distance in range(6, 0, -1):
                        color = colors[(position + distance) % 6]
                        if color in remaining:
                            remaining.remove(color)
                            position += distance
                            break
                self.assertEqual(part2(program), position)


if __name__ == "__main__":
    unittest.main()
