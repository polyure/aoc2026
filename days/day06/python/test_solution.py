from pathlib import Path
import unittest
from solution import part1, part2

SAMPLE = (Path(__file__).resolve().parent.parent / 'sample.txt').read_text()


class SolutionTests(unittest.TestCase):
    def test_examples(self):
        self.assertEqual(part1(SAMPLE), 6)
        self.assertEqual(part2(SAMPLE, {1: (11, 20), 2: (10, 22), 3: (12, 20)}, 7), '12,22')

    def test_duplicate_reversed_edges(self):
        self.assertEqual(part1(SAMPLE + '\n8-7\n7-8\n'), 6)

    def test_generated_grids_all_orientations(self):
        for side in (3, 5, 9):
            ids = {(x, y): 100 + ((x + side * y) * 7) % (side * side)
                   for y in range(side) for x in range(side)}
            edges = []
            for (x, y), node in ids.items():
                for neighbor in ((x + 1, y), (x, y + 1)):
                    if neighbor in ids:
                        edges.append(f'{ids[neighbor]}-{node}')
            text = '\n'.join(reversed(edges))
            self.assertEqual(part1(text), ids[side // 2, side // 2])
            for swap in (False, True):
                for sx in (-1, 1):
                    for sy in (-1, 1):
                        def position(x, y):
                            return (sx * y + 50, sy * x - 20) if swap else (sx * x + 50, sy * y - 20)
                        anchors = {ids[p]: position(*p) for p in ((0, 0), (1, 0), (0, 1))}
                        for p in ids:
                            expected = ','.join(map(str, position(*p)))
                            self.assertEqual(part2(text, anchors, ids[p]), expected)

    def test_inconsistent_anchors(self):
        with self.assertRaises(ValueError):
            part2(SAMPLE, {1: (0, 0), 2: (0, 0), 3: (0, 0)}, 7)
