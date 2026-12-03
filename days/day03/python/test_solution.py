from itertools import combinations
import json
from pathlib import Path
import unittest
from solution import part1, part2


class Day03Tests(unittest.TestCase):
    def test_examples(self):
        for filename, solve, key in [("examples.json", part1, "part1"), ("examples-part2.json", part2, "part2")]:
            for example in json.loads(Path(__file__).resolve().parent.parent.joinpath(filename).read_text()):
                self.assertEqual(solve(example["grid"]), example[key])

    def test_boundaries(self):
        for solve in (part1, part2):
            self.assertEqual(solve("#"), 0)
            self.assertEqual(solve("###"), 0)
            self.assertEqual(solve("...\n..."), 0)
            self.assertEqual(solve("##.\r\n##.\r\n"), 1)
            for invalid in ("", "##\n#", "#x"):
                with self.assertRaises(ValueError):
                    solve(invalid)

    def test_all_3_by_3_grids_against_distance_oracle(self):
        for mask in range(512):
            points = [(i % 3, i // 3) for i in range(9) if mask & (1 << i)]
            aligned = rotated = 0
            for corners in combinations(points, 4):
                distances = sorted((ax - bx) ** 2 + (ay - by) ** 2 for (ax, ay), (bx, by) in combinations(corners, 2))
                if distances[0] > 0 and distances[:4] == [distances[0]] * 4 and distances[4:] == [2 * distances[0]] * 2:
                    rotated += 1
                    aligned += len({x for x, _ in corners}) == 2 and len({y for _, y in corners}) == 2
            grid = "\n".join("".join("#" if (x, y) in points else "." for x in range(3)) for y in range(3))
            self.assertEqual(part1(grid), aligned)
            self.assertEqual(part2(grid), rotated)


if __name__ == "__main__":
    unittest.main()
